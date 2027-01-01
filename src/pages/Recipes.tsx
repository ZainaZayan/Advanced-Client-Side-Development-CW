import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import RecipeResults from '../components/RecipeResults'
import { useRecipes } from '../hooks/useRecipes'
import { CATEGORIES } from '../types/recipe'

function Recipes() {
  const { recipes, loading, error, retry } = useRecipes()
  // The category comes from the address, for example /recipes?category=Lunch.
  const [searchParams] = useSearchParams()
  const category = CATEGORIES.find((name) => name === searchParams.get('category'))
  const shownRecipes = category
    ? recipes.filter((recipe) => recipe.category === category)
    : recipes

  return (
    <>
      <PageHeader
        title="Recipes"
        description="Everything in the box, from quick snacks to weekend projects."
      />
      <section aria-labelledby="results-heading">
        <h2 id="results-heading" className="h4 mb-3">
          {category ? `${category} recipes` : 'All recipes'}
        </h2>
        {category && (
          <p>
            <Link to="/recipes">Show all recipes</Link>
          </p>
        )}
        <RecipeResults
          recipes={shownRecipes}
          loading={loading}
          error={error}
          onRetry={retry}
          emptyMessage={category && `There are no ${category.toLowerCase()} recipes yet.`}
        />
      </section>
    </>
  )
}

export default Recipes
