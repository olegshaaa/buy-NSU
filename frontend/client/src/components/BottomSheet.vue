<script setup lang="ts">
import { onUnmounted, watch } from 'vue'
import Icon from './Icon.vue'
const props = defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ (e: 'close'): void }>()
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
    <Transition name="sheet">
      <section v-if="open" class="sheet-panel" role="dialog" aria-modal="true" :aria-label="title">
        <div class="sheet-grab" />
        <header class="sheet-head">
          <h2 class="sec-title">{{ title }}</h2>
          <button class="icon-btn icon-btn-sm" aria-label="Закрыть" @click="emit('close')"><Icon name="x" :size="16" /></button>
        </header>
        <div class="sheet-body"><slot /></div>
      </section>
    </Transition>
  </Teleport>
</template>