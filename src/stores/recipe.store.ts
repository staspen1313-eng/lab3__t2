import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { recipeService } from '@/services/recipe.service'
import type { NewRecipe, Recipe } from '@/types/recipe'

export const useRecipeStore = defineStore('recipes', () => {
  const recipes = ref<Recipe[]>([])
  const isLoading = ref(false)
  const isLoaded = ref(false)
  const errorMessage = ref('')
  const userRecipes = computed(() => recipes.value.filter((recipe) => recipe.createdByUser))

  async function loadRecipes(): Promise<void> {
    if (isLoaded.value || isLoading.value) return

    isLoading.value = true
    errorMessage.value = ''

    try {
      const publicRecipes = await recipeService.getRecipes()
      recipes.value = [...publicRecipes, ...recipeService.getUserRecipes()]
      isLoaded.value = true
    } catch (error) {
      errorMessage.value =
        error instanceof Error ? error.message : 'Не вдалося завантажити рецепти.'
    } finally {
      isLoading.value = false
    }
  }

  function addUserRecipe(newRecipe: NewRecipe): Recipe {
    if (recipes.value.some((recipe) => recipe.slug === newRecipe.slug)) {
      throw new Error('Рецепт із таким URL-ідентифікатором уже існує.')
    }

    const recipe = recipeService.createUserRecipe(newRecipe)
    recipeService.saveUserRecipe(recipe)
    recipes.value = [...recipes.value, recipe]

    return recipe
  }

  return {
    recipes,
    isLoading,
    isLoaded,
    errorMessage,
    userRecipes,
    loadRecipes,
    addUserRecipe,
  }
})
