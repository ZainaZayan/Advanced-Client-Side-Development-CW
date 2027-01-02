import { Link } from 'react-router-dom'
import ErrorMessage from './ErrorMessage'
import LoadingMessage from './LoadingMessage'
import PageHeader from './PageHeader'

interface RecipeStatusProps {
  loading: boolean
  notFound: boolean
  error: string
  onRetry: () => void
}

// what to show when theres no recipe: still loading, not found or something went wrong
function RecipeStatus({ loading, notFound, error, onRetry }: RecipeStatusProps) {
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

  return (
    <>
      <PageHeader title="Recipe unavailable" />
      <ErrorMessage message={error} onRetry={onRetry} />
    </>
  )
}

export default RecipeStatus
