<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import SmartImage from '../components/SmartImage.vue'
import EmptyState from '../components/EmptyState.vue'
import ProductCard from '../components/ProductCard.vue'
import { activeListings, getListing, incrementViews, isFavorite, removeListing, sellerOf, setStatus, toast, toggleFavorite } from '../store/marketplace'
import { CATEGORIES } from '../data/mock'
import { conditionLabel, discountPercent, formatPrice, plural, timeAgo } from '../utils/format'

const route = useRoute()
const router = useRouter()
const listing = computed(() => getListing(String(route.params.id)))
const cat = computed(() => listing.value ? CATEGORIES.find(c => c.id === listing.value!.category)! : CATEGORIES[0])
const mine = computed(() => listing.value?.sellerId === 'me')
const seller = computed(() => listing.value ? sellerOf(listing.value) : null)
const fav = computed(() => listing.value ? isFavorite(listing.value.id) : false)
const activePhoto = ref(0)
const similar = computed(() => listing.value ? activeListings.value.filter(l => l.category === listing.value!.category && l.id !== listing.value!.id).slice(0, 4) : [])

onMounted(() => {
  const l = listing.value
  if (l && l.sellerId !== 'me' && l.status === 'active') incrementViews(l.id)
})

/* Контакты продавца: почта всегда, ВК и Телеграм — если указаны */
interface ContactRow { icon: string; label: string; value: string; href: string; copy: string; tint: string }
const contactRows = computed<ContactRow[]>(() => {
  const c = seller.value?.contacts
  if (!c) return []
  const rows: ContactRow[] = [
    { icon: 'mail', label: 'Почта', value: c.email, href: `mailto:${c.email}`, copy: c.email, tint: 'background: var(--green-100); color: var(--green-700)' },
  ]
  if (c.vk) rows.push({ icon: 'message', label: 'ВКонтакте', value: `vk.com/${c.vk}`, href: `https://vk.com/${c.vk}`, copy: `https://vk.com/${c.vk}`, tint: 'background: var(--blue-100); color: var(--blue-600)' })
  if (c.tg) rows.push({ icon: 'send', label: 'Телеграм', value: c.tg, href: `https://t.me/${c.tg.replace(/^@/, '')}`, copy: c.tg, tint: 'background: var(--amber-100); color: var(--amber-500)' })
  return rows
})

async function copyContact(row: ContactRow) {
  try {
    await navigator.clipboard.writeText(row.copy)
    toast(`Скопировано: ${row.copy}`, { icon: 'check' })
  } catch {
    toast('Не удалось скопировать', { icon: 'alert' })
  }
}

function remove() {
  if (!listing.value) return
  removeListing(listing.value.id)
  router.push('/my-listings')
}
async function share() {
  try { await navigator.clipboard.writeText(location.href); toast('Ссылка скопирована', { icon: 'share' }) }
  catch { toast('Не удалось скопировать ссылку', { icon: 'alert' }) }
}
</script>

