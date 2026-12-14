<script setup lang="ts">
// Шапка по референсу: лого · Поиск · Избранное · Мои объявления · [Разместить объявление]
import { useRoute, useRouter } from 'vue-router'
import Icon from './Icon.vue'
import SmartImage from './SmartImage.vue'
import { favoritesCount, store } from '../store/marketplace'

const route = useRoute()
const router = useRouter()
</script>

<template>
  <header class="app-header">
    <div class="wrap app-header-inner">
      <RouterLink to="/" class="flex min-w-0 items-center gap-2.5">
        <span class="logo-mark"><Icon name="logo" :size="17" /></span>
        <span class="h-display truncate text-[17px]">Куплю НГУ</span>
      </RouterLink>

      <nav class="header-nav" aria-label="Основная навигация">
        <RouterLink to="/" class="nav-link" :class="{ active: route.name === 'search' || route.name === 'listing' }">
          <Icon name="search" :size="16" /> Поиск
        </RouterLink>
        <RouterLink to="/favorites" class="nav-link" :class="{ active: route.name === 'favorites' }">
          <Icon name="heart" :size="16" :filled="route.name === 'favorites'" /> Избранное
          <span v-if="favoritesCount > 0" class="nav-badge">{{ favoritesCount }}</span>
        </RouterLink>
        <RouterLink to="/my-listings" class="nav-link" :class="{ active: route.name === 'my-listings' }">
          <Icon name="box" :size="16" /> Мои объявления
        </RouterLink>
      </nav>

      <div class="ml-auto flex items-center gap-2">
        <RouterLink to="/profile" class="avatar-btn" :class="{ active: route.name === 'profile' }" aria-label="Профиль">
          <SmartImage :src="store.user.avatar" :alt="store.user.name" icon="user" />
        </RouterLink>
        <button class="btn btn-primary btn-sm" @click="router.push('/new')">
          <Icon name="plus" :size="16" /> Разместить объявление
        </button>
      </div>
    </div>
  </header>
</template>