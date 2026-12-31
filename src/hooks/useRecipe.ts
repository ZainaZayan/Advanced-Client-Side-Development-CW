import { useQuery } from '@tanstack/react-query'
import { ApiError } from '../services/api'
import { recipeService } from '../services/recipeService'
import { queryKeys } from './queryKeys'

/** Loads one recipe. The id comes from the address, so it may not be a valid number. */
export function useRecipe(idParam: string | undefined) {
  const id = Number(idParam)
  const validId = Number.isInteger(id) && id > 0

  const query = useQuery({
    queryKey: queryKeys.recipe(id),
    queryFn: () => recipeService.get(id),
    enabled: validId,
  })

  return {
    recipe: query.data,
    loading: query.isFetching && !query.data,
    notFound: !validId || (query.error instanceof ApiError && query.error.status === 404),
    error: query.error?.message ?? '',
    retry: () => void query.refetch(),
  }
}
