import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import { formatMinutes } from '../utils/formatMinutes'
import { totalMinutes } from '../utils/totalMinutes'
import RecipePhoto from './RecipePhoto'

interface RecipeItemProps {
  recipe: Recipe
}

// one recipe in the grid: its photo, with the name, time and difficulty under it
function RecipeItem({ recipe }: RecipeItemProps) {
  return (
    <article className="recipe-item">
      <RecipePhoto recipe={recipe} />
      <h3>
        {/* stretched-link makes the photo clickable too */}
        <Link className="stretched-link" to={`/recipes/${recipe.id}`}>
          {recipe.title}
        </Link>
      </h3>
      <p>
        {formatMinutes(totalMinutes(recipe))}, {recipe.difficulty.toLowerCase()}
      </p>
    </article>
  )
}

export default RecipeItem
