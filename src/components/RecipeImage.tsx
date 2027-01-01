import type { Recipe } from '../types/recipe'
import { CATEGORY_IMAGES } from '../utils/categoryImages'

interface RecipeImageProps {
  recipe: Recipe
}

function RecipeImage({ recipe }: RecipeImageProps) {
  // start with the category picture, then use the recipes own photo if it has one
  let { src, alt } = CATEGORY_IMAGES[recipe.category]

  if (recipe.image) {
    src = `${import.meta.env.BASE_URL}${recipe.image}`
    alt = `Picture of ${recipe.title}`
  }

  return (
    <img src={src} alt={alt} width={400} height={300} loading="lazy" className="recipe-image" />
  )
}

export default RecipeImage
