<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRecipeStore } from '@/stores/recipe.store'
import type { NewRecipe, RecipeDifficulty, RecipeIngredient } from '@/types/recipe'

const router = useRouter()
const recipeStore = useRecipeStore()
const categories = ['Сніданок', 'Основна страва', 'Суп', 'Салат', 'Десерт', 'Закуска', 'Інше']
const title = ref('')
const slug = ref('')
const category = ref(categories[0])
const difficulty = ref<RecipeDifficulty>('Легко')
const cookingTime = ref(30)
const servings = ref(2)
const description = ref('')
const image = ref('')
const ingredients = reactive<RecipeIngredient[]>([{ name: '', amount: null, unit: '' }])
const stepsText = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

const generatedImage = computed(
  () =>
    image.value.trim() ||
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=85',
)

function addIngredient(): void {
  ingredients.push({ name: '', amount: null, unit: '' })
}

function removeIngredient(index: number): void {
  if (ingredients.length > 1) {
    ingredients.splice(index, 1)
  }
}

function createRecipe(): void {
  errorMessage.value = ''
  const recipeIngredients = ingredients
    .map((ingredient) => ({
      name: ingredient.name.trim(),
      amount:
        typeof ingredient.amount === 'number' && Number.isFinite(ingredient.amount)
          ? ingredient.amount
          : null,
      unit: ingredient.unit.trim(),
    }))
    .filter((ingredient) => ingredient.name)
  const steps = stepsText.value
    .split(/\r?\n/)
    .map((step) => step.trim())
    .filter(Boolean)

  if (!title.value.trim() || !slug.value.trim() || !description.value.trim()) {
    errorMessage.value = 'Заповніть назву, URL-ідентифікатор і короткий опис.'
    return
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.value.trim())) {
    errorMessage.value = 'URL-ідентифікатор може містити малі латинські літери, цифри та дефіси.'
    return
  }

  if (!recipeIngredients.length || !steps.length) {
    errorMessage.value = 'Додайте щонайменше один інгредієнт і один крок приготування.'
    return
  }

  if (cookingTime.value < 1 || servings.value < 1) {
    errorMessage.value = 'Час приготування та кількість порцій мають бути більшими за нуль.'
    return
  }

  const newRecipe: NewRecipe = {
    title: title.value.trim(),
    slug: slug.value.trim(),
    category: category.value,
    difficulty: difficulty.value,
    cookingTime: cookingTime.value,
    servings: servings.value,
    description: description.value.trim(),
    image: generatedImage.value,
    ingredients: recipeIngredients,
    steps,
  }

  isSubmitting.value = true

  try {
    const recipe = recipeStore.addUserRecipe(newRecipe)
    void router.push(`/recipes/${recipe.slug}`)
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'Не вдалося зберегти рецепт.'
  } finally {
    isSubmitting.value = false
  }
}

</script>

<template>
  <form class="rounded-3xl border border-base-300/70 bg-base-100 p-5 shadow-sm sm:p-8" @submit.prevent="createRecipe">
    <div class="mb-7">
      <h2 class="text-2xl font-bold">Новий рецепт</h2>
      <p class="mt-1 text-sm text-base-content/60">Розкажіть, як приготувати вашу улюблену страву.</p>
    </div>

    <div v-if="errorMessage" class="alert alert-error mb-6" role="alert">{{ errorMessage }}</div>

    <div class="grid gap-5 sm:grid-cols-2">
      <label class="form-control">
        <span class="label-text mb-2 font-semibold">Назва</span>
        <input v-model="title" class="input input-bordered" maxlength="100" required />
      </label>
      <label class="form-control">
        <span class="label-text mb-2 font-semibold">URL-ідентифікатор</span>
        <input
          v-model="slug"
          class="input input-bordered"
          maxlength="100"
          placeholder="mij-simeinyi-pirih"
          required
        />
        <span class="label-text-alt mt-1 text-base-content/50">Латиниця, цифри та дефіси</span>
      </label>
      <label class="form-control">
        <span class="label-text mb-2 font-semibold">Категорія</span>
        <select v-model="category" class="select select-bordered">
          <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>
      <label class="form-control">
        <span class="label-text mb-2 font-semibold">Складність</span>
        <select v-model="difficulty" class="select select-bordered">
          <option>Легко</option>
          <option>Середньо</option>
          <option>Складно</option>
        </select>
      </label>
      <label class="form-control">
        <span class="label-text mb-2 font-semibold">Час приготування, хвилин</span>
        <input v-model.number="cookingTime" class="input input-bordered" type="number" min="1" required />
      </label>
      <label class="form-control">
        <span class="label-text mb-2 font-semibold">Кількість порцій</span>
        <input v-model.number="servings" class="input input-bordered" type="number" min="1" required />
      </label>
      <label class="form-control sm:col-span-2">
        <span class="label-text mb-2 font-semibold">Короткий опис</span>
        <textarea v-model="description" class="textarea textarea-bordered min-h-24" maxlength="400" required />
      </label>
      <label class="form-control sm:col-span-2">
        <span class="label-text mb-2 font-semibold">Посилання на фото (необов'язково)</span>
        <input v-model="image" class="input input-bordered" type="url" placeholder="https://..." />
      </label>
    </div>

    <section class="mt-8">
      <div class="mb-3 flex items-center justify-between gap-3">
        <h3 class="text-xl font-bold">Інгредієнти</h3>
        <button class="btn btn-outline btn-sm" type="button" @click="addIngredient">＋ Додати</button>
      </div>
      <div
        v-for="(ingredient, index) in ingredients"
        :key="index"
        class="mb-3 grid gap-2 sm:grid-cols-[1fr_9rem_9rem_auto]"
      >
        <input
          v-model="ingredient.name"
          class="input input-bordered"
          aria-label="Назва інгредієнта"
          placeholder="Назва інгредієнта"
        />
        <input
          v-model.number="ingredient.amount"
          class="input input-bordered"
          aria-label="Кількість"
          type="number"
          min="0"
          step="any"
          placeholder="Кількість"
        />
        <input
          v-model="ingredient.unit"
          class="input input-bordered"
          aria-label="Одиниця виміру"
          placeholder="г, мл, шт."
        />
        <button
          class="btn btn-ghost btn-square text-error"
          type="button"
          aria-label="Видалити інгредієнт"
          :disabled="ingredients.length === 1"
          @click="removeIngredient(index)"
        >
          ×
        </button>
      </div>
    </section>

    <label class="form-control mt-8">
      <span class="label-text mb-2 text-xl font-bold">Кроки приготування</span>
      <textarea
        v-model="stepsText"
        class="textarea textarea-bordered min-h-40 leading-7"
        placeholder="Кожен крок — з нового рядка"
        required
      />
    </label>

    <div class="mt-8 flex flex-wrap justify-end gap-3">
      <RouterLink to="/kitchen" class="btn btn-ghost">Скасувати</RouterLink>
      <button class="btn btn-primary" type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Зберігаємо…' : 'Зберегти рецепт' }}
      </button>
    </div>
  </form>
</template>
