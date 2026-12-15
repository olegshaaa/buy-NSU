<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from './Icon.vue'
import SmartImage from './SmartImage.vue'
import { isFavorite, toggleFavorite } from '../store/marketplace'
import { CATEGORIES } from '../data/mock'
import { discountPercent, formatPrice, timeAgo } from '../utils/format'
import type { Listing } from '../data/objects/index.ts'

const props = defineProps<{ listing: Listing; index?: number }>()
const router = useRouter()
const fav = computed(() => isFavorite(props.listing.id))
const cat = computed(() => CATEGORIES.find(c => c.id === props.listing.category)!)
const pop = ref(false)

function onFav() { toggleFavorite(props.listing.id); pop.value = true }
function open() { router.push(`/listings/${props.listing.id}`) }
</script>

<template>
  <article class="product-card rise-in" :style="{ animationDelay: `${(index ?? 0) * 45}ms` }"
    tabindex="0" @click="open" @keydown.enter="open">
    <div class="relative aspect-4/3">
      <SmartImage :src="listing.photos[0]" :alt="listing.title" :icon="cat.icon" :tint="cat.tint" />
      <div class="absolute left-2 top-2 flex gap-1">
        <span v-if="listing.price === 0" class="tag tag-free">Бесплатно</span>
        <span v-else-if="listing.oldPrice" class="tag tag-sale">−{{ discountPercent(listing) }}%</span>
      </div>
      <span v-if="listing.sellerId === 'me'" class="tag tag-mine absolute bottom-2 left-2">Ваше</span>
      <button class="heart-btn absolute right-2 top-2" :class="{ fav, pop }"
        :aria-label="fav ? 'Убрать из избранного' : 'В избранное'"
        @click.stop="onFav" @animationend="pop = false">
        <Icon name="heart" :size="16" :filled="fav" />
      </button>
    </div>
    <div class="p-2.5 pt-2">
      <div class="price">{{ formatPrice(listing.price) }}</div>
      <h3 class="mt-0.5 min-h-8 text-[12.5px] font-medium leading-snug line-clamp-2">{{ listing.title }}</h3>
      <p class="text-muted mt-1 text-[11px]">{{ timeAgo(listing.createdAt) }}</p>
    </div>
  </article>
</template>