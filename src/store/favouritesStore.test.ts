import { useFavouritesStore } from './favouritesStore'

const store = () => useFavouritesStore.getState()

afterEach(() => {
  store().clearFavourites()
})

describe('favouritesStore', () => {
  it('starts empty', () => {
    expect(store().favouriteIds).toEqual([])
  })

  it('adds a recipe, and takes it out the second time', () => {
    store().toggleFavourite(1)
    store().toggleFavourite(2)
    expect(store().favouriteIds).toEqual([1, 2])

    store().toggleFavourite(1)
    expect(store().favouriteIds).toEqual([2])
  })

  it('takes out a deleted recipe and leaves the others', () => {
    store().toggleFavourite(1)
    store().toggleFavourite(2)

    store().removeFavourite(1)
    store().removeFavourite(99)

    expect(store().favouriteIds).toEqual([2])
  })

  it('makes a new list instead of changing the old one', () => {
    const before = store().favouriteIds

    store().toggleFavourite(1)

    expect(before).toEqual([])
    expect(store().favouriteIds).not.toBe(before)
  })
})
