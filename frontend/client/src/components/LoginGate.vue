<script setup lang="ts">
import { computed, ref } from 'vue'
import Icon from './Icon.vue'
import { login, store } from '../store/marketplace'
const email = ref(store.user.email)
const valid = computed(() => /@([a-z]+\.)?nsu\.ru$/i.test(email.value.trim()))
function submit() { if (valid.value) login(email.value.trim()) }
</script>
<template>
  <div class="login-gate">
    <Icon name="logo" :size="260" class="pointer-events-none absolute -right-16 -top-14 opacity-10" />
    <div class="rise-in relative w-full max-w-105">
      <span class="logo-mark" style="width: 56px; height: 56px; border-radius: 18px"><Icon name="logo" :size="28" /></span>
      <h1 class="h-display mt-5 text-[28px]">Куплю НГУ</h1>
      <p class="mt-2 text-[13.5px] leading-relaxed" style="color: rgba(255,255,255,.75)">Маркетплейс для своих: покупай и продавай внутри НГУ.</p>
      <form class="mt-6 rounded-2xl p-4" style="background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.15)" @submit.prevent="submit">
        <label class="label" for="login-email" style="color: rgba(255,255,255,.9)">Почта НГУ</label>
        <input id="login-email" v-model="email" type="email" class="input-dark" placeholder="a.smirnova@g.nsu.ru" autocomplete="email" />
        <p class="hint" style="color: rgba(255,255,255,.55)">Подойдёт @nsu.ru или @g.nsu.ru</p>
        <button type="submit" class="btn btn-light mt-4 w-full" :disabled="!valid"><Icon name="arrow-right" :size="17" /> Войти</button>
      </form>
      <p class="mt-4 text-center text-[11px]" style="color: rgba(255,255,255,.45)">Вход только для студентов и сотрудников НГУ</p>
    </div>
  </div>
</template>