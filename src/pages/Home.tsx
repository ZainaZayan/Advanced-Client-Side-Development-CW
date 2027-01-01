import { Link } from 'react-router-dom'
import CardFan from '../components/CardFan'
import CategoryLinks from '../components/CategoryLinks'
import RecipeResults from '../components/RecipeResults'
import { useAuth } from '../hooks/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { useRecipes } from '../hooks/useRecipes'
import { APP_NAME } from '../utils/appName'
import { totalMinutes } from '../utils/totalMinutes'

const QUICK_RECIPE_COUNT = 3
// the 3 cards at the top: pancakes, nasi goreng and tres leches
const FAN_RECIPE_IDS = [1, 5, 9]

function Home() {
  usePageTitle(APP_NAME)
  const { recipes, loading, error, retry } = useRecipes()
  const { session } = useAuth()
  const greeting = session ? `Hi ${session.name}! ` : ''
  const fanRecipes = recipes.filter((recipe) => FAN_RECIPE_IDS.includes(recipe.id))
  // sort a copy by time, then take the quickest 3
  const quickRecipes = [...recipes]
    .sort((a, b) => totalMinutes(a) - totalMinutes(b))
    .slice(0, QUICK_RECIPE_COUNT)

  return (
    <>
      <div className="row align-items-center g-4 mb-5">
        <div className="col-lg-5">
          <h1 className="home-title">Pick a card, any card.</h1>
          <p className="lead">
            {greeting}Every card in the box is something good to eat. What are we cooking today?
          </p>
          <Link className="btn btn-primary" to="/recipes">
            See all the recipes
          </Link>
        </div>
        <div className="col-lg-7">
          <CardFan recipes={fanRecipes} />
        </div>
      </div>

      <section className="mb-5" aria-labelledby="categories-heading">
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
