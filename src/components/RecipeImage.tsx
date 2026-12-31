import breakfast from '../assets/breakfast.svg'
import dessert from '../assets/dessert.svg'
import dinner from '../assets/dinner.svg'
import lunch from '../assets/lunch.svg'
import snack from '../assets/snack.svg'
import type { Category, Recipe } from '../types/recipe'

const CATEGORY_IMAGES: Record<Category, { src: string; alt: string }> = {
  Breakfast: { src: breakfast, alt: 'Breakfast category: drawing of a stack of pancakes' },
  Lunch: { src: lunch, alt: 'Lunch category: drawing of a steaming bowl of soup' },
  Dinner: { src: dinner, alt: 'Dinner category: drawing of a full dinner plate with a fork and knife' },
  Dessert: { src: dessert, alt: 'Dessert category: drawing of a layered cake with a cherry' },
  Snack: { src: snack, alt: 'Snack category: drawing of a cookie and an apple' },
}

interface RecipeImageProps {
  recipe: Recipe
}

function RecipeImage({ recipe }: RecipeImageProps) {
  let { src, alt } = CATEGORY_IMAGES[recipe.category]

  if (recipe.image) {
    src = `${import.meta.env.BASE_URL}${recipe.image}`
    alt = `Drawing of ${recipe.title}`
  }

  return (
    <img src={src} alt={alt} width={400} height={225} loading="lazy" className="recipe-image" />
  )
}

export default RecipeImage
