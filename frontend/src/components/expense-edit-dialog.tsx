"use client"

import { useEffect, useState } from "react"
import { useGlobalToast } from "@/contexts/toast-context"
import { expenseAPI } from "@/lib/api/expense"
import { authStorage } from "@/lib/auth"
import { getErrorMessage } from "@/lib/error-handler"
import type { Category, Expense } from "@/lib/api/types"
import {
  type ExpenseFormErrors,
  type ExpenseFormValues,
  EXPENSE_FORM_VALIDATION_TOAST,
  createExpenseFormValues,
  createExpenseFormValuesFromExpense,
  toUpdateExpenseRequest,
  validateExpenseForm,
} from "@/components/expense-form"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ExpenseEditDialogProps {
  expense: Expense | null
  categories: Category[]
  open: boolean
  onOpenChange(open: boolean): void
  onSaved(): Promise<void> | void
}

export function ExpenseEditDialog({
  expense,
  categories,
  open,
  onOpenChange,
  onSaved,
}: ExpenseEditDialogProps) {
  const { addToast } = useGlobalToast()
  const [form, setForm] = useState<ExpenseFormValues>(() => createExpenseFormValues())
  const [errors, setErrors] = useState<ExpenseFormErrors>({})
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!expense) {
      setForm(createExpenseFormValues())
      setErrors({})
      return
    }

    setForm(createExpenseFormValuesFromExpense(expense))
    setErrors({})
  }, [expense])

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

  async function handleSubmit() {
    if (!expense) return

    const token = authStorage.getToken()
    if (!token) return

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
      await expenseAPI.update(expense.id, toUpdateExpenseRequest(form), token)
      await onSaved()
      addToast({
        title: "Đã cập nhật",
        description: "Khoản chi đã được cập nhật",
        variant: "success",
      })
      onOpenChange(false)
    } catch (error) {
      addToast({
        title: "Cập nhật thất bại",
        description: getErrorMessage(error),
        variant: "error",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sửa chi tiêu</DialogTitle>
          <DialogDescription>Chỉnh lại giao dịch hiện có</DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            void handleSubmit()
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="edit-amount">Số tiền</Label>
            <Input id="edit-amount" type="number" value={form.amount} onChange={(event) => updateField("amount", event.target.value)} />
            {errors.amount ? <p className="text-sm text-destructive">{errors.amount}</p> : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-category">Danh mục</Label>
            <select
              id="edit-category"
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
            <Label htmlFor="edit-date">Ngày chi</Label>
            <Input id="edit-date" type="date" value={form.date} onChange={(event) => updateField("date", event.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-merchant">Nơi chi</Label>
            <Input id="edit-merchant" value={form.merchant_name} onChange={(event) => updateField("merchant_name", event.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description">Ghi chú</Label>
            <Input id="edit-description" value={form.description} onChange={(event) => updateField("description", event.target.value)} />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
