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
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const recipe = value as Record<string, unknown>

  return (
    typeof recipe.id === 'string' &&
    typeof recipe.slug === 'string' &&
    typeof recipe.title === 'string' &&
    typeof recipe.category === 'string' &&
    (recipe.difficulty === 'Легко' ||
      recipe.difficulty === 'Средне' ||
      recipe.difficulty === 'Сложно') &&
    typeof recipe.cookingTime === 'number' &&
    typeof recipe.servings === 'number' &&
    typeof recipe.description === 'string' &&
    typeof recipe.image === 'string' &&
    Array.isArray(recipe.ingredients) &&
    recipe.ingredients.every((ingredient: unknown) => {
      if (typeof ingredient !== 'object' || ingredient === null) {
        return false
      }

      const item = ingredient as Record<string, unknown>

      return (
        typeof item.name === 'string' &&
        (item.amount === null ||
          (typeof item.amount === 'number' && Number.isFinite(item.amount))) &&
        typeof item.unit === 'string'
      )
    }) &&
    Array.isArray(recipe.steps) &&
    recipe.steps.every((step: unknown) => typeof step === 'string') &&
    typeof recipe.createdByUser === 'boolean'
  )
}

export const recipeService = {
  async getRecipes(): Promise<Recipe[]> {
    const { data } = await apiClient.get<unknown>('recipes.json')

    if (!Array.isArray(data) || !data.every(isRecipe)) {
      throw new Error('В библиотеке рецептов обнаружены данные неверного формата.')
    }

    return data
  },

  getUserRecipes(): Recipe[] {
    const storedRecipes = localStorage.getItem(userRecipesKey)

    if (!storedRecipes) {
      return []
    }

    try {
      const recipes: unknown = JSON.parse(storedRecipes)

      if (
        !Array.isArray(recipes) ||
        !recipes.every(isRecipe) ||
        !recipes.every((recipe: Recipe) => recipe.createdByUser)
      ) {
        throw new Error('Сохранённые рецепты имеют неверный формат.')
      }

      return recipes
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error('Не удалось прочитать сохранённые рецепты.')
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
