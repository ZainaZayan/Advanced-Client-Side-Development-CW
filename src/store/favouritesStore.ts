import { create } from 'zustand'

interface FavouritesState {
  favouriteIds: number[]
  toggleFavourite: (id: number) => void
  removeFavourite: (id: number) => void
  clearFavourites: () => void
}

// only the ids are kept here, the recipes themselves stay in tanstack query
export const useFavouritesStore = create<FavouritesState>((set) => ({
  favouriteIds: [],

  // takes the id out if its already saved, adds it if its not
  toggleFavourite: (id) =>
    set((state) => ({
      favouriteIds: state.favouriteIds.includes(id)
        ? state.favouriteIds.filter((favouriteId) => favouriteId !== id)
        : [...state.favouriteIds, id],
    })),

  // used when a recipe is deleted
  removeFavourite: (id) =>
    set((state) => ({
      favouriteIds: state.favouriteIds.filter((favouriteId) => favouriteId !== id),
    })),

  clearFavourites: () => set({ favouriteIds: [] }),
}))
