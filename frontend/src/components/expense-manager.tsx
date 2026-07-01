"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Home, Pencil, Trash2 } from "lucide-react"
import { ExpenseEditDialog } from "@/components/expense-edit-dialog"
import {
  type ExpenseFormErrors,
  type ExpenseFormValues,
  EXPENSE_FORM_VALIDATION_TOAST,
  createExpenseFormValues,
  toCreateExpenseRequest,
  validateExpenseForm,
} from "@/components/expense-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAppData } from "@/contexts/app-context"
import { useGlobalToast } from "@/contexts/toast-context"
import { expenseAPI } from "@/lib/api/expense"
import { authStorage } from "@/lib/auth"
import { getErrorMessage } from "@/lib/error-handler"
import type { Expense } from "@/lib/api/types"
import { formatCurrency, formatDate } from "@/lib/utils"

export function ExpenseManager() {
  const router = useRouter()
  const { addToast } = useGlobalToast()
  const { categories, expenses, isLoading, error, refreshExpenses } = useAppData()
  const [form, setForm] = useState<ExpenseFormValues>(() => createExpenseFormValues())
  const [errors, setErrors] = useState<ExpenseFormErrors>({})
  const [isSaving, setIsSaving] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)

  const sortedExpenses = useMemo(
    () => [...expenses].sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime()),
    [expenses],
  )

  const summary = useMemo(
    () => ({
      total: sortedExpenses.reduce((sum, expense) => sum + expense.amount, 0),
      count: sortedExpenses.length,
      latest: sortedExpenses[0]?.date ?? null,
    }),
    [sortedExpenses],
  )

  function updateField<Field extends keyof ExpenseFormValues>(field: Field, value: ExpenseFormValues[Field]) {
    setForm((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => {
      if (!(field in previous)) {
        return previous
      }

      const nextErrors = { ...previous }
      delete nextErrors[field as keyof ExpenseFormErrors]
      return nextErrors
    })
  }

  async function handleCreate() {
    const token = authStorage.getToken()
    if (!token) {
      router.push("/login")
      return
    }

    const nextErrors = validateExpenseForm(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      addToast({
        ...EXPENSE_FORM_VALIDATION_TOAST,
        variant: "error",
      })
      return
    }

    try {
      setIsSaving(true)
      await expenseAPI.create(toCreateExpenseRequest(form), token)
      await refreshExpenses()
      setForm(createExpenseFormValues())
      setErrors({})
      addToast({
        title: "Đã lưu",
        description: "Khoản chi mới đã được thêm",
        variant: "success",
      })
    } catch (createError) {
      addToast({
        title: "Lưu thất bại",
        description: getErrorMessage(createError),
        variant: "error",
      })
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(expense: Expense) {
    const token = authStorage.getToken()
    if (!token) {
      router.push("/login")
      return
    }

    if (!window.confirm(`Xóa khoản chi ${expense.merchant_name}?`)) {
      return
    }

    try {
      await expenseAPI.delete(expense.id, token)
      await refreshExpenses()
      addToast({
        title: "Đã xóa",
        description: "Khoản chi đã được xóa",
        variant: "success",
      })
    } catch (deleteError) {
      addToast({
        title: "Xóa thất bại",
        description: getErrorMessage(deleteError),
        variant: "error",
      })
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Đang tải dữ liệu...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-destructive">{error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-2xl font-bold">Quản lý chi tiêu</h1>
            <p className="text-sm text-muted-foreground">Theo dõi và cập nhật các khoản chi cá nhân</p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard">
              <Home className="mr-2 h-4 w-4" />
              Tổng quan
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Tổng chi</CardTitle>
            </CardHeader>
            <CardContent>{formatCurrency(summary.total)}</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Số giao dịch</CardTitle>
            </CardHeader>
            <CardContent>{summary.count}</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Gần nhất</CardTitle>
            </CardHeader>
            <CardContent>{summary.latest ? formatDate(summary.latest) : "Chưa có"}</CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Thêm khoản chi</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="grid gap-4 md:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault()
                void handleCreate()
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="amount">Số tiền</Label>
                <Input id="amount" type="number" value={form.amount} onChange={(event) => updateField("amount", event.target.value)} />
                {errors.amount ? <p className="text-sm text-destructive">{errors.amount}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Danh mục</Label>
                <select
                  id="category"
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                  value={form.category_id}
                  onChange={(event) => updateField("category_id", event.target.value)}
                >
                  <option value="">Chọn danh mục</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {errors.category_id ? <p className="text-sm text-destructive">{errors.category_id}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Ngày chi</Label>
                <Input id="date" type="date" value={form.date} onChange={(event) => updateField("date", event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="merchant_name">Nơi chi</Label>
                <Input id="merchant_name" value={form.merchant_name} onChange={(event) => updateField("merchant_name", event.target.value)} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="description">Ghi chú</Label>
                <Input id="description" value={form.description} onChange={(event) => updateField("description", event.target.value)} />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? "Đang lưu..." : "Lưu khoản chi"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lịch sử chi tiêu</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {sortedExpenses.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">Bạn chưa có khoản chi nào, hãy nhập khoản đầu tiên.</p>
            ) : (
              sortedExpenses.map((expense) => (
                <div
                  key={expense.id}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium">{expense.merchant_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {expense.category_name || "Chưa phân loại"} • {formatDate(expense.date)}
                    </p>
                    {expense.description ? <p className="text-sm text-muted-foreground">{expense.description}</p> : null}
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="mr-2 font-semibold">{formatCurrency(expense.amount)}</p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`Sửa ${expense.merchant_name}`}
                      onClick={() => setEditingExpense(expense)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      aria-label={`Xóa ${expense.merchant_name}`}
                      onClick={() => handleDelete(expense)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </main>

      <ExpenseEditDialog
        expense={editingExpense}
        categories={categories}
        open={Boolean(editingExpense)}
        onOpenChange={(open) => {
          if (!open) {
            setEditingExpense(null)
          }
        }}
        onSaved={refreshExpenses}
      />
    </div>
  )
}
