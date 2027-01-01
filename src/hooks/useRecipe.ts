import { useQuery } from '@tanstack/react-query'
import { ApiError } from '../services/api'
import { recipeService } from '../services/recipeService'
import { queryKeys } from './queryKeys'

// loads one recipe. the id comes from the address, so it might not be a real number
export function useRecipe(idParam: string | undefined) {
  const id = Number(idParam)
  const validId = Number.isInteger(id) && id > 0

  const query = useQuery({
    queryKey: queryKeys.recipe(id),
    queryFn: () => recipeService.get(id),
    enabled: validId, // dont ask for a recipe if the id makes no sense
  })

  return {
    recipe: query.data,
    loading: validId && query.isPending,
    notFound: !validId || (query.error instanceof ApiError && query.error.status === 404),
    error: query.error?.message ?? '',
    retry: () => void query.refetch(),
  }
}
