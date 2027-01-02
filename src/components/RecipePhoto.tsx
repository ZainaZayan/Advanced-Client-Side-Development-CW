import type { Recipe } from '../types/recipe'
import FavouriteButton from './FavouriteButton'
import RecipeImage from './RecipeImage'

interface RecipePhotoProps {
  recipe: Recipe
}

// the recipe picture, with the heart button on its edge
function RecipePhoto({ recipe }: RecipePhotoProps) {
  return (
    <div className="recipe-photo">
      <RecipeImage recipe={recipe} />
      <FavouriteButton recipe={recipe} />
    </div>
  )
}

export default RecipePhoto
