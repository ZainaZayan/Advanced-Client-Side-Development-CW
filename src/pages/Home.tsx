import { Link } from 'react-router-dom'
import recipeBox from '../assets/recipe-box.svg'
import PageHeader from '../components/PageHeader'
import RecipeResults from '../components/RecipeResults'
import { useAuth } from '../hooks/useAuth'
import { useRecipes } from '../hooks/useRecipes'
import { totalMinutes } from '../utils/totalMinutes'

const QUICK_RECIPE_COUNT = 3

function Home() {
  const { recipes, loading, error, retry } = useRecipes()
  const { session } = useAuth()
  const greeting = session ? `Hi ${session.name}! ` : ''
  const quickRecipes = [...recipes]
    .sort((a, b) => totalMinutes(a) - totalMinutes(b))
    .slice(0, QUICK_RECIPE_COUNT)

  return (
    <>
      <div className="row align-items-center mb-4">
        <div className="col-md-7">
          <PageHeader
            title="Recipe Collection"
            description={`${greeting}What are we cooking today? Pick a card from the recipe box.`}
          >
            <Link className="btn btn-primary" to="/recipes">
              See all the recipes
            </Link>
          </PageHeader>
        </div>
        <div className="col-md-5 text-center">
          <img
            src={recipeBox}
            alt="Drawing of a yellow recipe box full of cards"
            width={360}
            height={260}
            className="recipe-box"
          />
        </div>
      </div>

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
