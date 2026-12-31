import type { Recipe } from '../types/recipe'
import RecipeCard from './RecipeCard'

interface RecipeGridProps {
  recipes: Recipe[]
  headingLevel: 'h2' | 'h3'
}

function RecipeGrid({ recipes, headingLevel }: RecipeGridProps) {
  return (
    <ul className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4 list-unstyled">
      {recipes.map((recipe) => (
        <li key={recipe.id} className="col">
          <RecipeCard recipe={recipe} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}

export default RecipeGrid
