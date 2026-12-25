<script setup lang="ts">
import { useRouter } from 'vue-router'
import SmartImage from './SmartImage.vue'
import { formatPrice } from '../utils/format'
import type { Listing } from '../data/types'

const props = defineProps<{ listing: Listing; index?: number }>()
const router = useRouter()
function open() { router.push(`/listings/${props.listing.id}`) }
</script>

<template>
  <article class="row-item rise-in" :style="{ animationDelay: `${(index ?? 0) * 40}ms` }" tabindex="0" @click="open" @keydown.enter="open">
    <div class="row-thumb"><SmartImage :src="listing.photos[0]" :alt="listing.title" /></div>
    <div class="min-w-0 flex-1">
      <div class="price">{{ formatPrice(listing.price) }}</div>
      <h3 class="mt-0.5 truncate text-[13.5px] font-medium">{{ listing.title }}</h3>
      <div class="text-muted mt-1 text-[11.5px]"><slot name="meta" /></div>
    </div>
    <div class="text-muted hidden shrink-0 text-[12.5px] md:block"><slot name="aside" /></div>
    <div @click.stop @keydown.stop><slot name="action" /></div>
  </article>
</template>