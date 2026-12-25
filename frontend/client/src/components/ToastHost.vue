<script setup lang="ts">
import Icon from './Icon.vue'
import { dismissToast, store } from '../store/marketplace.ts'
import type { Toast } from '../data/objects/index.ts'

function act(t: Toast) { t.onAction?.(); dismissToast(t.id) }
</script>

<template>
  <div class="toast-wrap" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="t in store.toasts" :key="t.id" class="toast">
        <Icon :name="t.icon" :size="17" class="toast-ico" />
        <span class="min-w-0">{{ t.message }}</span>
        <button v-if="t.actionLabel" class="toast-action" @click="act(t)">{{ t.actionLabel }}</button>
        <span class="toast-bar" :style="{ animationDuration: t.duration + 'ms' }" />
      </div>
    </TransitionGroup>
  </div>
</template>