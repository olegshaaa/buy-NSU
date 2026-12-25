<script setup lang="ts">
// Форма публикации: фото, название, цена, место, описание. Без категорий и состояния.
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'
import SmartImage from '../components/SmartImage.vue'
import BottomSheet from '../components/BottomSheet.vue'
import RulesContent from '../components/RulesContent.vue'
import { addListing, getListing, toast, updateListing } from '../store/marketplace'
import { DEMO_PHOTOS, LOCATIONS } from '../data/mock'
import type { ListingDraftInput } from '../data/types'

const route = useRoute()
const router = useRouter()

const editId = computed(() => (route.query.edit as string) || null)
const editing = computed(() => (editId.value ? getListing(editId.value) : undefined))

const form = reactive({ title: '', price: '', description: '', location: LOCATIONS[0] })
const photos = ref<string[]>([])
const errors = reactive<Record<string, string>>({})
const shake = ref(false)
const rulesOpen = ref(false)

function resetForm() {
  form.title = ''; form.price = ''; form.description = ''; form.location = LOCATIONS[0]
  photos.value = []
  Object.keys(errors).forEach(k => delete errors[k])
}
watch(editId, id => {
  if (!id) { resetForm(); return }
  const l = getListing(id)
  if (!l) { router.replace('/new'); return }
  form.title = l.title
  form.price = String(l.price)
  form.description = l.description
  form.location = l.location
  photos.value = [...l.photos]
  Object.keys(errors).forEach(k => delete errors[k])
}, { immediate: true })

function addFiles(files: FileList | null) {
  if (!files) return
  const room = 10 - photos.value.length
  Array.from(files).filter(f => f.type.startsWith('image/')).slice(0, room).forEach(f => photos.value.push(URL.createObjectURL(f)))
}
function onPick(e: Event) { const input = e.target as HTMLInputElement; addFiles(input.files); input.value = '' }
function onDrop(e: DragEvent) { addFiles(e.dataTransfer?.files ?? null) }
function removePhoto(i: number) { const [url] = photos.value.splice(i, 1); if (url.startsWith('blob:')) URL.revokeObjectURL(url) }
function setMain(i: number) { if (i === 0) return; const [p] = photos.value.splice(i, 1); photos.value.unshift(p) }
function addDemoPhotos() {
  const pool = DEMO_PHOTOS.filter(p => !photos.value.includes(p))
  photos.value.push(...pool.slice(0, 10 - photos.value.length))
  toast('Добавили пример фото', { icon: 'camera' })
}

