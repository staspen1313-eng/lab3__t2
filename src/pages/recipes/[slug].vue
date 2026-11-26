<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRecipeStore } from '@/stores/recipe.store'

const route = useRoute('/recipes/[slug]')
const router = useRouter()
const recipeStore = useRecipeStore()

const recipe = computed(() =>
  recipeStore.recipes.find((item) => item.slug === route.params.slug),
)

const servings = computed({
  get(): number {
    const value = route.query.servings
    const parsed = typeof value === 'string' ? Number(value) : NaN

    if (Number.isSafeInteger(parsed) && parsed > 0) {
      return parsed
    }

    return recipe.value?.servings ?? 1
  },
  set(value: number) {
    if (!Number.isSafeInteger(value) || value < 1) {
      return
    }

    void router.replace({
      query: {
        ...route.query,
        servings: String(value),
      },
    })
  },
})

function ingredientAmount(amount: number | null): string {
  if (amount === null) {
    return 'по вкусу'
  }

  const scaledAmount = (amount * servings.value) / (recipe.value?.servings ?? servings.value)

  return Number.isInteger(scaledAmount)
    ? String(scaledAmount)
    : scaledAmount.toFixed(1).replace(/\.0$/, '')
}

watch(
  () => [recipeStore.isLoaded, recipe.value] as const,
  ([isLoaded, currentRecipe]) => {
    if (isLoaded && !currentRecipe) {
      void router.replace('/404')
    }
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="recipeStore.isLoading" class="flex justify-center py-20" role="status">
    <span class="loading loading-spinner loading-lg text-primary" aria-label="Загрузка рецепта" />
  </div>
  <div v-else-if="recipeStore.errorMessage" class="alert alert-error" role="alert">
    <span>{{ recipeStore.errorMessage }}</span>
  </div>
  <article v-else-if="recipe" class="mx-auto max-w-5xl">
    <RouterLink to="/" class="btn btn-ghost btn-sm mb-5">← Все рецепты</RouterLink>
    <div class="overflow-hidden rounded-[2rem] bg-base-100 shadow-sm">
      <img :src="recipe.image" :alt="recipe.title" class="max-h-[28rem] w-full object-cover" />
      <div class="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_0.7fr]">
        <div>
          <div class="mb-4 flex flex-wrap gap-2">
            <span class="badge badge-primary badge-outline">{{ recipe.category }}</span>
            <span class="badge badge-outline">{{ recipe.difficulty }}</span>
            <span class="badge badge-outline">◷ {{ recipe.cookingTime }} минут</span>
          </div>
          <h1 class="text-4xl font-black leading-tight sm:text-5xl">{{ recipe.title }}</h1>
          <p class="mt-4 leading-7 text-base-content/70">{{ recipe.description }}</p>
          <h2 class="mt-9 text-2xl font-bold">Как приготовить</h2>
          <ol class="mt-4 space-y-4">
            <li
              v-for="(step, index) in recipe.steps"
              :key="`${recipe.id}-step-${index}`"
              class="flex gap-4 leading-7"
            >
              <span class="badge badge-primary badge-lg shrink-0">{{ index + 1 }}</span>
              <span>{{ step }}</span>
            </li>
          </ol>
        </div>

        <aside class="h-fit rounded-2xl bg-base-200/70 p-5 sm:p-6">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-xl font-bold">Ингредиенты</h2>
            <label class="flex items-center gap-2 text-sm">
              <span>Порции</span>
              <input
                v-model.number="servings"
                class="input input-bordered input-sm w-20"
                type="number"
                min="1"
                step="1"
                aria-label="Количество порций"
              />
            </label>
          </div>
          <p class="mt-1 text-sm text-base-content/55">Количество пересчитывается автоматически</p>
          <ul class="mt-5 divide-y divide-base-300">
            <li
              v-for="(ingredient, index) in recipe.ingredients"
              :key="`${recipe.id}-ingredient-${index}`"
              class="flex items-center justify-between gap-4 py-3"
            >
              <span>{{ ingredient.name }}</span>
              <span class="shrink-0 font-semibold">
                {{ ingredientAmount(ingredient.amount) }} {{ ingredient.unit }}
              </span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </article>
</template>
