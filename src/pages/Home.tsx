import { Link } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import LoadingMessage from '../components/LoadingMessage'
import PageHeader from '../components/PageHeader'
import RecipeGrid from '../components/RecipeGrid'
import { useRecipes } from '../hooks/useRecipes'
import { totalMinutes } from '../utils/totalMinutes'

const QUICK_RECIPE_COUNT = 3

function Home() {
  const { recipes, loading, error, retry } = useRecipes()
  const quickRecipes = [...recipes]
    .sort((a, b) => totalMinutes(a) - totalMinutes(b))
    .slice(0, QUICK_RECIPE_COUNT)

  return (
    <>
      <PageHeader
        title="Recipe Collection"
        description="Find something to cook, from quick snacks to weekend projects."
      >
        <Link className="btn btn-primary" to="/recipes">
          Browse all recipes
        </Link>
      </PageHeader>

      {loading && <LoadingMessage text="Loading recipes…" />}
      {!loading && error && <ErrorMessage message={error} onRetry={retry} />}
      {quickRecipes.length > 0 && (
        <section aria-labelledby="quick-heading">
          <h2 id="quick-heading" className="mb-3">
            Quickest to make
          </h2>
          <RecipeGrid recipes={quickRecipes} headingLevel="h3" />
        </section>
      )}
    </>
  )
}

export default Home
