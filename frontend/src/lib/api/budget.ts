import { apiClient } from './client'
import { Budget, CreateBudgetRequest, normalizeBudget } from './types'

type BackendBudget = {
  id: string
  userId: string
  categoryId: string
  period: 'monthly' | 'weekly' | 'yearly'
  limitAmount: number | string
  alertThreshold: number | string
  createdAt: string
  updatedAt: string
  category?: {
    name: string
  } | null
}

export const budgetAPI = {
  list: async (token: string): Promise<Budget[]> => {
    const response = await apiClient.get<BackendBudget[]>('/finance/budgets', token)
    return response.map(normalizeBudget)
  },

  upsert: async (data: CreateBudgetRequest, token: string): Promise<Budget> => {
    const response = await apiClient.post<BackendBudget>('/finance/budgets', {
      categoryId: data.category_id,
      limitAmount: data.limit_amount,
      period: data.period,
      alertThreshold: data.alert_threshold ?? 0.8,
    }, token)

    return normalizeBudget(response)
  },

  create: async (data: CreateBudgetRequest, token: string): Promise<Budget> => {
    return budgetAPI.upsert(data, token)
  },

  delete: async (budgetId: string, token: string): Promise<void> => {
    return apiClient.delete<void>(`/finance/budgets/${budgetId}`, token)
  },
}
