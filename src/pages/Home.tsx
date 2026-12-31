import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import RecipeResults from '../components/RecipeResults'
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

      <section aria-labelledby="quick-heading">
        <h2 id="quick-heading" className="mb-3">
          Quickest to make
        </h2>
        <RecipeResults
          recipes={quickRecipes}
          loading={loading}
          error={error}
          onRetry={retry}
          headingLevel="h3"
        />
      </section>
    </>
  )
}

export default Home
