import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import RecipeFacts from './RecipeFacts'
import RecipePhoto from './RecipePhoto'

interface RecipeCardProps {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="index-card recipe-card">
      <RecipePhoto recipe={recipe} />
      <div className="card-text-area p-3">
        <h3 className="card-heading h5">
          {/* stretched-link makes the whole card clickable */}
          <Link className="stretched-link" to={`/recipes/${recipe.id}`}>
            {recipe.title}
          </Link>
        </h3>
        <p>{recipe.description}</p>
        <RecipeFacts recipe={recipe} />
      </div>
    </article>
  )
}

export default RecipeCard
