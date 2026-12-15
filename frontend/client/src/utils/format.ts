import type { Condition, Listing } from '../data/objects'

export const formatPrice = (n: number): string =>
  n === 0 ? 'Бесплатно' : `${new Intl.NumberFormat('ru-RU').format(n)} ₽`

export function timeAgo(ts: number): string {
  const m = Math.floor((Date.now() - ts) / 60_000)
  if (m < 1) return 'только что'
  if (m < 60) return `${m} мин назад`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h} ч назад`
  const d = Math.floor(h / 24)
  if (d === 1) return 'вчера'
  if (d < 7) return `${d} дн назад`
  return new Date(ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
}

export function plural(n: number, forms: [string, string, string]): string {
  const a = Math.abs(n) % 100
  const b = a % 10
  if (a > 10 && a < 20) return forms[2]
  if (b > 1 && b < 5) return forms[1]
  if (b === 1) return forms[0]
  return forms[2]
}

export const discountPercent = (l: { price: number; oldPrice?: number }): number =>
  l.oldPrice ? Math.round((1 - l.price / l.oldPrice) * 100) : 0

export const conditionLabel: Record<Condition, string> = { new: 'Новое', 'like-new': 'Как новое', used: 'Б/у' }

export function statusMeta(l: Listing): { text: string; color: string } {
  if (l.status === 'sold') return { text: `Продано · ${timeAgo(l.soldAt ?? l.createdAt)}`, color: 'var(--blue-600)' }
  if (l.status === 'draft') return { text: 'Черновик · не опубликовано', color: 'var(--amber-500)' }
  if (l.status === 'archived') return { text: `В архиве · ${timeAgo(l.createdAt)}`, color: 'var(--muted)' }
  return { text: `Активно · ${l.views} ${plural(l.views, ['просмотр', 'просмотра', 'просмотров'])}`, color: 'var(--green-600)' }
}