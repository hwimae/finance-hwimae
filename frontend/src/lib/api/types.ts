export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  first_name: string
  last_name: string
}

export interface User {
  id: string
  email: string
  name: string
  role?: string
  status?: string
}

export interface AuthResponse {
  user: User
  access_token: string
  expires_in: number
}

export interface UserRegisterResponse {
  user: User
  message: string
}

export interface Category {
  id: string
  user_id: string
  name: string
  description?: string
  icon?: string
  color?: string
  is_system_category: boolean
  display_order: number
  created_at?: string
  updated_at?: string
}

export interface CategoryListResponse {
  categories: Category[]
}

export interface Budget {
  id: string
  user_id: string
  category_id: string
  category_name: string
  limit_amount: number
  period: 'monthly' | 'weekly' | 'yearly'
  spent_amount: number
  remaining_amount: number
  alert_threshold: number
  created_at: string
  updated_at: string
}

export interface CreateBudgetRequest {
  category_id: string
  limit_amount: number
  period: 'monthly' | 'weekly' | 'yearly'
  alert_threshold?: number
}

export interface BudgetListResponse {
  budgets: Budget[]
}

export interface Expense {
  id: string
  user_id: string
  merchant_name: string
  amount: number
  date: string
  category_id: string
  category_name?: string
  description?: string
  confirmed_by_user: boolean
  source_type: string
  created_at: string
  updated_at: string
}

export interface CreateExpenseRequest {
  merchant_name?: string
  amount: number
  date?: string
  category_id?: string
  description?: string
}

export interface UpdateExpenseRequest {
  merchant_name?: string
  amount?: number
  date?: string
  category_id?: string
  description?: string
}

export interface ExpenseListResponse {
  expenses: Expense[]
}

type NumericValue = number | string | null | undefined

type BackendUser = {
  id: string
  email: string
  name: string
  role?: string
  status?: string
}

type BackendCategory = {
  id: string
  userId: string
  name: string
  description?: string | null
  icon?: string | null
  color?: string | null
  isSystemCategory: boolean
  displayOrder: number
  createdAt?: string | Date
  updatedAt?: string | Date
}

type BackendBudget = {
  id: string
  userId: string
  categoryId: string
  period: 'monthly' | 'weekly' | 'yearly'
  limitAmount: NumericValue
  alertThreshold: NumericValue
  createdAt: string | Date
  updatedAt: string | Date
  category?: {
    name: string
  } | null
}

type BackendExpense = {
  id: string
  userId: string
  categoryId?: string | null
  description?: string | null
  merchantName?: string | null
  amount: NumericValue
  spentAt?: string | Date | null
  confirmedByUser?: boolean | null
  sourceType?: string | null
  createdAt: string | Date
  updatedAt: string | Date
  category?: {
    name: string
  } | null
}

export function toNumber(value: NumericValue): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0
  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : 0
  }
  return 0
}

export function toIsoString(value?: string | Date | null): string {
  if (!value) return new Date().toISOString()
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString()
}

export function normalizeUser(user: BackendUser): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    status: user.status,
  }
}

export function normalizeCategory(category: BackendCategory): Category {
  return {
    id: category.id,
    user_id: category.userId,
    name: category.name,
    description: category.description || undefined,
    icon: category.icon || undefined,
    color: category.color || undefined,
    is_system_category: category.isSystemCategory,
    display_order: category.displayOrder,
    created_at: category.createdAt ? toIsoString(category.createdAt) : undefined,
    updated_at: category.updatedAt ? toIsoString(category.updatedAt) : undefined,
  }
}

export function normalizeBudget(budget: BackendBudget): Budget {
  const limitAmount = toNumber(budget.limitAmount)
  const spentAmount = 0

  return {
    id: budget.id,
    user_id: budget.userId,
    category_id: budget.categoryId,
    category_name: budget.category?.name || '',
    limit_amount: limitAmount,
    period: budget.period,
    spent_amount: spentAmount,
    remaining_amount: limitAmount - spentAmount,
    alert_threshold: toNumber(budget.alertThreshold),
    created_at: toIsoString(budget.createdAt),
    updated_at: toIsoString(budget.updatedAt),
  }
}

export function normalizeExpense(expense: BackendExpense): Expense {
  return {
    id: expense.id,
    user_id: expense.userId,
    merchant_name: expense.merchantName || expense.description || 'Chi tiêu',
    amount: toNumber(expense.amount),
    date: toIsoString(expense.spentAt || expense.createdAt),
    category_id: expense.categoryId || '',
    category_name: expense.category?.name || undefined,
    description: expense.description || undefined,
    confirmed_by_user: Boolean(expense.confirmedByUser ?? true),
    source_type: expense.sourceType || 'manual',
    created_at: toIsoString(expense.createdAt),
    updated_at: toIsoString(expense.updatedAt),
  }
}

export interface FinanceGroupSummary {
  id: string
  name: string
  owner_id: string
  current_user_role: 'OWNER' | 'MEMBER'
  member_count: number
  created_at: string
  updated_at: string
}

export interface FinanceGroupMember {
  user_id: string
  name: string
  email: string
  role: 'OWNER' | 'MEMBER'
  joined_at: string
}

export interface FinanceGroupDetail extends FinanceGroupSummary {
  members: FinanceGroupMember[]
}

export interface CreateFinanceGroupRequest {
  name: string
}

export interface AddFinanceGroupMemberRequest {
  email: string
}

export interface FinanceGroupMemberDashboardSummary {
  total_amount: number
  categories: Array<{
    category_id: string | null
    category_name: string
    amount: number
  }>
}

export interface FinanceGroupMemberDashboard {
  member: {
    user_id: string
    name: string
    email: string
  }
  categories: Category[]
  budgets: Budget[]
  expenses: Expense[]
  summary: FinanceGroupMemberDashboardSummary
}
