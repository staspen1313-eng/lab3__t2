import { computed, type ComputedRef } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useServingsScale(baseServings: ComputedRef<number | undefined>) {
  const route = useRoute('/recipes/[slug]')
  const router = useRouter()
  const servings = computed({
    get(): number {
      const value = route.query.servings
      const parsed = typeof value === 'string' ? Number(value) : NaN

      return Number.isSafeInteger(parsed) && parsed > 0
        ? parsed
        : baseServings.value ?? 1
    },
    set(value: number) {
      if (Number.isSafeInteger(value) && value > 0) {
        void router.replace({
          query: { ...route.query, servings: String(value) },
        })
      }
    },
  })

  function scaleAmount(amount: number | null): string {
    if (amount === null) {
      return 'за смаком'
    }

    const scaled = (amount * servings.value) / (baseServings.value ?? servings.value)

    return Number.isInteger(scaled)
      ? String(scaled)
      : scaled.toFixed(1).replace(/\.0$/, '')
  }

  return { servings, scaleAmount }
}
