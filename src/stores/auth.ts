import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/auth.service'
import type { User, LoginRequest, RegisterRequest } from '@/types'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string>(localStorage.getItem('nb_token') ?? '')
  const currentUser = ref<User | null>(
    JSON.parse(localStorage.getItem('nb_user') ?? 'null')
  )

  const isAuthenticated = computed(() => !!token.value)

  const userInitials = computed(() => {
    const name = currentUser.value?.username ?? currentUser.value?.fullName ?? 'U'
    return name.slice(0, 2).toUpperCase()
  })

  async function login(payload: LoginRequest): Promise<void> {
    const data = await authService.login(payload)
    // Support common Spring Boot JWT field names
    const jwt = data.token ?? data.accessToken ?? data.jwt ?? ''
    token.value = jwt
    currentUser.value = data.user ?? { username: payload.username }
    localStorage.setItem('nb_token', jwt)
    localStorage.setItem('nb_user', JSON.stringify(currentUser.value))
  }

  async function register(payload: RegisterRequest): Promise<void> {
    await authService.register(payload)
  }

  function logout(): void {
    token.value = ''
    currentUser.value = null
    localStorage.removeItem('nb_token')
    localStorage.removeItem('nb_user')
  }

  return { token, currentUser, isAuthenticated, userInitials, login, register, logout }
})
