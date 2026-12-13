<script setup lang="ts">
// Шиммер при загрузке + фирменный фолбэк, если фото не загрузилось
import { ref, watch } from 'vue'
import Icon from './Icon.vue'

const props = withDefaults(defineProps<{ src?: string; alt?: string; icon?: string; tint?: string }>(), {
  src: '', alt: '', icon: 'box', tint: 'var(--green-100)',
})
const loaded = ref(false)
const failed = ref(false)
watch(() => props.src, () => { loaded.value = false; failed.value = false })
</script>

<template>
  <div class="img-shell" :class="{ done: loaded || failed || !src }">
    <div v-if="failed || !src" class="img-fallback"
      :style="{ background: `linear-gradient(135deg, ${tint}, var(--surface))` }">
      <Icon :name="icon" :size="26" style="color: var(--green-600); opacity: .55" />
    </div>
    <img v-else :src="src" :alt="alt" loading="lazy"
      class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
      :class="loaded ? 'opacity-100' : 'opacity-0'"
      @load="loaded = true" @error="failed = true" />
  </div>
</template>