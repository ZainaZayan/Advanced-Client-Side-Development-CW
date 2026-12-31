/** A failed request, with the HTTP status when the server gave one. */
export class ApiError extends Error {
  readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** Fetches a file from `public/` and returns its JSON. Every failure becomes an ApiError. */
export async function request<T>(path: string): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${import.meta.env.BASE_URL}${path}`)
  } catch {
    throw new ApiError('The data could not be loaded. Check your connection and try again.')
  }

  // fetch only rejects on network failure, so an error status is checked here.
  if (!response.ok) {
    throw new ApiError(
      `The data could not be loaded (error ${response.status}). Please try again.`,
      response.status,
    )
  }

  try {
    return (await response.json()) as T
  } catch {
    throw new ApiError('The data could not be read. Please try again later.')
  }
}
