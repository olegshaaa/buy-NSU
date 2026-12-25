<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import SmartImage from '../components/SmartImage.vue'
import ListingRow from '../components/ListingRow.vue'
import BottomSheet from '../components/BottomSheet.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import RulesContent from '../components/RulesContent.vue'
import { logout, myListings, soldCount, store, toast, updateUser } from '../store/marketplace'
import { plural, statusMeta } from '../utils/format'
import type { Listing, ListingStatus } from '../data/objects/index.ts'

const router = useRouter()
const TABS: { key: ListingStatus; label: string }[] = [
  { key: 'active', label: 'Активные' },
  { key: 'sold', label: 'Продано' },
  { key: 'draft', label: 'Черновик' },
]
const miniTab = ref<ListingStatus>('active')
const groups = computed<Record<ListingStatus, Listing[]>>(() => ({
  active: myListings.value.filter(l => l.status === 'active'),
  sold: myListings.value.filter(l => l.status === 'sold'),
  draft: myListings.value.filter(l => l.status === 'draft'),
  archived: myListings.value.filter(l => l.status === 'archived'),
}))
const miniList = computed(() => groups.value[miniTab.value].slice(0, 2))

const editOpen = ref(false)
const accountOpen = ref(false)
const rulesOpen = ref(false)
const logoutOpen = ref(false)
const editForm = reactive({ name: '', about: '', vk: '', tg: '' })
function openEdit() {
  editForm.name = store.user.name
  editForm.about = store.user.about
  editForm.vk = store.user.vk
  editForm.tg = store.user.tg
  editOpen.value = true
}
function saveProfile() {
  if (editForm.name.trim().length < 2) return
  updateUser({ name: editForm.name.trim(), about: editForm.about.trim() || 'Студент НГУ', vk: editForm.vk.trim(), tg: editForm.tg.trim() })
  editOpen.value = false
  toast('Профиль обновлён', { icon: 'check' })
}
function confirmLogout() { logoutOpen.value = false; logout() }
</script>

