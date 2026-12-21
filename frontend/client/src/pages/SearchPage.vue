<script setup lang="ts">
// Поиск без категорий и состояния: строка, hero, быстрые фильтры, сетка
import { computed, reactive, ref } from 'vue'
import Icon from '../components/Icon.vue'
import ProductCard from '../components/ProductCard.vue'
import EmptyState from '../components/EmptyState.vue'
import BottomSheet from '../components/BottomSheet.vue'
import { activeListings } from '../store/marketplace'
import { plural } from '../utils/format'

type SortKey = 'new' | 'cheap' | 'expensive' | 'popular'
const q = ref('')
const nearby = ref(false)
const freeOnly = ref(false)
const sheetOpen = ref(false)
const filters = reactive({ min: '', max: '', sort: 'new' as SortKey })

const filterCount = computed(() =>
  (filters.min ? 1 : 0) + (filters.max ? 1 : 0) + (filters.sort !== 'new' ? 1 : 0))
const hasFilters = computed(() => !!q.value || nearby.value || freeOnly.value || filterCount.value > 0)

const results = computed(() => {
  let list = activeListings.value
  const query = q.value.trim().toLowerCase()
  if (query) list = list.filter(l => `${l.title} ${l.description}`.toLowerCase().includes(query))
  if (nearby.value) list = list.filter(l => l.location.includes('Общежитие'))
  if (freeOnly.value) list = list.filter(l => l.price === 0)
  if (filters.min) list = list.filter(l => l.price >= Number(filters.min))
  if (filters.max) list = list.filter(l => l.price <= Number(filters.max))
  const sorted = [...list]
  if (filters.sort === 'cheap') sorted.sort((a, b) => a.price - b.price)
  else if (filters.sort === 'expensive') sorted.sort((a, b) => b.price - a.price)
  else if (filters.sort === 'popular') sorted.sort((a, b) => b.views - a.views)
  else sorted.sort((a, b) => b.createdAt - a.createdAt)
  return sorted
})

function resetFilters() { filters.min = ''; filters.max = ''; filters.sort = 'new' }
function resetAll() { q.value = ''; nearby.value = false; freeOnly.value = false; resetFilters() }
const sanitizePrice = (v: string) => v.replace(/\D/g, '').slice(0, 7)
</script>

<template>
  <div class="space-y-5">
    <div class="search-box rise-in">
      <Icon name="search" :size="18" />
      <input v-model="q" type="search" placeholder="Что ищем для учёбы и жизни?" aria-label="Поиск объявлений" />
      <button v-if="q" aria-label="Очистить поиск" @click="q = ''"><Icon name="x" :size="15" /></button>
    </div>

    <section class="hero rise-in" style="animation-delay: 50ms">
      <h1 class="hero-title">Свои вещи.<br />Своим людям.</h1>
      <p class="hero-sub">Покупай и продавай внутри НГУ.</p>
      <Icon name="logo" :size="72" class="hero-star" />
    </section>

    <div class="h-scroll rise-in" style="animation-delay: 90ms">
      <button class="chip" :class="{ on: filterCount > 0 }" @click="sheetOpen = true">
        <Icon name="sliders" :size="14" /> Фильтры
        <span v-if="filterCount > 0" class="cnt">{{ filterCount }}</span>
      </button>
      <button class="chip" :class="{ on: nearby }" :aria-pressed="nearby" @click="nearby = !nearby"><Icon name="pin" :size="14" /> Рядом</button>
      <button class="chip" :class="{ on: freeOnly }" :aria-pressed="freeOnly" @click="freeOnly = !freeOnly"><Icon name="tag" :size="14" /> Бесплатно</button>
      <button class="chip" aria-label="Все фильтры" @click="sheetOpen = true"><Icon name="arrow-right" :size="14" /></button>
    </div>

    <section>
      <div class="mb-3 flex items-baseline justify-between gap-2">
        <h2 class="sec-title">{{ hasFilters ? 'Результаты' : 'Свежее в кампусе' }}</h2>
        <div class="flex items-baseline gap-2">
          <button v-if="hasFilters" class="link text-[12px]" @click="resetAll">Сбросить</button>
          <span class="text-muted text-[12px]">{{ results.length }} {{ plural(results.length, ['вещь', 'вещи', 'вещей']) }}</span>
        </div>
      </div>
      <div v-if="results.length" class="product-grid">
        <ProductCard v-for="(l, i) in results" :key="l.id" :listing="l" :index="i" />
      </div>
      <EmptyState v-else icon="search" title="Ничего не нашлось" text="Попробуй убрать фильтры или поискать по-другому." action-label="Сбросить фильтры" @action="resetAll" />
    </section>

    <BottomSheet :open="sheetOpen" title="Фильтры" @close="sheetOpen = false">
      <div class="space-y-4 pb-1">
        <div>
          <span class="label">Цена, ₽</span>
          <div class="grid grid-cols-2 gap-2">
            <input v-model="filters.min" class="input" inputmode="numeric" placeholder="От 0" aria-label="Цена от" @input="filters.min = sanitizePrice(filters.min)" />
            <input v-model="filters.max" class="input" inputmode="numeric" placeholder="До 100 000" aria-label="Цена до" @input="filters.max = sanitizePrice(filters.max)" />
          </div>
        </div>
        <div>
          <label class="label" for="sort-select">Сортировка</label>
          <div class="select-wrap">
            <select id="sort-select" v-model="filters.sort" class="select">
              <option value="new">Сначала новые</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="expensive">Сначала дороже</option>
              <option value="popular">Популярные</option>
            </select>
            <Icon name="chevron-down" :size="16" />
          </div>
        </div>
        <div class="flex gap-2 pt-1">
          <button class="btn btn-outline" @click="resetFilters">Сбросить</button>
          <button class="btn btn-primary flex-1" @click="sheetOpen = false">Показать {{ results.length }} {{ plural(results.length, ['вещь', 'вещи', 'вещей']) }}</button>
        </div>
      </div>
    </BottomSheet>
  </div>
</template>