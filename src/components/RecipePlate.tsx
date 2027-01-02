import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import { formatMinutes } from '../utils/formatMinutes'
import { totalMinutes } from '../utils/totalMinutes'
import RecipePhoto from './RecipePhoto'

interface RecipePlateProps {
  recipe: Recipe
}

// one recipe in a list: its photo on a plate, with the name and a few facts under it
function RecipePlate({ recipe }: RecipePlateProps) {
  return (
    <article className="recipe-plate">
      <RecipePhoto recipe={recipe} />
      <h3>
        {/* stretched-link makes the whole plate clickable */}
        <Link className="stretched-link" to={`/recipes/${recipe.id}`}>
          {recipe.title}
        </Link>
      </h3>
      <p>
        {recipe.category}, {recipe.difficulty.toLowerCase()}
        <br />
        {formatMinutes(totalMinutes(recipe))}
      </p>
    </article>
  )
}

export default RecipePlate
