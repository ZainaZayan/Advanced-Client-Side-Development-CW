import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import RecipeResults from '../components/RecipeResults'
import { useRecipes } from '../hooks/useRecipes'
import { useFavouritesStore } from '../store/favouritesStore'

function Favourites() {
  const { recipes, loading, error, retry } = useRecipes()
  const favouriteIds = useFavouritesStore((state) => state.favouriteIds)
  // the store only has ids, so find the recipes that match them
  const favourites = recipes.filter((recipe) => favouriteIds.includes(recipe.id))

  return (
    <>
      <PageHeader title="Favourites" description="The recipes you saved for later.">
        <Link to="/recipes">Find more recipes</Link>
      </PageHeader>
      <section aria-labelledby="saved-heading">
        <h2 id="saved-heading" className="h4 mb-3">
          Saved recipes
        </h2>
        <RecipeResults
          recipes={favourites}
          loading={loading}
          error={error}
          onRetry={retry}
          emptyMessage="You haven't saved any recipes yet. Press the heart on a recipe to keep it here."
        />
      </section>
    </>
  )
}

export default Favourites
