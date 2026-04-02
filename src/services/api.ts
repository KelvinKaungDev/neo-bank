import axios, { type AxiosInstance, type AxiosResponse, AxiosError } from 'axios'

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL as string,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000
})

// ── Request interceptor: attach JWT ──────────────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nb_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ── Response interceptor: normalise errors ───────────────────────────
api.interceptors.response.use(
  (res: AxiosResponse) => res,
  (err: AxiosError<{ message?: string; error?: string }>) => {
    const message =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      'Something went wrong'

    // Auto-logout on 401
    if (err.response?.status === 401) {
      localStorage.removeItem('nb_token')
      localStorage.removeItem('nb_user')
      window.location.href = '/login'
    }

    return Promise.reject(new Error(message))
  }
)

export default api
