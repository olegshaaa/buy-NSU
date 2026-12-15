<script setup lang="ts">
// По референсу: вкладки «Активные / Архив», пустое состояние архива
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import ListingRow from '../components/ListingRow.vue'
import EmptyState from '../components/EmptyState.vue'
import { myListings, removeListing, setStatus } from '../store/marketplace.ts'
import { statusMeta } from '../utils/format.ts'
import type { Listing } from '../data/objects/index.ts'

const router = useRouter()
type TabKey = 'active' | 'archived'
const tab = ref<TabKey>('active')
const groups = computed<Record<TabKey, Listing[]>>(() => ({
  active: myListings.value.filter(l => l.status === 'active').sort((a, b) => b.createdAt - a.createdAt),
  archived: myListings.value.filter(l => l.status === 'archived').sort((a, b) => b.createdAt - a.createdAt),
}))
const list = computed(() => groups.value[tab.value])
const tabIndex = computed(() => (tab.value === 'active' ? 0 : 1))

const menuId = ref<string | null>(null)
function actionsFor(l: Listing) {
  const a: { icon: string; label: string; danger?: boolean; run: () => void }[] = []
  if (l.status === 'active') {
    a.push({ icon: 'pencil', label: 'Редактировать', run: () => router.push(`/new?edit=${l.id}`) })
    a.push({ icon: 'check', label: 'Отметить проданным', run: () => setStatus(l.id, 'sold') })
    a.push({ icon: 'archive', label: 'В архив', run: () => setStatus(l.id, 'archived') })
  }
  if (l.status === 'archived') a.push({ icon: 'undo', label: 'Вернуть из архива', run: () => setStatus(l.id, 'active') })
  a.push({ icon: 'trash', label: 'Удалить', danger: true, run: () => removeListing(l.id) })
  return a
}
function runAction(fn: () => void) { menuId.value = null; fn() }
</script>

<template>
  <div class="space-y-4">
    <div class="rise-in flex items-center justify-between gap-3">
      <h1 class="h-display text-[28px]">Мои объявления</h1>
      <button class="btn btn-primary btn-sm" @click="router.push('/new')"><Icon name="plus" :size="15" /> Разместить</button>
    </div>

    <div class="pill-tabs two rise-in" style="animation-delay: 60ms" role="tablist" aria-label="Статус объявлений">
      <span class="pill-tabs-thumb" :style="{ transform: `translateX(${tabIndex * 100}%)` }" />
      <button class="pill-tab" :class="{ on: tab === 'active' }" role="tab" :aria-selected="tab === 'active'" @click="tab = 'active'">Активные · {{ groups.active.length }}</button>
      <button class="pill-tab" :class="{ on: tab === 'archived' }" role="tab" :aria-selected="tab === 'archived'" @click="tab = 'archived'">Архив · {{ groups.archived.length }}</button>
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
            <button class="icon-btn icon-btn-sm" aria-label="Действия с объявлением" @click="menuId = menuId === l.id ? null : l.id"><Icon name="dots" :size="16" /></button>
          </template>
        </ListingRow>
        <div v-if="menuId === l.id" class="menu-pop" :class="{ up: i >= list.length - 1 && list.length > 2 }">
          <button v-for="a in actionsFor(l)" :key="a.label" class="menu-item" :class="{ danger: a.danger }" @click="runAction(a.run)">
            <Icon :name="a.icon" :size="15" /> {{ a.label }}
          </button>
        </div>
      </div>
    </div>
    <EmptyState v-else-if="tab === 'archived'" icon="archive" title="В архиве пока нет объявлений" text="Здесь будут отображаться архивные объявления." />
    <EmptyState v-else icon="box" title="Нет активных объявлений" text="Размести первое — это пара минут." action-label="Разместить" @action="router.push('/new')" />

    <div v-if="menuId" class="fixed inset-0 z-40" @click="menuId = null" />
  </div>
</template>