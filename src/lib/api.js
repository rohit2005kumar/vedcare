const API_URL = import.meta.env.VITE_API_URL || import.meta.env.NEXT_PUBLIC_API_URL || ''

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

export async function apiRequest(path, options = {}) {
  if (!API_URL) {
    throw new ApiError('API URL is not configured', 0, [])
  }

  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (response.status === 204) return null

  const payload = await response.json()

  if (!response.ok) {
    const error = payload?.error
    throw new ApiError(error?.message || 'Request failed', response.status, error?.details || [])
  }

  return payload
}

export const api = {
  get: (path, options) => apiRequest(path, { method: 'GET', ...options }),
  post: (path, body, options) =>
    apiRequest(path, { method: 'POST', body: JSON.stringify(body), ...options }),
  patch: (path, body, options) =>
    apiRequest(path, { method: 'PATCH', body: JSON.stringify(body), ...options }),
  delete: (path, options) => apiRequest(path, { method: 'DELETE', ...options }),
}
