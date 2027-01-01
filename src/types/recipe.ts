// the only values allowed. the types below are made from these lists
export const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'] as const
export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const

export type Category = (typeof CATEGORIES)[number]
export type Difficulty = (typeof DIFFICULTIES)[number]

export interface Recipe {
  id: number
  title: string
  description: string
  category: Category
  difficulty: Difficulty
  prepMinutes: number
  cookMinutes: number
  servings: number
  ingredients: string[]
  steps: string[]
  // a file in public. recipes without one show the picture for their category
  image?: string
}
