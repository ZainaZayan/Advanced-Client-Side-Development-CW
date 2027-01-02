import { Link } from 'react-router-dom'
import CategoryLinks from '../components/CategoryLinks'
import RecipeResults from '../components/RecipeResults'
import TopDishes from '../components/TopDishes'
import { useAuth } from '../hooks/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { useRecipes } from '../hooks/useRecipes'
import { APP_NAME } from '../utils/appName'
import { totalMinutes } from '../utils/totalMinutes'

const QUICK_RECIPE_COUNT = 4

function Home() {
  usePageTitle(APP_NAME)
  const { recipes, loading, error, retry } = useRecipes()
  const { session } = useAuth()
  const greeting = session ? `Hi ${session.name}! ` : ''
  // sort a copy by time, then take the quickest 4
  const quickRecipes = [...recipes]
    .sort((a, b) => totalMinutes(a) - totalMinutes(b))
    .slice(0, QUICK_RECIPE_COUNT)

  return (
    <>
      <div className="home-top">
        <h1 className="home-title">What are you cooking today?</h1>
        <p className="lead">
          {greeting}Easy to follow recipes for breakfast, lunch, dinner, dessert and snacks.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <Link className="btn btn-primary" to="/recipes">
            See all recipes
          </Link>
          <Link className="btn btn-outline-dark" to="/recipes/new">
            Add a recipe
          </Link>
        </div>
        <TopDishes recipes={recipes} />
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
