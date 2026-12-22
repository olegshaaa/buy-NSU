// Единый реактивный стор: объявления, избранное, сессия, тосты.
// Источник истины для UI — память; при старте пробуем подтянуть данные с бэка,
// при недоступности сервера тихо остаёмся на моках.
import { computed, reactive } from 'vue'
import type { Listing, ListingDraftInput, ListingStatus, Seller, Toast, UserProfile } from '../data/objects'
import { seedListings, seedUser } from '../data/mock'
import { MapUtils } from '../data/utils/MapUtils'
import { api } from '../api/http'

const state = reactive({
  session: false,
  user: { ...seedUser } as UserProfile,
  listings: [...seedListings] as Listing[],
  favorites: ['l-books', 'l-bike', 'l-lamp', 'l-casio'] as string[],
  prefs: { showEmail: true },
  toasts: [] as Toast[],
})
export const store = state

/* Тосты */
let toastSeq = 0
export function dismissToast(id: number) {
  const i = state.toasts.findIndex(t => t.id === id)
  if (i > -1) state.toasts.splice(i, 1)
}
export function toast(message: string, opts: { icon?: string; actionLabel?: string; onAction?: () => void; duration?: number } = {}) {
  const id = ++toastSeq
  const duration = opts.duration ?? 4200
  state.toasts.push({ id, message, icon: opts.icon ?? 'check', actionLabel: opts.actionLabel, onAction: opts.onAction, duration })
  if (state.toasts.length > 3) state.toasts.shift()
  window.setTimeout(() => dismissToast(id), duration)
}

/* Геттеры */
export const activeListings = computed(() => state.listings.filter(l => l.status === 'active'))
export const myListings = computed(() => state.listings.filter(l => l.sellerId === 'me'))
export const favoritesListings = computed(() =>
  state.favorites.map(id => state.listings.find(l => l.id === id)).filter((l): l is Listing => !!l))
export const favoritesCount = computed(() => favoritesListings.value.length)
export const soldCount = computed(() => myListings.value.filter(l => l.status === 'sold').length)
export const getListing = (id: string) => state.listings.find(l => l.id === id)
export const isFavorite = (id: string) => state.favorites.includes(id)

export function sellerOf(l: Listing): Seller {
  if (l.sellerId === 'me') {
    return {
      id: 'me', name: state.user.name, avatar: state.user.avatar, rating: state.user.rating, deals: soldCount.value,
      contacts: { email: state.user.email, vk: state.user.vk || undefined, tg: state.user.tg || undefined },
    }
  }
  return l.seller ?? { id: l.sellerId, name: 'Студент НГУ', rating: 5, deals: 0, contacts: { email: 'student@g.nsu.ru' } }
}

/* Избранное (клиентское) */
export function toggleFavorite(id: string) {
  const i = state.favorites.indexOf(id)
  if (i > -1) {
    state.favorites.splice(i, 1)
    toast('Убрано из избранного', { icon: 'heart', actionLabel: 'Вернуть', onAction: () => { if (!state.favorites.includes(id)) state.favorites.unshift(id) } })
  } else {
    state.favorites.unshift(id)
    toast('Добавлено в избранное', { icon: 'heart' })
  }
}

/* Объявления (пока локально; запись на бэк включим, когда появятся их роуты) */
export function addListing(input: ListingDraftInput): string {
  const id = `l-${Date.now().toString(36)}`
  state.listings.unshift({ ...input, id, createdAt: Date.now(), views: 0, sellerId: 'me' })
  return id
}
export function updateListing(id: string, patch: Partial<Listing>) {
  const l = getListing(id)
  if (l) Object.assign(l, patch)
}
export function setStatus(id: string, status: ListingStatus) {
  const l = getListing(id)
  if (!l) return
  const prev = l.status
  const prevSoldAt = l.soldAt
  l.status = status
  l.soldAt = status === 'sold' ? Date.now() : undefined
  const msg = status === 'sold' ? 'Вещь нашла дом — отмечено как продано'
    : status === 'draft' ? 'Перенесено в черновики'
    : status === 'archived' ? 'Перенесено в архив' : 'Объявление опубликовано'
  toast(msg, {
    icon: status === 'sold' ? 'check' : 'archive',
    actionLabel: 'Отменить',
    onAction: () => { l.status = prev; l.soldAt = prevSoldAt },
  })
}
export function removeListing(id: string) {
  const idx = state.listings.findIndex(l => l.id === id)
  if (idx < 0) return
  const [snap] = state.listings.splice(idx, 1)
  const favIdx = state.favorites.indexOf(id)
  if (favIdx > -1) state.favorites.splice(favIdx, 1)
  toast('Объявление удалено', {
    icon: 'trash', actionLabel: 'Отменить',
    onAction: () => {
      state.listings.splice(Math.min(idx, state.listings.length), 0, snap)
      if (favIdx > -1) state.favorites.splice(favIdx, 0, id)
    },
  })
}
export function incrementViews(id: string) {
  const l = getListing(id)
  if (l) l.views += 1
}

/* Профиль / сессия */
export const updateUser = (patch: Partial<UserProfile>) => Object.assign(state.user, patch)

// Пока бэка нет: локальная проверка формы. Когда появится сервер — заменим на api.login.
export async function login(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
  await new Promise(r => setTimeout(r, 300))
  if (!/@([a-z]+\.)?nsu\.ru$/i.test(email)) return { ok: false, error: 'Нужна почта НГУ: @nsu.ru или @g.nsu.ru' }
  if (password.length < 6) return { ok: false, error: 'Пароль не короче 6 символов' }
  state.session = true
  state.user.email = email
  toast(`С возвращением, ${state.user.name.split(' ')[0]}!`, { icon: 'sparkles' })
  return { ok: true }
}
export const logout = () => { state.session = false }

/* Синхронизация чтения с бэком: тихо no-op, пока сервер не поднят */
export async function trySyncWithBackend(): Promise<boolean> {
  try {
    const [ads, me] = await Promise.all([api.listAds(), api.getMe()])
    state.listings = ads.map(a => MapUtils.mapListing(a))
    state.user = MapUtils.mapUserProfile(me)
    state.favorites = state.favorites.filter(id => state.listings.some(l => l.id === id))
    return true
  } catch {
    return false
  }
}
void trySyncWithBackend()