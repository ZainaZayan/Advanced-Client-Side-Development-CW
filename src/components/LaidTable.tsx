import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import RecipeImage from './RecipeImage'

interface CardFanProps {
  recipes: Recipe[]
}

// a few recipe cards held out like playing cards, each one opens its recipe
function CardFan({ recipes }: CardFanProps) {
  return (
    <ul className="card-fan">
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <Link className="index-card" to={`/recipes/${recipe.id}`}>
            <RecipeImage recipe={recipe} />
            <span>{recipe.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default CardFan
