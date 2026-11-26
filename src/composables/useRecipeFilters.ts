import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue'
import type { Recipe } from '@/types/recipe'

export function useRecipeFilters(recipes: MaybeRefOrGetter<Recipe[]>) {
  const category = ref('')
  const difficulty = ref('')
  const categories = computed(() =>
    [...new Set(toValue(recipes).map((recipe) => recipe.category))].sort((a, b) =>
      a.localeCompare(b, 'uk'),
    ),
  )
  const filteredRecipes = computed(() =>
    toValue(recipes).filter(
      (recipe) =>
        (!category.value || recipe.category === category.value) &&
        (!difficulty.value || recipe.difficulty === difficulty.value),
    ),
  )

  return { category, difficulty, categories, filteredRecipes }
}
