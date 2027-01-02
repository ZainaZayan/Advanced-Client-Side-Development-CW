import { Link } from 'react-router-dom'
import CategoryLinks from '../components/CategoryLinks'
import RecipeImage from '../components/RecipeImage'
import RecipeResults from '../components/RecipeResults'
import { useAuth } from '../hooks/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { useRecipes } from '../hooks/useRecipes'
import { APP_NAME } from '../utils/appName'
import { totalMinutes } from '../utils/totalMinutes'

const QUICK_RECIPE_COUNT = 4
const MAIN_RECIPE_ID = 5 // nasi goreng, the big photo at the top

function Home() {
  usePageTitle(APP_NAME)
  const { recipes, loading, error, retry } = useRecipes()
  const { session } = useAuth()
  const greeting = session ? `Hi ${session.name}! ` : ''
  const mainRecipe = recipes.find((recipe) => recipe.id === MAIN_RECIPE_ID)
  // sort a copy by time, then take the quickest 4
  const quickRecipes = [...recipes]
    .sort((a, b) => totalMinutes(a) - totalMinutes(b))
    .slice(0, QUICK_RECIPE_COUNT)

  return (
    <>
      <div className="home-top row align-items-center g-4">
        <div className="col-md-7">
          <h1 className="home-title">Find something to cook</h1>
          <p className="lead">
            {greeting}Simple recipes for breakfast, lunch, dinner, dessert and snacks.
          </p>
          <Link className="btn btn-primary" to="/recipes">
            See all recipes
          </Link>
        </div>
        <div className="col-md-5">
          {mainRecipe && (
            <Link to={`/recipes/${mainRecipe.id}`}>
              <RecipeImage recipe={mainRecipe} />
            </Link>
          )}
        </div>
      </div>

      <section className="home-section" aria-labelledby="categories-heading">
        <h2 id="categories-heading">Categories</h2>
        <CategoryLinks />
      </section>

      <section className="home-section" aria-labelledby="quick-heading">
        <h2 id="quick-heading">Quick recipes</h2>
        <RecipeResults recipes={quickRecipes} loading={loading} error={error} onRetry={retry} />
      </section>
    </>
  )
}

export default Home
