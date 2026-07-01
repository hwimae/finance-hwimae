import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type {
  Budget,
  Expense,
  FinanceGroupMember,
  FinanceGroupMemberDashboard,
} from "@/lib/api/types"
import { formatCurrency, formatDate } from "@/lib/utils"

interface GroupMemberDetailProps {
  member: FinanceGroupMember | null
  dashboard: FinanceGroupMemberDashboard | null
  expenses: Expense[]
  budgets: Budget[]
  isLoading: boolean
  error: string | null
  onRetry(): void
}

export function GroupMemberDetail({
  member,
  dashboard,
  expenses,
  budgets,
  isLoading,
  error,
  onRetry,
}: GroupMemberDetailProps) {
  if (!member) {
    return <p className="text-muted-foreground">Chọn một thành viên để xem chi tiết.</p>
  }

  if (isLoading) {
    return <p className="text-muted-foreground">Đang tải chi tiết thành viên...</p>
  }

  if (error) {
    return (
      <div className="space-y-3">
        <p className="text-destructive">{error}</p>
        <Button type="button" variant="outline" onClick={onRetry}>
          Thử lại
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>{member.name}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p>{member.email}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Tổng chi tiêu</p>
            <p className="font-semibold">{formatCurrency(dashboard?.summary.total_amount ?? 0)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Danh mục đã chi</p>
            <p>{dashboard?.summary.categories.length ?? 0}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Chi tiêu của thành viên</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {expenses.length === 0 ? (
            <p className="text-muted-foreground">Chưa có chi tiêu nào.</p>
          ) : (
            expenses.map((expense) => (
              <div key={expense.id} className="rounded-lg border p-3">
                <p className="font-medium">{expense.merchant_name}</p>
                <p className="text-sm text-muted-foreground">
                  {expense.category_name || "Chưa phân loại"} • {formatDate(expense.date)}
                </p>
                <p className="font-semibold">Chi: {formatCurrency(expense.amount)}</p>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Ngân sách của thành viên</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {budgets.length === 0 ? (
            <p className="text-muted-foreground">Chưa có ngân sách nào.</p>
          ) : (
            budgets.map((budget) => (
              <div key={budget.id} className="rounded-lg border p-3">
                <p className="font-medium">{budget.category_name}</p>
                <p className="text-sm text-muted-foreground">{budget.period}</p>
                <p className="font-semibold">{formatCurrency(budget.limit_amount)}</p>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
