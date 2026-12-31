import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import CategoryImage from './CategoryImage'
import RecipeFacts from './RecipeFacts'

interface RecipeCardProps {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <span className={`card-tab tab-${recipe.category.toLowerCase()}`}>{recipe.category}</span>
      <div className="index-card">
        <CategoryImage category={recipe.category} />
        <div className="p-3">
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
