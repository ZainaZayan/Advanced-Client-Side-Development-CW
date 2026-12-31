import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import CategoryImage from './CategoryImage'
import RecipeFacts from './RecipeFacts'

interface RecipeCardProps {
  recipe: Recipe
  /** The level that follows the heading above the card, so headings stay in order. */
  headingLevel: 'h2' | 'h3'
}

function RecipeCard({ recipe, headingLevel: Heading }: RecipeCardProps) {
  return (
    <article className="card recipe-card h-100">
      <CategoryImage category={recipe.category} className="card-img-top" />
      <div className="card-body d-flex flex-column">
        <Heading className="card-title h5">
          <Link className="stretched-link" to={`/recipes/${recipe.id}`}>
            {recipe.title}
          </Link>
        </Heading>
        <p className="card-text">{recipe.description}</p>
        <div className="mt-auto">
          <RecipeFacts recipe={recipe} />
        </div>
      </div>
    </article>
  )
}

export default RecipeCard
