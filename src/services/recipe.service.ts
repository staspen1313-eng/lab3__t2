import axios from 'axios'
import type { NewRecipe, Recipe } from '@/types/recipe'

const apiClient = axios.create({
  baseURL: import.meta.env.BASE_URL,
  timeout: 8000,
  headers: {
    Accept: 'application/json',
  },
})

const userRecipesKey = 'recipe-platform:user-recipes'

function isRecipe(value: unknown): value is Recipe {
  if (typeof value !== 'object' || value === null) return false

  const recipe = value as Partial<Recipe>

  return (
    typeof recipe.id === 'string' &&
    typeof recipe.slug === 'string' &&
    typeof recipe.title === 'string' &&
    Array.isArray(recipe.ingredients) &&
    Array.isArray(recipe.steps) &&
    recipe.createdByUser === true
  )
}

export const recipeService = {
  async getRecipes(): Promise<Recipe[]> {
    const { data } = await apiClient.get<Recipe[]>('recipes.json')

    return data
  },

  getUserRecipes(): Recipe[] {
    const storedRecipes = localStorage.getItem(userRecipesKey)

    if (!storedRecipes) {
      return []
    }

    try {
      const recipes: unknown = JSON.parse(storedRecipes)

      if (!Array.isArray(recipes) || !recipes.every(isRecipe)) {
        throw new Error('Збережені рецепти мають неправильний формат.')
      }

      return recipes
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error('Не вдалося прочитати збережені рецепти.')
      }

      throw error
    }
  },

  saveUserRecipe(recipe: Recipe): void {
    const recipes = [...this.getUserRecipes(), recipe]
    localStorage.setItem(userRecipesKey, JSON.stringify(recipes))
  },

  createUserRecipe(recipe: NewRecipe): Recipe {
    return {
      ...recipe,
      id: crypto.randomUUID(),
      createdByUser: true,
    }
  },
}
