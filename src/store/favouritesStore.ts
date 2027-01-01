import { create } from 'zustand'

interface FavouritesState {
  favouriteIds: number[]
  toggleFavourite: (id: number) => void
  clearFavourites: () => void
}

// Only the ids are kept here. The recipes themselves stay in TanStack Query.
export const useFavouritesStore = create<FavouritesState>((set) => ({
  favouriteIds: [],

  toggleFavourite: (id) =>
    set((state) => ({
      favouriteIds: state.favouriteIds.includes(id)
        ? state.favouriteIds.filter((favouriteId) => favouriteId !== id)
        : [...state.favouriteIds, id],
    })),

  clearFavourites: () => set({ favouriteIds: [] }),
}))
