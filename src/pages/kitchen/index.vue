<script setup lang="ts">
import { computed, onMounted } from 'vue'
import RecipeCard from '@/components/RecipeCard.vue'
import { useAuthStore } from '@/stores/auth.store'
import { useRecipeStore } from '@/stores/recipe.store'

const authStore = useAuthStore()
const recipeStore = useRecipeStore()
const recentRecipes = computed(() => recipeStore.userRecipes.slice(-3).reverse())

onMounted(() => {
  void recipeStore.loadRecipes()
})
</script>

<template>
  <div class="space-y-7">
    <div class="rounded-3xl bg-secondary p-6 text-secondary-content sm:p-8">
      <p class="text-sm font-semibold text-secondary-content/70">Рады видеть вас, {{ authStore.userName }}!</p>
      <h2 class="mt-2 text-3xl font-black">Что сегодня приготовим?</h2>
      <RouterLink to="/kitchen/add-recipe" class="btn mt-5 border-0 bg-base-100 text-secondary">
        <span aria-hidden="true">＋</span> Добавить рецепт
      </RouterLink>
    </div>
    <div v-if="recipeStore.errorMessage" class="alert alert-error" role="alert">
      {{ recipeStore.errorMessage }}
    </div>
    <section v-else-if="recentRecipes.length">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-2xl font-bold">Недавно добавленные</h2>
        <RouterLink to="/kitchen/my-recipes" class="link link-primary text-sm">Все мои рецепты</RouterLink>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <RecipeCard v-for="recipe in recentRecipes" :key="recipe.id" :recipe="recipe" />
      </div>
    </section>
    <div v-else class="rounded-2xl border border-dashed border-base-300 bg-base-100 p-8 text-center">
      <p class="text-lg font-semibold">Здесь появятся ваши рецепты</p>
      <p class="mt-2 text-sm text-base-content/60">Создайте первый — он будет доступен и в общей библиотеке.</p>
    </div>
  </div>
</template>
