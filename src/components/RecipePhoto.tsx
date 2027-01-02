import type { Recipe } from '../types/recipe'
import CategoryTab from './CategoryTab'
import FavouriteButton from './FavouriteButton'
import RecipeImage from './RecipeImage'

interface RecipePhotoProps {
  recipe: Recipe
}

// the recipe picture, with the category tab and the heart button on top
function RecipePhoto({ recipe }: RecipePhotoProps) {
  return (
    <div className="recipe-photo">
      <RecipeImage recipe={recipe} />
      <CategoryTab category={recipe.category} />
      <FavouriteButton recipe={recipe} />
    </div>
  )
}

export default RecipePhoto
