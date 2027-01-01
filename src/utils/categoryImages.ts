import breakfast from '../assets/breakfast.webp'
import dessert from '../assets/dessert.webp'
import dinner from '../assets/dinner.webp'
import lunch from '../assets/lunch.webp'
import snack from '../assets/snack.webp'
import type { Category } from '../types/recipe'

/** A picture for each category, also used for recipes without a photo. */
export const CATEGORY_IMAGES: Record<Category, { src: string; alt: string }> = {
  Breakfast: { src: breakfast, alt: 'Breakfast category: a bowl of yoghurt with fruit and oats' },
  Lunch: { src: lunch, alt: 'Lunch category: a rice bowl with chicken and vegetables' },
  Dinner: { src: dinner, alt: 'Dinner category: roast chicken with potatoes, carrots and green beans' },
  Dessert: { src: dessert, alt: 'Dessert category: a chocolate lava cake with ice cream' },
  Snack: { src: snack, alt: 'Snack category: chocolate chip cookies and a cup of coffee' },
}
