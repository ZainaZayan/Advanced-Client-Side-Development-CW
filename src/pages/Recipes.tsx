import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import RecipeResults from '../components/RecipeResults'
import { useRecipes } from '../hooks/useRecipes'
import { CATEGORIES } from '../types/recipe'

function Recipes() {
  const { recipes, loading, error, retry } = useRecipes()
  // the category comes from the address, like /recipes/category/Lunch
  const params = useParams()
  const category = CATEGORIES.find((name) => name === params.category)
  const shownRecipes = category
    ? recipes.filter((recipe) => recipe.category === category)
    : recipes

  return (
    <>
      <PageHeader title="Recipes" description="Pick one to cook, or add your own." />
      <section aria-labelledby="results-heading">
        <div className="results-top">
          <h2 id="results-heading" className="h3 mb-0">
            {category ? `${category} recipes` : 'All recipes'}
          </h2>
          <Link className="btn btn-primary" to="/recipes/new">
            Add a recipe
          </Link>
        </div>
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
