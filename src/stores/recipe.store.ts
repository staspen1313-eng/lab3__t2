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

  let loadPromise: Promise<void> | null = null

  async function loadRecipes(): Promise<void> {
    if (isLoaded.value) {
      return
    }

    if (loadPromise) {
      return loadPromise
    }

    isLoading.value = true
    errorMessage.value = ''
    loadPromise = (async () => {
      try {
        const [publicRecipes, savedRecipes] = await Promise.all([
          recipeService.getRecipes(),
          Promise.resolve(recipeService.getUserRecipes()),
        ])
        recipes.value = [...publicRecipes, ...savedRecipes]
        isLoaded.value = true
      } catch (error) {
        errorMessage.value =
          error instanceof Error ? error.message : 'Не удалось загрузить рецепты.'
      } finally {
        isLoading.value = false
        loadPromise = null
      }
    })()

    return loadPromise
  }

  function addUserRecipe(newRecipe: NewRecipe): Recipe {
    if (recipes.value.some((recipe) => recipe.slug === newRecipe.slug)) {
      throw new Error('Рецепт с таким slug уже существует.')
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
