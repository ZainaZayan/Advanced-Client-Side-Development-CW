import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import RecipeActions from '../components/RecipeActions'
import RecipeFacts from '../components/RecipeFacts'
import RecipePhoto from '../components/RecipePhoto'
import RecipeStatus from '../components/RecipeStatus'
import { useRecipe } from '../hooks/useRecipe'

function RecipeDetail() {
  const { id } = useParams()
  const { recipe, loading, notFound, error, retry } = useRecipe(id)

  if (!recipe) {
    return <RecipeStatus loading={loading} notFound={notFound} error={error} onRetry={retry} />
  }

  return (
    <article>
      <p>
        <Link to="/recipes">Back to all recipes</Link>
      </p>
      <div className="row g-4 mb-4">
        <div className="col-md-5">
          <div className="index-card">
            <RecipePhoto recipe={recipe} />
          </div>
        </div>
        <div className="col-md-7">
          <PageHeader title={recipe.title} description={recipe.description} />
          <RecipeFacts recipe={recipe} detailed />
          <div className="mt-4">
            <RecipeActions recipe={recipe} />
          </div>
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
