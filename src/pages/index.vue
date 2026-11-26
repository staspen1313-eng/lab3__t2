<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import RecipeCard from '@/components/RecipeCard.vue'
import RecipeFilters from '@/components/RecipeFilters.vue'
import { useRecipeStore } from '@/stores/recipe.store'

const recipeStore = useRecipeStore()
const selectedCategory = ref('')
const selectedDifficulty = ref('')

const categories = computed(() =>
  [...new Set(recipeStore.recipes.map((recipe) => recipe.category))].sort((a, b) =>
    a.localeCompare(b, 'ru'),
  ),
)

const filteredRecipes = computed(() =>
  recipeStore.recipes.filter((recipe) => {
    const matchesCategory = !selectedCategory.value || recipe.category === selectedCategory.value
    const matchesDifficulty =
      !selectedDifficulty.value || recipe.difficulty === selectedDifficulty.value

    return matchesCategory && matchesDifficulty
  }),
)

onMounted(() => {
  void recipeStore.loadRecipes()
})
</script>

<template>
  <section class="mb-10 grid items-center gap-8 overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-content sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-14 lg:py-14">
    <div class="relative z-10">
      <p class="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary-content/70">
        Простые радости за столом
      </p>
      <h1 class="max-w-2xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
        Найдите свой новый любимый рецепт
      </h1>
      <p class="mt-5 max-w-xl text-base leading-7 text-primary-content/80 sm:text-lg">
        Проверенные идеи для завтрака, ужина и тех самых уютных выходных.
      </p>
      <a href="#recipe-list" class="btn mt-7 border-0 bg-base-100 text-primary hover:bg-base-200">
        Смотреть рецепты <span aria-hidden="true">↓</span>
      </a>
    </div>
    <div class="hidden justify-center lg:flex">
      <div class="flex aspect-square w-full max-w-sm rotate-3 items-center justify-center rounded-full border border-primary-content/20 bg-primary-content/10 p-8">
        <div class="flex h-full w-full -rotate-3 items-center justify-center rounded-full border border-primary-content/20 bg-primary-content/10 text-8xl">
          🍋
        </div>
      </div>
    </div>
  </section>

  <section id="recipe-list" class="scroll-mt-6">
    <div class="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-primary">Из нашей кухни</p>
        <h2 class="mt-1 text-3xl font-black tracking-tight">Библиотека рецептов</h2>
      </div>
      <span class="text-sm text-base-content/60">{{ filteredRecipes.length }} рецептов</span>
    </div>

    <RecipeFilters
      v-model:category="selectedCategory"
      v-model:difficulty="selectedDifficulty"
      :categories="categories"
    />

    <div v-if="recipeStore.isLoading" class="flex justify-center py-16" role="status">
      <span class="loading loading-spinner loading-lg text-primary" aria-label="Загрузка рецептов" />
    </div>
    <div v-else-if="recipeStore.errorMessage" class="alert alert-error mt-6" role="alert">
      <span>{{ recipeStore.errorMessage }}</span>
    </div>
    <div v-else-if="filteredRecipes.length" class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <RecipeCard v-for="recipe in filteredRecipes" :key="recipe.id" :recipe="recipe" />
    </div>
    <div v-else class="alert mt-6 border-base-300 bg-base-100 py-8 text-base-content/70">
      По выбранным фильтрам рецептов пока нет. Попробуйте изменить категорию или сложность.
    </div>
  </section>
</template>
