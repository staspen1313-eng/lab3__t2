import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const userNameKey = 'recipe-platform:user-name'

export const useAuthStore = defineStore('auth', () => {
  const userName = ref<string | null>(localStorage.getItem(userNameKey))
  const isAuthenticated = computed(() => Boolean(userName.value))

  function signIn(name: string): void {
    const normalizedName = name.trim()

    if (!normalizedName) {
      throw new Error('Введите имя, чтобы продолжить.')
    }

    localStorage.setItem(userNameKey, normalizedName)
    userName.value = normalizedName
  }

  function signOut(): void {
    localStorage.removeItem(userNameKey)
    userName.value = null
  }

  return {
    userName,
    isAuthenticated,
    signIn,
    signOut,
  }
})
