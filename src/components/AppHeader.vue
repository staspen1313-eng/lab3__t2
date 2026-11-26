<script setup lang="ts">
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
</script>

<template>
  <header class="border-b border-base-300/70 bg-base-100/85 backdrop-blur">
    <div class="navbar mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex-1">
        <RouterLink to="/" class="flex items-center gap-2 text-xl font-black tracking-tight text-primary">
          <span class="text-2xl" aria-hidden="true">✿</span>
          <span>тепла кухня</span>
        </RouterLink>
      </div>
      <nav class="flex items-center gap-2 sm:gap-4" aria-label="Головна навігація">
        <RouterLink to="/" class="btn btn-ghost btn-sm">Рецепти</RouterLink>
        <RouterLink v-if="authStore.isAuthenticated" to="/kitchen" class="btn btn-ghost btn-sm">
          Моя кухня
        </RouterLink>
        <RouterLink v-if="!authStore.isAuthenticated" to="/login" class="btn btn-primary btn-sm">
          Увійти
        </RouterLink>
        <div v-else class="flex items-center gap-2">
          <span class="hidden text-sm text-base-content/70 sm:inline">
            Вітаємо, {{ authStore.userName }}
          </span>
          <button class="btn btn-outline btn-sm" type="button" @click="authStore.signOut">
            Вийти
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>
