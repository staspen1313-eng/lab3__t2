<script setup lang="ts">
import { onMounted } from 'vue'
import RecipeCard from '@/components/RecipeCard.vue'
import { useRecipeStore } from '@/stores/recipe.store'

const recipeStore = useRecipeStore()

onMounted(() => {
  void recipeStore.loadRecipes()
})
</script>

<template>
  <section>
    <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 class="text-2xl font-bold">Мои рецепты</h2>
        <p class="mt-1 text-sm text-base-content/60">Ваши блюда сохраняются в этом браузере.</p>
      </div>
      <RouterLink to="/kitchen/add-recipe" class="btn btn-primary btn-sm">＋ Новый рецепт</RouterLink>
    </div>

    <div v-if="recipeStore.isLoading" class="flex justify-center py-14" role="status">
      <span class="loading loading-spinner loading-lg text-primary" aria-label="Загрузка рецептов" />
    </div>
    <div v-else-if="recipeStore.errorMessage" class="alert alert-error" role="alert">
      {{ recipeStore.errorMessage }}
    </div>
    <div v-else-if="recipeStore.userRecipes.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <RecipeCard v-for="recipe in recipeStore.userRecipes" :key="recipe.id" :recipe="recipe" />
    </div>
    <div v-else class="rounded-2xl border border-dashed border-base-300 bg-base-100 p-10 text-center">
      <p class="text-lg font-semibold">Пока нет своих рецептов</p>
      <p class="mt-2 text-sm text-base-content/60">Добавьте первый, чтобы он появился в вашей коллекции.</p>
      <RouterLink to="/kitchen/add-recipe" class="btn btn-primary mt-5">Добавить рецепт</RouterLink>
    </div>
  </section>
</template>
