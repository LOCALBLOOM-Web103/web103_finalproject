// GET a URL and return its JSON. A non-2xx response rejects with an Error
// whose `status` is the HTTP status, so callers can word a 404 themselves.
export async function getJson(url) {
  const res = await fetch(url)
  if (!res.ok) {
    const error = new Error(`Request failed (${res.status})`)
    error.status = res.status
    throw error
  }
  return res.json()
}
