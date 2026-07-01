import { apiClient } from './client'
import { CreateExpenseRequest, Expense, UpdateExpenseRequest, normalizeExpense } from './types'

type BackendExpense = {
  id: string
  userId: string
  categoryId?: string | null
  description?: string | null
  merchantName?: string | null
  amount: number | string
  spentAt?: string | null
  confirmedByUser?: boolean | null
  sourceType?: string | null
  createdAt: string
  updatedAt: string
  category?: {
    name: string
  } | null
}

function toBackendExpensePayload(data: CreateExpenseRequest | UpdateExpenseRequest) {
  return {
    merchantName: data.merchant_name,
    amount: data.amount,
    spentAt: data.date,
    categoryId: data.category_id,
    description: data.description,
    sourceType: 'manual',
  }
}

export const expenseAPI = {
  list: async (token: string, categoryId?: string): Promise<Expense[]> => {
    const response = await apiClient.get<BackendExpense[]>('/finance/expenses', token)
    const expenses = response.map(normalizeExpense)
    return categoryId ? expenses.filter((expense) => expense.category_id === categoryId) : expenses
  },

  create: async (data: CreateExpenseRequest, token: string): Promise<Expense> => {
    const response = await apiClient.post<BackendExpense>('/finance/expenses', toBackendExpensePayload(data), token)
    return normalizeExpense(response)
  },

  update: async (expenseId: string, data: UpdateExpenseRequest, token: string): Promise<Expense> => {
    const response = await apiClient.put<BackendExpense>(`/finance/expenses/${expenseId}`, toBackendExpensePayload(data), token)
    return normalizeExpense(response)
  },

  delete: async (expenseId: string, token: string): Promise<void> => {
    return apiClient.delete<void>(`/finance/expenses/${expenseId}`, token)
  },
}
