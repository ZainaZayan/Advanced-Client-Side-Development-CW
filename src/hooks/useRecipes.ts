import { useQuery } from '@tanstack/react-query'
import { recipeService } from '../services/recipeService'
import { queryKeys } from './queryKeys'

export function useRecipes() {
  const query = useQuery({ queryKey: queryKeys.recipes, queryFn: recipeService.list })

  return {
    recipes: query.data ?? [],
    // Also true while trying again after a failure.
    loading: query.isFetching && !query.data,
    error: query.error?.message ?? '',
    retry: () => void query.refetch(),
  }
}
