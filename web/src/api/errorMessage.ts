// Turns an RTK Query error into text for the user.
export function getErrorMessage(error: unknown): string {
  if (typeof error !== 'object' || error === null) {
    return 'Something went wrong.'
  }

  const { status, data } = error as { status?: unknown; data?: unknown }

  // The API sends plain text for 400 and 409, for example "A completed request cannot be advanced."
  if (typeof data === 'string' && data.trim() !== '') {
    return data
  }
  // ASP.NET sends a JSON problem object for errors it creates, such as a bad id in the URL.
  if (typeof data === 'object' && data !== null && 'title' in data) {
    return String((data as { title: unknown }).title)
  }
  if (status === 'FETCH_ERROR') {
    return 'Cannot reach the API. Check that it is running.'
  }
  return 'Something went wrong.'
}
