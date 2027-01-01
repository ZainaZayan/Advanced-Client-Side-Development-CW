import breakfast from '../assets/breakfast.svg'
import breakfastPhoto from '../assets/breakfast-photo.webp'
import dessert from '../assets/dessert.svg'
import dessertPhoto from '../assets/dessert-photo.webp'
import dinner from '../assets/dinner.svg'
import dinnerPhoto from '../assets/dinner-photo.webp'
import lunch from '../assets/lunch.svg'
import lunchPhoto from '../assets/lunch-photo.webp'
import snack from '../assets/snack.svg'
import snackPhoto from '../assets/snack-photo.webp'
import type { Category } from '../types/recipe'

/** Each category has a photo for its button and a drawing for recipes without a photo. */
export const CATEGORY_IMAGES: Record<Category, { photo: string; src: string; alt: string }> = {
  Breakfast: {
    photo: breakfastPhoto,
    src: breakfast,
    alt: 'Breakfast category: drawing of a stack of pancakes',
  },
  Lunch: {
    photo: lunchPhoto,
    src: lunch,
    alt: 'Lunch category: drawing of a steaming bowl of soup',
  },
  Dinner: {
    photo: dinnerPhoto,
    src: dinner,
    alt: 'Dinner category: drawing of a full dinner plate with a fork and knife',
  },
  Dessert: {
    photo: dessertPhoto,
    src: dessert,
    alt: 'Dessert category: drawing of a layered cake with a cherry',
  },
  Snack: {
    photo: snackPhoto,
    src: snack,
    alt: 'Snack category: drawing of a cookie and an apple',
  },
}
