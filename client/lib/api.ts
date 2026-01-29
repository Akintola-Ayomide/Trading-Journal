const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

interface RequestOptions {
  method?: string
  body?: any
  headers?: Record<string, string>
}

async function apiCall(endpoint: string, options: RequestOptions = {}) {
  const defaultHeaders: Record<string, string> = {
    "Content-Type": "application/json",
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    credentials: "include", // Include cookies for BetterAuth sessions
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Unknown error" }))
    throw new Error(error.error || `API error: ${response.status}`)
  }

  return response.json()
}

export const api = {
  auth: {
    register: (email: string, password: string, name?: string) =>
      apiCall("/auth/sign-up", {
        method: "POST",
        body: { email, password, name: name || email.split("@")[0] },
      }),
    login: (email: string, password: string) =>
      apiCall("/auth/sign-in", {
        method: "POST",
        body: { email, password },
      }),
    logout: () =>
      apiCall("/auth/sign-out", {
        method: "POST",
      }),
    getSession: () => apiCall("/auth/get-session"),
  },
  trades: {
    getAll: () => apiCall("/trades"),
    create: (data: any) =>
      apiCall("/trades", {
        method: "POST",
        body: data,
      }),
    get: (id: string) => apiCall(`/trades/${id}`),
    update: (id: string, data: any) =>
      apiCall(`/trades/${id}`, {
        method: "PUT",
        body: data,
      }),
    delete: (id: string) =>
      apiCall(`/trades/${id}`, {
        method: "DELETE",
      }),
    getStats: () => apiCall("/trades/stats/summary"),
  },
  insights: {
    getAll: () => apiCall("/insights"),
    generate: () =>
      apiCall("/insights/generate", {
        method: "POST",
      }),
  },
}