<template>
  <div class="space-y-5">
    <h1 class="h-display rise-in text-[28px]">Мой профиль</h1>

    <section class="profile-card rise-in" style="animation-delay: 50ms">
      <div class="relative z-10 flex items-center gap-4">
        <div class="avatar-ring"><SmartImage :src="store.user.avatar" :alt="store.user.name" icon="user" /></div>
        <div class="min-w-0 flex-1">
          <h2 class="h-display truncate text-[19px]">{{ store.user.name }}</h2>
          <div class="mt-0.5 flex items-center gap-1 text-[12px]" style="color: rgba(255,255,255,.85)"><Icon name="check-badge" :size="13" /> {{ store.user.about }}</div>
          <p v-if="store.prefs.showEmail" class="mt-1.5 truncate text-[12px]" style="color: rgba(255,255,255,.7)">{{ store.user.email }}</p>
        </div>
        <button class="icon-btn icon-btn-light" aria-label="Редактировать профиль" @click="openEdit"><Icon name="pencil" :size="16" /></button>
      </div>
    </section>

    <div class="rise-in grid grid-cols-2 gap-3" style="animation-delay: 90ms">
      <div class="stat-card">
        <div class="flex items-center gap-1.5">
          <Icon name="star" :size="16" filled style="color: var(--amber-500)" />
          <span class="h-display text-[22px]">{{ store.user.rating.toFixed(1).replace('.', ',') }}</span>
        </div>
        <span class="text-muted text-[11.5px]">{{ store.user.reviews }} {{ plural(store.user.reviews, ['отзыв', 'отзыва', 'отзывов']) }}</span>
      </div>
      <div class="stat-card">
        <span class="h-display text-[22px]">{{ soldCount }}</span>
        <span class="text-muted text-[11.5px]">{{ plural(soldCount, ['вещь нашла', 'вещи нашли', 'вещей нашли']) }} дом</span>
      </div>
    </div>

    <section class="rise-in" style="animation-delay: 130ms">
      <div class="mb-2.5 flex items-center justify-between">
        <h2 class="sec-title">Мои объявления</h2>
        <button class="icon-btn icon-btn-sm" aria-label="Новое объявление" @click="router.push('/new')"><Icon name="plus" :size="16" /></button>
      </div>
      <div class="h-scroll mb-2.5">
        <button v-for="t in TABS" :key="t.key" class="chip" :class="{ on: miniTab === t.key }" @click="miniTab = t.key">{{ t.label }} <span class="cnt">{{ groups[t.key].length }}</span></button>
      </div>
      <div v-if="miniList.length" class="flex flex-col gap-2.5">
        <ListingRow v-for="(l, i) in miniList" :key="l.id" :listing="l" :index="i">
          <template #meta>
            <span class="flex items-center gap-1.5"><span class="dot" :style="{ background: statusMeta(l).color }" /> {{ statusMeta(l).text }}</span>
          </template>
          <template #action><Icon name="chevron-right" :size="16" class="text-muted" /></template>
        </ListingRow>
      </div>
      <p v-else class="text-muted py-3 text-center text-[12px]">Здесь пока пусто</p>
      <button class="link mt-2.5 w-full text-center text-[12.5px]" @click="router.push('/my-listings')">Все объявления →</button>
    </section>

    <section class="rise-in" style="animation-delay: 170ms">
      <h2 class="sec-title mb-2.5">Настройки</h2>
      <div class="card divide-rows overflow-hidden">
        <button class="settings-row" @click="accountOpen = true">
          <span class="set-ico" style="background: var(--blue-100); color: var(--blue-600)"><Icon name="shield" :size="17" /></span>
          <span class="min-w-0 flex-1">
            <span class="block text-[13px] font-semibold">Аккаунт и безопасность</span>
            <span class="text-muted block text-[11px]">Почта НГУ подтверждена</span>
          </span>
          <Icon name="chevron-right" :size="16" class="text-muted" />
        </button>
        <button class="settings-row" @click="rulesOpen = true">
          <span class="set-ico" style="background: var(--amber-100); color: var(--amber-500)"><Icon name="help" :size="17" /></span>
          <span class="min-w-0 flex-1">
            <span class="block text-[13px] font-semibold">Помощь и правила</span>
            <span class="text-muted block text-[11px]">Как покупать и продавать</span>
          </span>
          <Icon name="chevron-right" :size="16" class="text-muted" />
        </button>
      </div>
    </section>

    <button class="mx-auto flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold transition-colors hover:bg-[#f9e7e2]" style="color: var(--red-600)" @click="logoutOpen = true">
      <Icon name="logout" :size="16" /> Выйти из аккаунта
    </button>

    <BottomSheet :open="editOpen" title="Редактировать профиль" @close="editOpen = false">
      <div class="space-y-3 pb-1">
        <div>
          <label class="label" for="pf-name">Имя</label>
          <input id="pf-name" v-model="editForm.name" class="input" maxlength="40" placeholder="Аня Смирнова" />
        </div>
        <div>
          <label class="label" for="pf-about">О себе</label>
          <input id="pf-about" v-model="editForm.about" class="input" maxlength="40" placeholder="Студентка НГУ" />
        </div>
        <div>
          <label class="label" for="pf-vk">ВКонтакте</label>
          <input id="pf-vk" v-model="editForm.vk" class="input" maxlength="40" placeholder="anya.smirnova" />
          <p class="hint">Короткое имя профиля, без vk.com/ — его увидят покупатели</p>
        </div>
        <div>
          <label class="label" for="pf-tg">Телеграм</label>
          <input id="pf-tg" v-model="editForm.tg" class="input" maxlength="40" placeholder="@anya_nsu" />
          <p class="hint">Юзернейм через @ — его увидят покупатели</p>
        </div>
        <button class="btn btn-primary w-full" :disabled="editForm.name.trim().length < 2" @click="saveProfile">Сохранить</button>
      </div>
    </BottomSheet>

    <BottomSheet :open="accountOpen" title="Аккаунт и безопасность" @close="accountOpen = false">
      <div class="card divide-rows overflow-hidden">
        <div class="settings-row">
          <span class="set-ico" style="background: var(--blue-100); color: var(--blue-600)"><Icon name="mail" :size="17" /></span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-[13px] font-semibold">{{ store.user.email }}</span>
            <span class="text-muted block text-[11px]">Почта НГУ</span>
          </span>
          <span class="tag tag-sale">Подтверждена</span>
        </div>
        <div class="settings-row">
          <span class="set-ico" style="background: var(--green-100); color: var(--green-700)"><Icon name="shield" :size="17" /></span>
          <span class="min-w-0 flex-1">
            <span class="block text-[13px] font-semibold">Вход через почту НГУ</span>
            <span class="text-muted block text-[11px]">Только студенты и сотрудники</span>
          </span>
        </div>
        <div class="settings-row">
          <span class="set-ico" style="background: var(--amber-100); color: var(--amber-500)"><Icon name="clock" :size="17" /></span>
          <span class="min-w-0 flex-1">
            <span class="block text-[13px] font-semibold">Сессия активна</span>
            <span class="text-muted block text-[11px]">Это устройство</span>
          </span>
        </div>
      </div>
    </BottomSheet>

    <BottomSheet :open="rulesOpen" title="Помощь и правила" @close="rulesOpen = false">
      <RulesContent />
      <button class="btn btn-primary mt-4 w-full" @click="rulesOpen = false">Понятно</button>
    </BottomSheet>

    <ConfirmDialog :open="logoutOpen" title="Выйти из аккаунта?" text="Объявления и черновики останутся на месте. Вернуться можно через почту НГУ." confirm-label="Выйти" cancel-label="Остаться" @close="logoutOpen = false" @confirm="confirmLogout" />
  </div>
</template>