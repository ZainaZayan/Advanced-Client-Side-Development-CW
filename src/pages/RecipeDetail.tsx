import { Link, useParams } from 'react-router-dom'
import CategoryTab from '../components/CategoryTab'
import ErrorMessage from '../components/ErrorMessage'
import FavouriteButton from '../components/FavouriteButton'
import LoadingMessage from '../components/LoadingMessage'
import PageHeader from '../components/PageHeader'
import RecipeFacts from '../components/RecipeFacts'
import RecipeImage from '../components/RecipeImage'
import { useRecipe } from '../hooks/useRecipe'

function RecipeDetail() {
  const { id } = useParams()
  const { recipe, loading, notFound, error, retry } = useRecipe(id)

  if (loading) {
    return <LoadingMessage text="Loading recipe…" />
  }

  if (notFound) {
    return (
      <PageHeader
        title="Recipe not found"
        description="This recipe does not exist, or it has been deleted."
      >
        <Link className="btn btn-primary" to="/recipes">
          Back to all recipes
        </Link>
      </PageHeader>
    )
  }

  if (error || !recipe) {
    return (
      <>
        <PageHeader title="Recipe unavailable" />
        <ErrorMessage message={error} onRetry={retry} />
      </>
    )
  }

  return (
    <article>
      <p>
        <Link to="/recipes">Back to all recipes</Link>
      </p>
      <div className="row g-4 mb-4">
        <div className="col-md-5">
          <div className="card-top">
            <CategoryTab category={recipe.category} />
            <FavouriteButton recipe={recipe} />
          </div>
          <div className="index-card">
            <RecipeImage recipe={recipe} />
          </div>
        </div>
        <div className="col-md-7">
          <PageHeader title={recipe.title} description={recipe.description} />
          <RecipeFacts recipe={recipe} detailed />
        </div>
      </div>
      <div className="row g-4">
        <section className="col-md-5" aria-labelledby="ingredients-heading">
          <h2 id="ingredients-heading" className="card-heading">
            Ingredients
          </h2>
          <ul className="ingredient-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </section>
        <section className="col-md-7" aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="card-heading mb-3">
            Method
          </h2>
          <ol className="recipe-steps">
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}

export default RecipeDetail
