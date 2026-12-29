<script setup lang="ts">
// Вкладки: Активные / Продано / Черновик. Архива нет.
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import ListingRow from '../components/ListingRow.vue'
import EmptyState from '../components/EmptyState.vue'
import { myListings, removeListing, setStatus } from '../store/marketplace'
import { statusMeta } from '../utils/format'
import type { Listing } from '../data/types'

const route = useRoute()
const router = useRouter()
type TabKey = 'active' | 'sold' | 'draft'
const TABS: { key: TabKey; label: string }[] = [
  { key: 'active', label: 'Активные' },
  { key: 'sold', label: 'Продано' },
  { key: 'draft', label: 'Черновик' },
]
const isTab = (v: unknown): v is TabKey => v === 'active' || v === 'sold' || v === 'draft'
const tab = ref<TabKey>(isTab(route.query.tab) ? route.query.tab : 'active')

const groups = computed<Record<TabKey, Listing[]>>(() => ({
  active: myListings.value.filter(l => l.status === 'active').sort((a, b) => b.createdAt - a.createdAt),
  sold: myListings.value.filter(l => l.status === 'sold').sort((a, b) => (b.soldAt ?? 0) - (a.soldAt ?? 0)),
  draft: myListings.value.filter(l => l.status === 'draft').sort((a, b) => b.createdAt - a.createdAt),
}))
const list = computed(() => groups.value[tab.value])
const tabIndex = computed(() => TABS.findIndex(t => t.key === tab.value))

const menuId = ref<string | null>(null)
function actionsFor(l: Listing) {
  const a: { icon: string; label: string; danger?: boolean; run: () => void }[] = []
  if (l.status === 'active') {
    a.push({ icon: 'pencil', label: 'Редактировать', run: () => router.push(`/new?edit=${l.id}`) })
    a.push({ icon: 'check', label: 'Отметить проданным', run: () => setStatus(l.id, 'sold') })
  }
  if (l.status === 'sold') a.push({ icon: 'undo', label: 'Вернуть в активные', run: () => setStatus(l.id, 'active') })
  if (l.status === 'draft') {
    a.push({ icon: 'sparkles', label: 'Опубликовать', run: () => setStatus(l.id, 'active') })
    a.push({ icon: 'pencil', label: 'Редактировать', run: () => router.push(`/new?edit=${l.id}`) })
  }
  a.push({ icon: 'trash', label: 'Удалить', danger: true, run: () => removeListing(l.id) })
  return a
}
function runAction(fn: () => void) { menuId.value = null; fn() }

const emptyConfig: Record<TabKey, { icon: string; title: string; text: string }> = {
  active: { icon: 'box', title: 'Нет активных объявлений', text: 'Размести первое - это пара минут.' },
  sold: { icon: 'check', title: 'Пока ничего не продано', text: 'Отмечай проданные вещи - они появятся здесь.' },
  draft: { icon: 'pencil', title: 'Черновиков нет', text: 'Начни объявление и сохрани его на потом.' },
}
</script>

<template>
  <div class="space-y-4">
    <h1 class="h-display rise-in text-[28px]">Мои объявления</h1>

    <div class="pill-tabs three rise-in" style="animation-delay: 60ms" role="tablist" aria-label="Статус объявлений">
      <span class="pill-tabs-thumb" :style="{ transform: `translateX(${tabIndex * 100}%)` }" />
      <button v-for="t in TABS" :key="t.key" class="pill-tab" :class="{ on: tab === t.key }"
        role="tab" :aria-selected="tab === t.key" @click="tab = t.key">
        {{ t.label }} · {{ groups[t.key].length }}
      </button>
    </div>

    <div v-if="list.length" class="flex flex-col gap-2.5">
      <div v-for="(l, i) in list" :key="l.id" class="relative">
        <ListingRow :listing="l" :index="i">
          <template #meta>
            <span class="flex items-center gap-1.5">
              <span class="dot" :style="{ background: statusMeta(l).color }" /> {{ statusMeta(l).text }}
            </span>
          </template>
          <template #action>
            <button class="icon-btn icon-btn-sm" aria-label="Действия с объявлением"
              @click="menuId = menuId === l.id ? null : l.id"><Icon name="dots" :size="16" /></button>
          </template>
        </ListingRow>
        <div v-if="menuId === l.id" class="menu-pop" :class="{ up: i >= list.length - 1 && list.length > 2 }">
          <button v-for="a in actionsFor(l)" :key="a.label" class="menu-item" :class="{ danger: a.danger }" @click="runAction(a.run)">
            <Icon :name="a.icon" :size="15" /> {{ a.label }}
          </button>
        </div>
      </div>
    </div>
    <EmptyState v-else :icon="emptyConfig[tab].icon" :title="emptyConfig[tab].title" :text="emptyConfig[tab].text" />

    <div v-if="menuId" class="fixed inset-0 z-40" @click="menuId = null" />
  </div>
</template>