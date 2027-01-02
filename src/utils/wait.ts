// waits a bit, so it feels like asking a real server
export function wait(milliseconds = 500) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}
