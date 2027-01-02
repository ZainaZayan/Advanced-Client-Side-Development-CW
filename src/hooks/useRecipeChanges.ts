import { useMutation, useQueryClient } from '@tanstack/react-query'
import { recipeService } from '../services/recipeService'
import { useFavouritesStore } from '../store/favouritesStore'
import type { RecipeDto } from '../types/recipeDto'
import { queryKeys } from './queryKeys'

// after each change we tell tanstack query the saved recipes are old,
// so it loads them again and the pages update without a refresh

export function useCreateRecipe() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: RecipeDto) => recipeService.create(dto),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.recipes }),
  })
}

export function useUpdateRecipe(id: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: RecipeDto) => recipeService.update(id, dto),
    // every recipe key starts with 'recipes', so this covers the list and the recipe page
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.recipes }),
  })
}

export function useDeleteRecipe(id: number) {
  const queryClient = useQueryClient()
  const removeFavourite = useFavouritesStore((state) => state.removeFavourite)

  return useMutation({
    mutationFn: () => recipeService.remove(id),
    onSuccess: () => {
      removeFavourite(id)
      // forget the deleted recipe, and load only the list again
      queryClient.removeQueries({ queryKey: queryKeys.recipe(id) })
      return queryClient.invalidateQueries({ queryKey: queryKeys.recipes, exact: true })
    },
  })
}
