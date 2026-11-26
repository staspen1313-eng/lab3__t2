<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const name = ref('')
const errorMessage = ref('')

function signIn(): void {
  errorMessage.value = ''

  try {
    authStore.signIn(name.value)
    const redirect = route.query.redirect
    const destination =
      typeof redirect === 'string' && redirect.startsWith('/kitchen') ? redirect : '/kitchen'

    void router.replace(destination)
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'Не удалось выполнить вход.'
  }
}
</script>

<template>
  <section class="mx-auto grid min-h-[65vh] max-w-4xl items-center gap-10 md:grid-cols-2">
    <div>
      <p class="text-sm font-bold uppercase tracking-[0.18em] text-primary">Личное пространство</p>
      <h1 class="mt-3 text-4xl font-black leading-tight sm:text-5xl">Добро пожаловать на свою кухню</h1>
      <p class="mt-5 leading-7 text-base-content/65">
        Введите имя — и сможете сохранять и добавлять собственные рецепты.
      </p>
    </div>
    <form class="card border border-base-300/70 bg-base-100 shadow-sm" @submit.prevent="signIn">
      <div class="card-body p-6 sm:p-8">
        <h2 class="card-title text-2xl">Вход</h2>
        <label class="form-control mt-3">
          <span class="label-text mb-2 font-semibold">Ваше имя</span>
          <input
            v-model="name"
            class="input input-bordered w-full"
            type="text"
            autocomplete="name"
            maxlength="60"
            placeholder="Например, Анна"
            required
          />
        </label>
        <div v-if="errorMessage" class="alert alert-error mt-2 py-3" role="alert">
          {{ errorMessage }}
        </div>
        <button class="btn btn-primary mt-3 w-full" type="submit">Войти на кухню</button>
        <p class="mt-2 text-center text-xs text-base-content/50">
          Это демо-вход без пароля; имя хранится в браузере.
        </p>
      </div>
    </form>
  </section>
</template>
