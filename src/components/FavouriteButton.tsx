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
        // the recipe goes away on this page, so move the keyboard focus to the page
        document.querySelector('main')?.focus()
      }
    } else {
      // not logged in, so go to login and come back here after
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
      {/* screen readers skip the heart and read the text under it */}
      <span aria-hidden="true">{isFavourite ? '♥' : '♡'}</span>
      <span className="visually-hidden">Save {recipe.title}</span>
    </button>
  )
}

export default FavouriteButton
