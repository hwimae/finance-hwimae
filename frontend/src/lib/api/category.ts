import { apiClient } from './client'
import { CategoryListResponse, normalizeCategory } from './types'

type BackendCategory = {
  id: string
  userId: string
  name: string
  description?: string | null
  icon?: string | null
  color?: string | null
  isSystemCategory: boolean
  displayOrder: number
  createdAt?: string
  updatedAt?: string
}

export const categoryAPI = {
  list: async (token: string): Promise<CategoryListResponse> => {
    const response = await apiClient.get<BackendCategory[]>('/finance/categories', token)
    return { categories: response.map(normalizeCategory) }
  },
}
