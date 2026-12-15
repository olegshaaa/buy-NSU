<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import SmartImage from './SmartImage.vue'
import { CATEGORIES } from '../data/mock'
import { discountPercent, formatPrice } from '../utils/format'
import type { Listing } from '../data/objects/index.ts'

const props = defineProps<{ listing: Listing; index?: number }>()
const router = useRouter()
const cat = computed(() => CATEGORIES.find(c => c.id === props.listing.category)!)
function open() { router.push(`/listings/${props.listing.id}`) }
</script>
<template>
  <article class="row-item rise-in" :style="{ animationDelay: `${(index ?? 0) * 40}ms` }" tabindex="0" @click="open" @keydown.enter="open">
    <div class="row-thumb"><SmartImage :src="listing.photos[0]" :alt="listing.title" :icon="cat.icon" :tint="cat.tint" /></div>
    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span class="price">{{ formatPrice(listing.price) }}</span>
        <span v-if="listing.oldPrice" class="price-old">Было {{ formatPrice(listing.oldPrice) }}</span>
        <span v-if="listing.oldPrice" class="tag tag-sale">дешевле на {{ discountPercent(listing) }}%</span>
      </div>
      <h3 class="mt-0.5 truncate text-[13.5px] font-medium">{{ listing.title }}</h3>
      <div class="text-muted mt-1 text-[11.5px]"><slot name="meta" /></div>
    </div>
    <div class="text-muted hidden shrink-0 text-[12.5px] md:block"><slot name="aside" /></div>
    <div @click.stop @keydown.stop><slot name="action" /></div>
  </article>
</template>