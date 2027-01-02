import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'
import RecipeImage from './RecipeImage'

interface HomePhotosProps {
  recipes: Recipe[]
}

// one big photo and two small ones at the top of the home page, each opens its recipe
function HomePhotos({ recipes }: HomePhotosProps) {
  return (
    <ul className="home-photos">
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <Link to={`/recipes/${recipe.id}`}>
            <RecipeImage recipe={recipe} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default HomePhotos
