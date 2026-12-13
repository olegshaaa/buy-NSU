<script setup lang="ts">
import { onUnmounted, watch } from 'vue'
const props = defineProps<{ open: boolean; title: string; text: string; confirmLabel: string; cancelLabel?: string }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'confirm'): void }>()
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') emit('close') }
watch(() => props.open, v => {
  if (v) document.addEventListener('keydown', onKey)
  else document.removeEventListener('keydown', onKey)
})
onUnmounted(() => document.removeEventListener('keydown', onKey))
</script>
<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="scrim" @click="emit('close')" @wheel.prevent @touchmove.prevent />
    </Transition>
    <Transition name="dialog">
      <section v-if="open" class="dialog-panel" role="alertdialog" aria-modal="true" :aria-label="title">
        <h2 class="h-display text-[17px]">{{ title }}</h2>
        <p class="text-muted mt-2 text-[13px] leading-relaxed">{{ text }}</p>
        <div class="mt-4 flex gap-2">
          <button class="btn btn-outline flex-1" @click="emit('close')">{{ cancelLabel ?? 'Отмена' }}</button>
          <button class="btn btn-danger-solid flex-1" @click="emit('confirm')">{{ confirmLabel }}</button>
        </div>
      </section>
    </Transition>
  </Teleport>
</template>