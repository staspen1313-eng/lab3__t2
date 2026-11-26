<script setup lang="ts">
defineProps<{
  category: string
  difficulty: string
  categories: string[]
}>()

const emit = defineEmits<{
  'update:category': [value: string]
  'update:difficulty': [value: string]
}>()
</script>

<template>
  <div class="flex flex-col gap-3 rounded-2xl border border-base-300/70 bg-base-100 p-4 sm:flex-row">
    <label class="form-control w-full sm:max-w-xs">
      <span class="label-text mb-1 text-xs font-semibold uppercase tracking-wide text-base-content/55">
        Категория
      </span>
      <select
        :value="category"
        class="select select-bordered w-full"
        @change="emit('update:category', ($event.target as HTMLSelectElement).value)"
      >
        <option value="">Все категории</option>
        <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
      </select>
    </label>
    <label class="form-control w-full sm:max-w-xs">
      <span class="label-text mb-1 text-xs font-semibold uppercase tracking-wide text-base-content/55">
        Сложность
      </span>
      <select
        :value="difficulty"
        class="select select-bordered w-full"
        @change="emit('update:difficulty', ($event.target as HTMLSelectElement).value)"
      >
        <option value="">Любая сложность</option>
        <option value="Легко">Легко</option>
        <option value="Средне">Средне</option>
        <option value="Сложно">Сложно</option>
      </select>
    </label>
  </div>
</template>
