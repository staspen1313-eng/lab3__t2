<script setup lang="ts">
import RecipeCard from '@/components/RecipeCard.vue'
import { useRecipeStore } from '@/stores/recipe.store'

const recipeStore = useRecipeStore()
</script>

<template>
  <section>
    <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 class="text-2xl font-bold">Мої рецепти</h2>
        <p class="mt-1 text-sm text-base-content/60">Ваші страви зберігаються у цьому браузері.</p>
      </div>
      <RouterLink to="/kitchen/add-recipe" class="btn btn-primary btn-sm">＋ Новий рецепт</RouterLink>
    </div>

    <div v-if="recipeStore.isLoading" class="flex justify-center py-14" role="status">
      <span class="loading loading-spinner loading-lg text-primary" aria-label="Завантаження рецептів" />
    </div>
    <div v-else-if="recipeStore.errorMessage" class="alert alert-error" role="alert">
      {{ recipeStore.errorMessage }}
    </div>
    <div v-else-if="recipeStore.userRecipes.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <RecipeCard v-for="recipe in recipeStore.userRecipes" :key="recipe.id" :recipe="recipe" />
    </div>
    <div v-else class="rounded-2xl border border-dashed border-base-300 bg-base-100 p-10 text-center">
      <p class="text-lg font-semibold">У вас ще немає власних рецептів</p>
      <p class="mt-2 text-sm text-base-content/60">Додайте перший рецепт до своєї колекції.</p>
      <RouterLink to="/kitchen/add-recipe" class="btn btn-primary mt-5">Додати рецепт</RouterLink>
    </div>
  </section>
</template>
