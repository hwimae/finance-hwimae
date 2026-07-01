import { apiClient } from "./client"
import {
  normalizeBudget,
  normalizeCategory,
  normalizeExpense,
  toIsoString,
  type AddFinanceGroupMemberRequest,
  type CreateFinanceGroupRequest,
  type FinanceGroupDetail,
  type FinanceGroupMember,
  type FinanceGroupMemberDashboard,
  type FinanceGroupSummary,
} from "./types"

type NumericValue = number | string | null | undefined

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
  period: "monthly" | "weekly" | "yearly"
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

type BackendGroupSummary = {
  id: string
  name: string
  ownerId: string
  currentUserRole: "OWNER" | "MEMBER"
  memberCount: number
  createdAt: string
  updatedAt: string
}

type BackendGroupMember = {
  userId: string
  name: string
  email: string
  role: "OWNER" | "MEMBER"
  joinedAt: string
}

type BackendGroupDetail = BackendGroupSummary & {
  members: BackendGroupMember[]
}

type BackendMemberDashboard = {
  member: {
    userId: string
    name: string
    email: string
  }
  categories: BackendCategory[]
  budgets: BackendBudget[]
  expenses: BackendExpense[]
  summary: {
    totalAmount: number
    categories: Array<{
      categoryId: string | null
      categoryName: string
      amount: number
    }>
  }
}

function normalizeGroupSummary(group: BackendGroupSummary): FinanceGroupSummary {
  return {
    id: group.id,
    name: group.name,
    owner_id: group.ownerId,
    current_user_role: group.currentUserRole,
    member_count: group.memberCount,
    created_at: toIsoString(group.createdAt),
    updated_at: toIsoString(group.updatedAt),
  }
}

function normalizeGroupMember(member: BackendGroupMember): FinanceGroupMember {
  return {
    user_id: member.userId,
    name: member.name,
    email: member.email,
    role: member.role,
    joined_at: toIsoString(member.joinedAt),
  }
}

function normalizeGroupDetail(group: BackendGroupDetail): FinanceGroupDetail {
  return {
    ...normalizeGroupSummary(group),
    members: group.members.map(normalizeGroupMember),
  }
}

function normalizeMemberDashboard(payload: BackendMemberDashboard): FinanceGroupMemberDashboard {
  return {
    member: {
      user_id: payload.member.userId,
      name: payload.member.name,
      email: payload.member.email,
    },
    categories: payload.categories.map(normalizeCategory),
    budgets: payload.budgets.map(normalizeBudget),
    expenses: payload.expenses.map(normalizeExpense),
    summary: {
      total_amount: payload.summary.totalAmount,
      categories: payload.summary.categories.map((item) => ({
        category_id: item.categoryId,
        category_name: item.categoryName,
        amount: item.amount,
      })),
    },
  }
}

export const groupAPI = {
  async list(token: string) {
    const response = await apiClient.get<BackendGroupSummary[]>("/finance/groups", token)
    return response.map(normalizeGroupSummary)
  },

  async create(data: CreateFinanceGroupRequest, token: string) {
    const response = await apiClient.post<BackendGroupDetail>("/finance/groups", data, token)
    return normalizeGroupDetail(response)
  },

  async detail(groupId: string, token: string) {
    const response = await apiClient.get<BackendGroupDetail>(`/finance/groups/${groupId}`, token)
    return normalizeGroupDetail(response)
  },

  async addMember(groupId: string, data: AddFinanceGroupMemberRequest, token: string) {
    const response = await apiClient.post<BackendGroupMember>(`/finance/groups/${groupId}/members`, data, token)
    return normalizeGroupMember(response)
  },

  async removeMember(groupId: string, memberUserId: string, token: string) {
    return apiClient.delete<void>(`/finance/groups/${groupId}/members/${memberUserId}`, token)
  },

  async removeGroup(groupId: string, token: string) {
    return apiClient.delete<void>(`/finance/groups/${groupId}`, token)
  },

  async memberDashboard(groupId: string, memberUserId: string, token: string) {
    const response = await apiClient.get<BackendMemberDashboard>(
      `/finance/groups/${groupId}/members/${memberUserId}/dashboard`,
      token,
    )
    return normalizeMemberDashboard(response)
  },

  async memberExpenses(groupId: string, memberUserId: string, token: string) {
    const response = await apiClient.get<BackendExpense[]>(
      `/finance/groups/${groupId}/members/${memberUserId}/expenses`,
      token,
    )
    return response.map(normalizeExpense)
  },

  async memberBudgets(groupId: string, memberUserId: string, token: string) {
    const response = await apiClient.get<BackendBudget[]>(
      `/finance/groups/${groupId}/members/${memberUserId}/budgets`,
      token,
    )
    return response.map(normalizeBudget)
  },
}
