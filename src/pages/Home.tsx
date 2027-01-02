import { Link } from 'react-router-dom'
import CategoryLinks from '../components/CategoryLinks'
import LaidTable from '../components/LaidTable'
import RecipeResults from '../components/RecipeResults'
import { useAuth } from '../hooks/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { useRecipes } from '../hooks/useRecipes'
import { APP_NAME } from '../utils/appName'
import { totalMinutes } from '../utils/totalMinutes'

const QUICK_RECIPE_COUNT = 4
// the 3 plates on the table: waffles, nasi goreng and tres leches
const TABLE_RECIPE_IDS = [2, 5, 9]

function Home() {
  usePageTitle(APP_NAME)
  const { recipes, loading, error, retry } = useRecipes()
  const { session } = useAuth()
  const greeting = session ? `Hi ${session.name}! ` : ''
  const tableRecipes = recipes.filter((recipe) => TABLE_RECIPE_IDS.includes(recipe.id))
  // sort a copy by time, then take the quickest 4
  const quickRecipes = [...recipes]
    .sort((a, b) => totalMinutes(a) - totalMinutes(b))
    .slice(0, QUICK_RECIPE_COUNT)

  return (
    <>
      <h1 className="home-title">Pull up a chair.</h1>
      <p className="lead">
        {greeting}Breakfast, dinner and everything in between is on the table. What are you hungry
        for?
      </p>
      <Link className="btn btn-primary" to="/recipes">
        See all the recipes
      </Link>
      <LaidTable recipes={tableRecipes} />

      <section className="categories full-width" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="mb-3">
          What are you in the mood for?
        </h2>
        <CategoryLinks />
      </section>

      <section aria-labelledby="quick-heading">
        <h2 id="quick-heading" className="mb-3">
          Short on time?
        </h2>
        <RecipeResults recipes={quickRecipes} loading={loading} error={error} onRetry={retry} />
      </section>
    </>
  )
}

export default Home
