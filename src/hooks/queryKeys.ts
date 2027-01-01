// the names tanstack query saves the data under, all in one place
export const queryKeys = {
  recipes: ['recipes'] as const,
  recipe: (id: number) => ['recipes', id] as const,
}
