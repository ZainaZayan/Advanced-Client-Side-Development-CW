import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import RecipeImage from './RecipeImage'

interface LaidTableProps {
  recipes: Recipe[]
}

// a checked tablecloth with a few plates on it, each one opens its recipe
function LaidTable({ recipes }: LaidTableProps) {
  return (
    <ul className="laid-table full-width">
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <Link to={`/recipes/${recipe.id}`}>
            <RecipeImage recipe={recipe} />
            <span>{recipe.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default LaidTable
