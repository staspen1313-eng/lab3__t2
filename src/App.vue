<script setup lang="ts">
import { onMounted } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import { useRecipeStore } from '@/stores/recipe.store'

const recipeStore = useRecipeStore()

onMounted(() => {
  void recipeStore.loadRecipes()
})
</script>

<template>
  <div class="min-h-screen">
    <AppHeader />
    <main class="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <RouterView />
    </main>
    <footer class="border-t border-base-300/70 bg-base-100/60">
      <div class="mx-auto max-w-7xl px-4 py-6 text-sm text-base-content/60 sm:px-6 lg:px-8">
        Тёплая кухня · рецепты, которыми хочется делиться
      </div>
    </footer>
  </div>
</template>
