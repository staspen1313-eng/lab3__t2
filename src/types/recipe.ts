export type RecipeDifficulty = 'Легко' | 'Середньо' | 'Складно'

export interface RecipeIngredient {
  name: string
  amount: number | null
  unit: string
}

export interface Recipe {
  id: string
  slug: string
  title: string
  category: string
  difficulty: RecipeDifficulty
  cookingTime: number
  servings: number
  description: string
  image: string
  ingredients: RecipeIngredient[]
  steps: string[]
  createdByUser: boolean
}

export type NewRecipe = Omit<Recipe, 'id' | 'createdByUser'>
