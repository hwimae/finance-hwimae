import { apiClient } from './client'
import { AuthResponse, LoginRequest, RegisterRequest, UserRegisterResponse, normalizeUser } from './types'

type BackendAuthResponse = {
  user: {
    id: string
    email: string
    name: string
    role?: string
    status?: string
  }
  accessToken: string
}

type BackendRegisterResponse = {
  user: {
    id: string
    email: string
    name: string
    role?: string
    status?: string
  }
  message: string
}

export const authAPI = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<BackendAuthResponse>('/auth/login', data)

    return {
      user: normalizeUser(response.user),
      access_token: response.accessToken,
      expires_in: 7 * 24 * 60 * 60,
    }
  },

  register: async (data: RegisterRequest): Promise<UserRegisterResponse> => {
    const name = `${data.first_name} ${data.last_name}`.trim().replace(/\s+/g, ' ')
    const response = await apiClient.post<BackendRegisterResponse>('/auth/register', {
      email: data.email,
      password: data.password,
      name,
    })

    return {
      user: normalizeUser(response.user),
      message: response.message,
    }
  },
}
