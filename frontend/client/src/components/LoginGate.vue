<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from './Icon.vue'
import { login } from '../store/marketplace'

const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const busy = ref(false)

// Пока гейт открыт, страница под ним не скроллится - ползунок не нужен
let prevOverflow = ''
onMounted(() => {
  prevOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
})
onUnmounted(() => {
  document.body.style.overflow = prevOverflow
})

async function submit() {
  error.value = ''
  busy.value = true
  const res = await login(email.value.trim(), password.value)
  busy.value = false
  if (!res.ok) { error.value = res.error ?? 'Не удалось войти'; return }
  router.push('/profile')
}
</script>

<template>
  <div class="login-gate">
    <form class="card login-card rise-in" @submit.prevent="submit">
      <span class="logo-mark"><Icon name="logo" :size="17" /></span>
      <h1 class="h-display mt-3 text-[22px]">Вход в Куплю НГУ</h1>
      <p class="text-muted mt-1 text-[12.5px]">Только для студентов и сотрудников НГУ</p>

      <div class="mt-4 space-y-3">
        <div>
          <label class="label" for="lg-email">Почта НГУ</label>
          <input id="lg-email" v-model="email" type="email" class="input" placeholder="o.shevchenko2@g.nsu.ru" autocomplete="email" required />
        </div>
        <div>
          <label class="label" for="lg-pass">Пароль</label>
          <input id="lg-pass" v-model="password" type="password" class="input" placeholder="••••••" autocomplete="current-password" required />
        </div>
      </div>

      <p v-if="error" class="error-text mt-3" role="alert">{{ error }}</p>

      <button type="submit" class="btn btn-primary mt-4 w-full" :disabled="busy">
        {{ busy ? 'Входим…' : 'Войти' }}
      </button>
      <p class="hint mt-3 text-center">Бэкенд ещё не подключён: подойдёт любая почта НГУ и пароль от 6 символов.</p>
    </form>
  </div>
</template>