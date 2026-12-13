<script setup lang="ts">
import Icon from './Icon.vue'
defineProps<{ icon: string; title: string; text?: string; actionLabel?: string }>()
const emit = defineEmits<{ (e: 'action'): void }>()
</script>

<template>
  <div class="empty rise-in">
    <span class="empty-ico"><Icon :name="icon" :size="28" /></span>
    <h3 class="sec-title">{{ title }}</h3>
    <p v-if="text" class="text-muted max-w-60 text-[12.5px] leading-relaxed">{{ text }}</p>
    <button v-if="actionLabel" class="btn btn-soft btn-sm mt-3" @click="emit('action')">{{ actionLabel }}</button>
  </div>
</template>