import api from './api'
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types'

export const authService = {
  async login(payload: LoginRequest): Promise<AuthResponse> {
    // ⚙ Adjust '/auth/login' to match your Spring Boot endpoint
    const { data } = await api.post<AuthResponse>('/auth/login', payload)
    return data
  },

  async register(payload: RegisterRequest): Promise<void> {
    // ⚙ Adjust '/auth/register' to match your Spring Boot endpoint
    await api.post('/auth/register', payload)
  }
}
