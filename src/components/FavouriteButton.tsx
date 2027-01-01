import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFavouritesStore } from '../store/favouritesStore'
import type { Recipe } from '../types/recipe'

interface FavouriteButtonProps {
  recipe: Recipe
}

function FavouriteButton({ recipe }: FavouriteButtonProps) {
  const { session } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isFavourite = useFavouritesStore((state) => state.favouriteIds.includes(recipe.id))
  const toggleFavourite = useFavouritesStore((state) => state.toggleFavourite)

  function handleClick() {
    if (session) {
      toggleFavourite(recipe.id)
      if (pathname === '/favourites') {
        // The card disappears from this page, so move keyboard focus to the page content.
        document.querySelector('main')?.focus()
      }
    } else {
      navigate('/login', { state: { from: pathname, message: 'Please log in to save recipes.' } })
    }
  }

  return (
    <button
      type="button"
      className="favourite-button"
      aria-pressed={isFavourite}
      onClick={handleClick}
    >
      <span aria-hidden="true">{isFavourite ? '♥' : '♡'}</span> Save
      <span className="visually-hidden"> {recipe.title}</span>
    </button>
  )
}

export default FavouriteButton