<template>
  <div>
    <EmptyState v-if="!listing" icon="alert" title="Объявление не найдено" text="Возможно, его удалили или оно переехало." action-label="На главную" @action="router.push('/')" />

    <template v-else>
      <div class="mb-4 flex items-center justify-between">
        <button class="btn btn-outline btn-sm" @click="router.back()"><Icon name="arrow-left" :size="15" /> Назад</button>
        <button class="icon-btn" aria-label="Поделиться" @click="share"><Icon name="share" :size="17" /></button>
      </div>

      <div class="detail-grid">
        <!-- Галерея -->
        <section class="detail-left card rise-in overflow-hidden">
          <div class="relative aspect-4/3">
            <SmartImage :src="listing.photos[activePhoto]" :alt="listing.title" :icon="cat.icon" :tint="cat.tint" />
            <div class="absolute left-3 top-3 flex gap-1.5">
              <span v-if="listing.price === 0" class="tag tag-free">Бесплатно</span>
              <span v-else-if="listing.oldPrice" class="tag tag-sale">−{{ discountPercent(listing) }}%</span>
              <span v-if="listing.status === 'sold'" class="tag" style="background: var(--blue-600); color: #fff">Продано</span>
              <span v-if="listing.status === 'draft'" class="tag" style="background: var(--amber-500); color: #fff">Черновик</span>
              <span v-if="listing.status === 'archived'" class="tag" style="background: var(--muted); color: #fff">В архиве</span>
            </div>
            <button class="heart-btn absolute right-3 top-3" style="width: 38px; height: 38px" :class="{ fav }"
              :aria-label="fav ? 'Убрать из избранного' : 'В избранное'" @click="toggleFavorite(listing.id)">
              <Icon name="heart" :size="18" :filled="fav" />
            </button>
          </div>
          <div v-if="listing.photos.length > 1" class="h-scroll p-2.5">
            <button v-for="(p, i) in listing.photos" :key="p" class="h-16 w-16 overflow-hidden rounded-lg"
              :style="{ boxShadow: activePhoto === i ? '0 0 0 2.5px var(--green-600)' : 'none' }" :aria-label="`Фото ${i + 1}`" @click="activePhoto = i">
              <SmartImage :src="p" :alt="`Фото ${i + 1}`" :icon="cat.icon" :tint="cat.tint" />
            </button>
          </div>
        </section>

        <!-- Инфо -->
        <div class="space-y-4">
          <section class="rise-in" style="animation-delay: 60ms">
            <div class="flex flex-wrap items-baseline gap-2">
              <span class="price text-[26px]">{{ formatPrice(listing.price) }}</span>
              <span v-if="listing.oldPrice" class="price-old text-[13px]">Было {{ formatPrice(listing.oldPrice) }}</span>
              <span v-if="listing.oldPrice" class="tag tag-sale">дешевле на {{ discountPercent(listing) }}%</span>
            </div>
            <h1 class="h-display mt-1 text-[22px] leading-snug">{{ listing.title }}</h1>
            <div class="mt-3 flex flex-wrap gap-1.5">
              <span class="meta-chip"><Icon name="check-badge" :size="13" /> {{ conditionLabel[listing.condition] }}</span>
              <span class="meta-chip"><Icon :name="cat.icon" :size="13" /> {{ cat.label }} → {{ listing.subcategory }}</span>
              <span class="meta-chip"><Icon name="pin" :size="13" /> {{ listing.location }}</span>
              <span class="meta-chip"><Icon name="clock" :size="13" /> {{ timeAgo(listing.createdAt) }}</span>
              <span class="meta-chip"><Icon name="eye" :size="13" /> {{ listing.views }} {{ plural(listing.views, ['просмотр', 'просмотра', 'просмотров']) }}</span>
            </div>
          </section>

          <section class="card rise-in p-4" style="animation-delay: 100ms">
            <h2 class="sec-title text-[14px]">Описание</h2>
            <p class="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed">{{ listing.description }}</p>
          </section>

          <section class="card rise-in flex items-center gap-3 p-3.5" style="animation-delay: 140ms">
            <div class="h-11 w-11 shrink-0 overflow-hidden rounded-full"><SmartImage :src="seller!.avatar" :alt="seller!.name" icon="user" /></div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5">
                <span class="truncate text-[14px] font-semibold">{{ mine ? 'Вы продаёте эту вещь' : seller!.name }}</span>
                <Icon name="check-badge" :size="14" style="color: var(--green-600)" />
              </div>
              <div class="text-muted mt-0.5 flex items-center gap-1 text-[11.5px]">
                <Icon name="star" :size="12" filled style="color: var(--amber-500)" />
                {{ seller!.rating.toFixed(1).replace('.', ',') }}
                <span>· {{ seller!.deals }} {{ plural(seller!.deals, ['сделка', 'сделки', 'сделок']) }} · НГУ</span>
              </div>
            </div>
          </section>

          <!-- Контакты продавца вместо внутренних сообщений -->
          <section v-if="!mine && contactRows.length" class="card rise-in overflow-hidden" style="animation-delay: 160ms">
            <h2 class="sec-title px-4 pb-1 pt-4 text-[14px]">Контакты продавца</h2>
            <div class="divide-rows">
              <div v-for="row in contactRows" :key="row.label" class="settings-row">
                <span class="set-ico" :style="row.tint"><Icon :name="row.icon" :size="17" /></span>
                <span class="min-w-0 flex-1">
                  <span class="text-muted block text-[11px]">{{ row.label }}</span>
                  <a :href="row.href" target="_blank" rel="noopener" class="link block truncate text-[13px]">{{ row.value }}</a>
                </span>
                <button class="icon-btn icon-btn-sm" aria-label="Скопировать контакт" @click="copyContact(row)">
                  <Icon name="copy" :size="15" />
                </button>
              </div>
            </div>
            <p class="hint px-4 pb-4 pt-2">Договаривайся о встрече в кампусе — предоплат не просим.</p>
          </section>

          <div class="rise-in flex gap-2" style="animation-delay: 180ms">
            <template v-if="mine">
              <button class="btn btn-primary flex-1" @click="router.push(`/new?edit=${listing.id}`)"><Icon name="pencil" :size="16" /> Редактировать</button>
              <button v-if="listing.status === 'active'" class="btn btn-soft" @click="setStatus(listing.id, 'sold')"><Icon name="check" :size="16" /> Продано</button>
              <button v-else-if="listing.status === 'draft'" class="btn btn-soft" @click="setStatus(listing.id, 'active')"><Icon name="sparkles" :size="16" /> Опубликовать</button>
              <button v-else class="btn btn-soft" @click="setStatus(listing.id, 'active')"><Icon name="undo" :size="16" /> Вернуть</button>
              <button class="btn btn-danger" aria-label="Удалить объявление" @click="remove"><Icon name="trash" :size="16" /></button>
            </template>
            <button v-else class="btn btn-outline w-full" :aria-label="fav ? 'Убрать из избранного' : 'В избранное'" @click="toggleFavorite(listing.id)">
              <Icon name="heart" :size="17" :filled="fav" :style="fav ? 'color: var(--green-600)' : ''" />
              {{ fav ? 'В избранном' : 'В избранное' }}
            </button>
          </div>
        </div>
      </div>

      <section v-if="similar.length" class="rise-in mt-8" style="animation-delay: 220ms">
        <h2 class="sec-title mb-3">Похожее рядом</h2>
        <div class="product-grid">
          <ProductCard v-for="(l, i) in similar" :key="l.id" :listing="l" :index="i" />
        </div>
      </section>
    </template>
  </div>
</template>