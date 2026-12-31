import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import CategoryImage from './CategoryImage'
import CategoryTab from './CategoryTab'
import RecipeFacts from './RecipeFacts'

interface RecipeCardProps {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <CategoryTab category={recipe.category} />
      <div className="index-card">
        <CategoryImage category={recipe.category} />
        <div className="card-text-area p-3">
          <h3 className="card-heading h5">
            <Link className="stretched-link" to={`/recipes/${recipe.id}`}>
              {recipe.title}
            </Link>
          </h3>
          <p>{recipe.description}</p>
          <RecipeFacts recipe={recipe} />
        </div>
      </div>
    </article>
  )
}

export default RecipeCard
