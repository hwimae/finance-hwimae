import type { CreateExpenseRequest, Expense, UpdateExpenseRequest } from "@/lib/api/types"

export type ExpenseFormValues = {
  amount: string
  category_id: string
  date: string
  merchant_name: string
  description: string
}

export type ExpenseFormErrors = Partial<Record<"amount" | "category_id", string>>

export const EXPENSE_FORM_ERROR_MESSAGES = {
  amountRequired: "Vui lòng nhập số tiền",
  amountInvalid: "Vui lòng nhập số tiền hợp lệ",
  categoryRequired: "Vui lòng chọn danh mục",
} as const

export const EXPENSE_FORM_VALIDATION_TOAST = {
  title: "Thiếu thông tin bắt buộc",
  description: "Vui lòng nhập đầy đủ các trường bắt buộc",
} as const

export function getTodayExpenseDate(now: Date = new Date()): string {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function createExpenseFormValues(now: Date = new Date()): ExpenseFormValues {
  return {
    amount: "",
    category_id: "",
    date: getTodayExpenseDate(now),
    merchant_name: "",
    description: "",
  }
}

export function createExpenseFormValuesFromExpense(
  expense: Pick<Expense, "amount" | "category_id" | "date" | "merchant_name" | "description">,
  now: Date = new Date(),
): ExpenseFormValues {
  return {
    amount: String(expense.amount ?? ""),
    category_id: expense.category_id ?? "",
    date: expense.date ? expense.date.slice(0, 10) : getTodayExpenseDate(now),
    merchant_name: expense.merchant_name ?? "",
    description: expense.description ?? "",
  }
}

export function validateExpenseForm(values: ExpenseFormValues): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {}
  const parsedAmount = Number(values.amount)

  if (!values.amount.trim()) {
    errors.amount = EXPENSE_FORM_ERROR_MESSAGES.amountRequired
  } else if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    errors.amount = EXPENSE_FORM_ERROR_MESSAGES.amountInvalid
  }

  if (!values.category_id.trim()) {
    errors.category_id = EXPENSE_FORM_ERROR_MESSAGES.categoryRequired
  }

  return errors
}

function normalizeOptionalText(value: string): string | undefined {
  const trimmed = value.trim()
  return trimmed ? trimmed : undefined
}

export function toCreateExpenseRequest(values: ExpenseFormValues): CreateExpenseRequest {
  return {
    amount: Number(values.amount),
    category_id: values.category_id,
    date: values.date || undefined,
    merchant_name: normalizeOptionalText(values.merchant_name),
    description: normalizeOptionalText(values.description),
  }
}

export function toUpdateExpenseRequest(values: ExpenseFormValues): UpdateExpenseRequest {
  return {
    amount: Number(values.amount),
    category_id: values.category_id,
    date: values.date || undefined,
    merchant_name: normalizeOptionalText(values.merchant_name),
    description: normalizeOptionalText(values.description),
  }
}