function validateField(key: string): boolean {
  let msg = ''
  if (key === 'title' && form.title.trim().length < 4) msg = 'Минимум 4 символа — что продаёшь?'
  if (key === 'price' && form.price === '') msg = 'Укажи цену (0 — если отдаёшь даром)'
  if (key === 'description' && form.description.trim().length < 20) msg = 'Хотя бы 20 символов — так доверяют больше'
  if (msg) errors[key] = msg
  else delete errors[key]
  return !msg
}
function validateAll(): boolean {
  const keys = ['title', 'price', 'description']
  const ok = keys.map(validateField).every(Boolean)
  if (!ok) {
    shake.value = true
    const first = keys.find(k => errors[k])
    document.getElementById(`f-${first}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  return ok
}
function buildPayload(status: ListingDraftInput['status']): ListingDraftInput {
  return { title: form.title.trim(), price: Number(form.price || 0), description: form.description.trim(), photos: [...photos.value], location: form.location, status }
}
function publish() {
  if (!validateAll()) return
  if (editing.value) {
    updateListing(editing.value.id, buildPayload(editing.value.status))
    toast('Изменения сохранены', { icon: 'check' })
    router.push(`/listings/${editing.value.id}`)
  } else {
    const id = addListing(buildPayload('active'))
    toast('Объявление опубликовано — уже в поиске', { icon: 'sparkles' })
    router.push(`/listings/${id}`)
  }
}
function saveDraft() {
  if (form.title.trim().length < 1) { errors.title = 'Хотя бы название — чтобы не потерять'; return }
  if (editing.value) { updateListing(editing.value.id, buildPayload('draft')); toast('Черновик обновлён', { icon: 'archive' }) }
  else { addListing(buildPayload('draft')); toast('Черновик сохранён', { icon: 'archive' }) }
  router.push('/my-listings')
}
</script>

<template>
  <div class="form-col space-y-5">
    <h1 class="h-display rise-in text-[28px] leading-tight">{{ editing ? 'Обновить объявление' : 'Дать вещи новую жизнь' }}</h1>

    <section class="rise-in" style="animation-delay: 50ms">
      <div class="mb-2 flex items-baseline justify-between">
        <span class="label" style="margin-bottom: 0">Фото товара</span>
        <span class="text-muted text-[11.5px]">{{ photos.length }} из 10</span>
      </div>
      <div class="grid grid-cols-5 gap-2.5" @dragover.prevent @drop.prevent="onDrop">
        <div v-for="(p, i) in photos" :key="p" class="relative aspect-square cursor-pointer overflow-hidden rounded-xl"
          :title="i === 0 ? 'Главное фото' : 'Сделать главным'" @click="setMain(i)">
          <SmartImage :src="p" :alt="`Фото ${i + 1}`" icon="camera" />
          <span v-if="i === 0" class="tag tag-main absolute bottom-1.5 left-1.5">Главное</span>
          <button class="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full text-white" style="background: rgba(32,40,31,.7)" aria-label="Удалить фото" @click.stop="removePhoto(i)"><Icon name="x" :size="12" /></button>
        </div>
        <label v-if="photos.length < 10" class="photo-add">
          <Icon name="camera" :size="20" /> Добавить
          <input type="file" accept="image/*" multiple class="hidden" @change="onPick" />
        </label>
      </div>
      <div class="mt-1.5 flex items-baseline justify-between gap-2">
        <p class="hint" style="margin-top: 0">Покажи вещь целиком и важные детали. Нажми на фото, чтобы сделать его главным.</p>
        <button v-if="photos.length < 10" class="link shrink-0 text-[11px]" @click="addDemoPhotos">Пример фото</button>
      </div>
    </section>

    <div id="f-title" class="rise-in" style="animation-delay: 90ms">
      <label class="label" for="inp-title">Название <span class="req">*</span></label>
      <input id="inp-title" v-model="form.title" class="input" :class="{ invalid: errors.title }" maxlength="70" placeholder="Настольная лампа, жёлтая" @blur="validateField('title')" />
      <p v-if="errors.title" class="error-text">{{ errors.title }}</p>
      <p v-else class="hint">Коротко и понятно - что продаёшь?</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <div id="f-price" class="rise-in" style="animation-delay: 120ms">
        <label class="label" for="inp-price">Цена <span class="req">*</span></label>
        <div class="relative">
          <input id="inp-price" v-model="form.price" class="input pr-9" :class="{ invalid: errors.price }" inputmode="numeric" placeholder="700" @input="form.price = form.price.replace(/\D/g, '').slice(0, 7)" @blur="validateField('price')" />
          <span class="text-muted absolute right-3.5 top-1/2 -translate-y-1/2 text-[14px]">₽</span>
        </div>
        <p v-if="errors.price" class="error-text">{{ errors.price }}</p>
        <p v-else class="hint">0 ₽ - метка «Бесплатно»</p>
      </div>
      <div class="rise-in" style="animation-delay: 140ms">
        <label class="label" for="inp-loc">Где забирать</label>
        <div class="select-wrap">
          <select id="inp-loc" v-model="form.location" class="select">
            <option v-for="l in LOCATIONS" :key="l" :value="l">{{ l }}</option>
          </select>
          <Icon name="chevron-down" :size="16" />
        </div>
      </div>
    </div>

    <div id="f-description" class="rise-in" style="animation-delay: 160ms">
      <label class="label" for="inp-desc">Описание <span class="req">*</span></label>
      <textarea id="inp-desc" v-model="form.description" class="textarea" :class="{ invalid: errors.description }" maxlength="600" placeholder="Удобная лампа для вечерней учёбы. Всё работает, без царапин…" @blur="validateField('description')" />
      <div class="flex items-baseline justify-between gap-2">
        <p v-if="errors.description" class="error-text">{{ errors.description }}</p>
        <p v-else class="hint">Расскажи о комплекте и особенностях вещи.</p>
        <span class="text-muted shrink-0 text-[11px]">{{ form.description.length }}/600</span>
      </div>
    </div>

    <div class="space-y-2.5 pt-1">
      <button class="btn btn-primary w-full py-3.5 text-[15px]" :class="{ shake }" @click="publish" @animationend="shake = false">
        {{ editing ? 'Сохранить изменения' : 'Опубликовать объявление' }} <Icon name="arrow-up-right" :size="17" />
      </button>
      <button v-if="editing" class="btn btn-outline w-full" @click="router.back()">Отмена</button>
      <button v-else class="btn btn-soft w-full" @click="saveDraft"><Icon name="archive" :size="16" /> Сохранить в черновик</button>
      <p class="text-muted pt-1 text-center text-[11px] leading-relaxed">
        Публикуя объявление, ты принимаешь <button class="link" @click="rulesOpen = true">правила сообщества</button> «Куплю НГУ»
      </p>
    </div>

    <BottomSheet :open="rulesOpen" title="Правила сообщества" @close="rulesOpen = false">
      <RulesContent />
      <button class="btn btn-primary mt-4 w-full" @click="rulesOpen = false">Понятно</button>
    </BottomSheet>
  </div>
</template>