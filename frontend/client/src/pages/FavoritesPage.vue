<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import ListingRow from '../components/ListingRow.vue'
import EmptyState from '../components/EmptyState.vue'
import { favoritesListings, sellerOf, toggleFavorite } from '../store/marketplace'

const router = useRouter()
const sort = ref<'new' | 'cheap' | 'expensive'>('new')

const filtered = computed(() => {
  const sorted = [...favoritesListings.value]
  if (sort.value === 'cheap') sorted.sort((a, b) => a.price - b.price)
  else if (sort.value === 'expensive') sorted.sort((a, b) => b.price - a.price)
  else sorted.sort((a, b) => b.createdAt - a.createdAt)
  return sorted
})
const authorOf = (sellerId: string, name: string) => sellerId === 'me' ? 'Аня' : name
</script>

<template>
  <div class="space-y-4">
    <h1 class="h-display rise-in text-[28px]">Избранное</h1>

    <template v-if="favoritesListings.length">
      <div class="flex items-center justify-between gap-2">
        <span class="text-muted text-[12px]">Сохранённые объявления · {{ favoritesListings.length }}</span>
        <span class="relative inline-flex items-center">
          <select v-model="sort" class="select-chip" aria-label="Сортировка избранного">
            <option value="new">Сначала новые</option>
            <option value="cheap">Сначала дешевле</option>
            <option value="expensive">Сначала дороже</option>
          </select>
          <Icon name="chevron-down" :size="13" class="text-muted pointer-events-none absolute right-2.5" />
        </span>
      </div>

      <div class="flex flex-col gap-2.5">
        <ListingRow v-for="(l, i) in filtered" :key="l.id" :listing="l" :index="i">
          <template #meta><span class="md:hidden">{{ authorOf(l.sellerId, sellerOf(l).name) }}</span></template>
          <template #aside>{{ authorOf(l.sellerId, sellerOf(l).name) }}</template>
          <template #action>
            <button class="heart-btn solid" aria-label="Убрать из избранного" @click="toggleFavorite(l.id)"><Icon name="heart" :size="16" filled /></button>
          </template>
        </ListingRow>
      </div>

      <div class="card rise-in flex items-start gap-3 p-4" style="background: var(--green-50); border-color: var(--green-100)">
        <span class="set-ico" style="width: 34px; height: 34px; background: var(--green-100); color: var(--green-700)"><Icon name="message" :size="16" /></span>
        <p class="text-muted text-[12.5px] leading-relaxed">Понравилась вещь? Контакты продавца есть в объявлении — напиши ему и договорись о встрече в кампусе.</p>
      </div>
    </template>

    <EmptyState v-else icon="heart" title="Пока пусто" text="Нажимай на сердечко у понравившихся вещей — они появятся здесь." action-label="Смотреть объявления" @action="router.push('/')" />
  </div>
</template>