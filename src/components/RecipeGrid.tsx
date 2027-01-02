import type { Recipe } from '../types/recipe'
import RecipeItem from './RecipeItem'

interface RecipeGridProps {
  recipes: Recipe[]
}

function RecipeGrid({ recipes }: RecipeGridProps) {
  return (
    <ul className="row row-cols-2 row-cols-md-4 recipe-grid list-unstyled">
      {recipes.map((recipe) => (
        <li key={recipe.id} className="col">
          <RecipeItem recipe={recipe} />
        </li>
      ))}
    </ul>
  )
}

export default RecipeGrid
