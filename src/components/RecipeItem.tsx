import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import { formatMinutes } from '../utils/formatMinutes'
import { totalMinutes } from '../utils/totalMinutes'
import RecipePhoto from './RecipePhoto'

interface RecipeItemProps {
  recipe: Recipe
}

// one recipe in the grid: its photo, with the name, category and time under it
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
        {recipe.category}, {formatMinutes(totalMinutes(recipe))}
      </p>
    </article>
  )
}

export default RecipeItem
