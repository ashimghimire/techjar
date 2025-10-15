export async function apiFetch(url, method = "GET", body = null) {
  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
  }

  const options = {
    method,
    headers,
  }

  if (body) {
    options.body = JSON.stringify(body)
  }

  try {
    const response = await fetch(url, options)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error("API Fetch Error:", error)
    throw error
  }
}