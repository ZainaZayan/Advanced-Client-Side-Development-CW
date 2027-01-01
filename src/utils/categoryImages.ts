import breakfast from '../assets/breakfast.svg'
import dessert from '../assets/dessert.svg'
import dinner from '../assets/dinner.svg'
import lunch from '../assets/lunch.svg'
import snack from '../assets/snack.svg'
import type { Category } from '../types/recipe'

/** A drawing for each category, also used for recipes without a photo. */
export const CATEGORY_IMAGES: Record<Category, { src: string; alt: string }> = {
  Breakfast: { src: breakfast, alt: 'Breakfast category: drawing of a stack of pancakes' },
  Lunch: { src: lunch, alt: 'Lunch category: drawing of a steaming bowl of soup' },
  Dinner: { src: dinner, alt: 'Dinner category: drawing of a full dinner plate with a fork and knife' },
  Dessert: { src: dessert, alt: 'Dessert category: drawing of a layered cake with a cherry' },
  Snack: { src: snack, alt: 'Snack category: drawing of a cookie and an apple' },
}
