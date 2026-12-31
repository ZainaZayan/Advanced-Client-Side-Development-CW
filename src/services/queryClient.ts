import { QueryClient } from '@tanstack/react-query'
import { ApiError } from './api'

function isNotFound(error: Error) {
  return error instanceof ApiError && error.status === 404
}

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        // Asking again cannot help when a recipe does not exist.
        retry: (failureCount, error) => failureCount < 1 && !isNotFound(error),
        // Recipes are kept in memory once loaded, so requests should not wait for a connection.
        networkMode: 'always',
      },
      mutations: { networkMode: 'always' },
    },
  })
}
