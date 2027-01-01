// our own error type, so we can add a status like 401 or 404 to it
export class ApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// gets a file from the public folder and gives back its json
// the <T> is the type we expect back, like Recipe[]
export async function request<T>(path: string): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${import.meta.env.BASE_URL}${path}`)
  } catch {
    throw new ApiError('The data could not be loaded. Check your connection and try again.')
  }

  // fetch only fails by itself when theres no connection, so we check for errors like 500 here
  if (!response.ok) {
    // not passing the status on, because a 404 would look like the recipe itself is missing
    throw new ApiError(`The data could not be loaded (error ${response.status}). Please try again.`)
  }

  try {
    return (await response.json()) as T
  } catch {
    throw new ApiError('The data could not be read. Please try again later.')
  }
}
