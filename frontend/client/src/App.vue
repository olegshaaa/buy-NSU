<script setup lang="ts">
// Десктопный каркас: фиксированная шапка + широкий контейнер
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import ToastHost from './components/ToastHost.vue'
import LoginGate from './components/LoginGate.vue'
import { store } from './store/marketplace'

const route = useRoute()
watch(() => route.path, () => window.scrollTo({ top: 0 }))
</script>

<template>
  <AppHeader />
  <main class="app-main">
    <div class="wrap">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </div>
  </main>
  <ToastHost />
  <Transition name="fade">
    <LoginGate v-if="!store.session" />
  </Transition>
</template>