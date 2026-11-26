<script setup lang="ts">
import type { Recipe } from '@/types/recipe'

defineProps<{
  recipe: Recipe
}>()
</script>

<template>
  <RouterLink
    :to="`/recipes/${recipe.slug}`"
    class="card group overflow-hidden border border-base-300/70 bg-base-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    <figure class="aspect-[4/3] overflow-hidden bg-base-200">
      <img
        :src="recipe.image"
        :alt="recipe.title"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        loading="lazy"
      />
    </figure>
    <div class="card-body gap-3 p-5">
      <div class="flex items-center justify-between gap-3">
        <span class="badge badge-outline border-primary/30 text-primary">{{ recipe.category }}</span>
        <span class="text-xs text-base-content/55">{{ recipe.difficulty }}</span>
      </div>
      <h2 class="card-title text-xl leading-snug">{{ recipe.title }}</h2>
      <p class="line-clamp-2 text-sm leading-6 text-base-content/65">{{ recipe.description }}</p>
      <div class="mt-1 flex items-center justify-between text-sm text-base-content/60">
        <span>◷ {{ recipe.cookingTime }} минут</span>
        <span>На {{ recipe.servings }} порции</span>
      </div>
    </div>
  </RouterLink>
</template>
