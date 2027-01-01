import { useQuery } from '@tanstack/react-query'
import { recipeService } from '../services/recipeService'
import { queryKeys } from './queryKeys'

// loads all the recipes, and says if its still loading or went wrong
export function useRecipes() {
  const query = useQuery({ queryKey: queryKeys.recipes, queryFn: recipeService.list })

  return {
    recipes: query.data ?? [],
    loading: query.isPending,
    error: query.error?.message ?? '',
    retry: () => void query.refetch(),
  }
}
