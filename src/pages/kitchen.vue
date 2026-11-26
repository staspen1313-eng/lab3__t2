<route lang="json5">
{
  meta: {
    requiresAuth: true,
  },
}
</route>

<template>
  <section class="mx-auto max-w-6xl">
    <div class="mb-7">
      <p class="text-sm font-bold uppercase tracking-[0.18em] text-primary">Ваш простір</p>
      <h1 class="mt-2 text-4xl font-black">Моя кухня</h1>
    </div>
    <div class="tabs tabs-boxed mb-6 w-fit bg-base-200">
      <RouterLink to="/kitchen" class="tab" exact-active-class="tab-active">Огляд</RouterLink>
      <RouterLink to="/kitchen/add-recipe" class="tab" active-class="tab-active">
        Додати рецепт
      </RouterLink>
      <RouterLink to="/kitchen/my-recipes" class="tab" active-class="tab-active">
        Мої рецепти
      </RouterLink>
    </div>
    <RouterView />
  </section>
</template>
