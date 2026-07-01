"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Home, Plus } from "lucide-react"
import { GroupAddMemberDialog } from "@/components/group-add-member-dialog"
import { GroupCreateDialog } from "@/components/group-create-dialog"
import { GroupMemberDetail } from "@/components/group-member-detail"
import { GroupMemberList } from "@/components/group-member-list"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useGlobalToast } from "@/contexts/toast-context"
import { groupAPI } from "@/lib/api/group"
import { authStorage } from "@/lib/auth"
import { getErrorMessage } from "@/lib/error-handler"
import type {
  Budget,
  Expense,
  FinanceGroupDetail,
  FinanceGroupMember,
  FinanceGroupMemberDashboard,
  FinanceGroupSummary,
} from "@/lib/api/types"

export function GroupManager() {
  const router = useRouter()
  const { addToast } = useGlobalToast()
  const [groups, setGroups] = useState<FinanceGroupSummary[]>([])
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)
  const [groupDetail, setGroupDetail] = useState<FinanceGroupDetail | null>(null)
  const [selectedMemberUserId, setSelectedMemberUserId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [addMemberOpen, setAddMemberOpen] = useState(false)
  const [memberDashboard, setMemberDashboard] = useState<FinanceGroupMemberDashboard | null>(null)
  const [memberExpenses, setMemberExpenses] = useState<Expense[]>([])
  const [memberBudgets, setMemberBudgets] = useState<Budget[]>([])
  const [memberDetailLoading, setMemberDetailLoading] = useState(false)
  const [memberDetailError, setMemberDetailError] = useState<string | null>(null)

  const selectedMember = useMemo(
    () => groupDetail?.members.find((member) => member.user_id === selectedMemberUserId) ?? null,
    [groupDetail, selectedMemberUserId],
  )

  async function requireToken() {
    const token = authStorage.getToken()
    if (!token) {
      router.push("/login")
      return null
    }
    return token
  }

  async function loadGroups() {
    const token = await requireToken()
    if (!token) return

    try {
      setIsLoading(true)
      const response = await groupAPI.list(token)
      setGroups(response)
      setSelectedGroupId((current) => current ?? response[0]?.id ?? null)
      setError(null)
    } catch (loadError) {
      setError(getErrorMessage(loadError))
    } finally {
      setIsLoading(false)
    }
  }

  async function loadDetail(groupId: string) {
    const token = await requireToken()
    if (!token) return

    try {
      const detail = await groupAPI.detail(groupId, token)
      setGroupDetail(detail)
      setSelectedMemberUserId((current) => current ?? detail.members[0]?.user_id ?? null)
    } catch (loadError) {
      addToast({
        title: "Không tải được group",
        description: getErrorMessage(loadError),
        variant: "error",
      })
    }
  }

  async function loadMemberDetail(groupId: string, memberUserId: string) {
    const token = await requireToken()
    if (!token) return

    try {
      setMemberDetailLoading(true)
      setMemberDetailError(null)
      const [dashboard, expenses, budgets] = await Promise.all([
        groupAPI.memberDashboard(groupId, memberUserId, token),
        groupAPI.memberExpenses(groupId, memberUserId, token),
        groupAPI.memberBudgets(groupId, memberUserId, token),
      ])
      setMemberDashboard(dashboard ?? null)
      setMemberExpenses(expenses ?? [])
      setMemberBudgets(budgets ?? [])
    } catch (loadError) {
      setMemberDetailError(getErrorMessage(loadError))
    } finally {
      setMemberDetailLoading(false)
    }
  }

  useEffect(() => {
    void loadGroups()
  }, [])

  useEffect(() => {
    if (selectedGroupId) {
      void loadDetail(selectedGroupId)
    }
  }, [selectedGroupId])

  useEffect(() => {
    if (selectedGroupId && selectedMemberUserId) {
      void loadMemberDetail(selectedGroupId, selectedMemberUserId)
    }
  }, [selectedGroupId, selectedMemberUserId])

  async function handleRemoveMember(member: FinanceGroupMember) {
    const token = await requireToken()
    if (!token || !selectedGroupId) return

    if (!window.confirm(`Xóa thành viên ${member.name}?`)) {
      return
    }

    try {
      await groupAPI.removeMember(selectedGroupId, member.user_id, token)
      await loadDetail(selectedGroupId)
      addToast({
        title: "Đã xóa thành viên",
        description: member.email,
        variant: "success",
      })
    } catch (removeError) {
      addToast({
        title: "Xóa thành viên thất bại",
        description: getErrorMessage(removeError),
        variant: "error",
      })
    }
  }

  async function handleRemoveGroup() {
    const token = await requireToken()
    if (!token || !selectedGroupId) return

    if (!window.confirm("Xóa group hiện tại?")) {
      return
    }

    try {
      await groupAPI.removeGroup(selectedGroupId, token)
      await loadGroups()
      setGroupDetail(null)
      addToast({
        title: "Đã xóa group",
        description: selectedGroupId,
        variant: "success",
      })
    } catch (removeError) {
      addToast({
        title: "Xóa group thất bại",
        description: getErrorMessage(removeError),
        variant: "error",
      })
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Đang tải group...</p>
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
            <h1 className="text-2xl font-bold">Quản lý group</h1>
            <p className="text-sm text-muted-foreground">Quản lý nhóm tài chính và thành viên</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard">
                <Home className="mr-2 h-4 w-4" />
                Tổng quan
              </Link>
            </Button>
            <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Tạo group
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle>Danh sách group</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {groups.length === 0 ? (
              <p className="text-muted-foreground">Bạn chưa có group nào, hãy tạo group đầu tiên.</p>
            ) : (
              groups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  className="rounded-xl border p-4 text-left"
                  onClick={() => setSelectedGroupId(group.id)}
                >
                  <p className="font-semibold">{group.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {group.member_count} thành viên • {group.current_user_role}
                  </p>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        {groupDetail ? (
          <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
            <GroupMemberList
              members={groupDetail.members}
              selectedMemberUserId={selectedMemberUserId}
              canManageMembers={groupDetail.current_user_role === "OWNER"}
              onSelect={setSelectedMemberUserId}
              onRemove={handleRemoveMember}
            />

            <Card>
              <CardHeader>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <CardTitle>{groupDetail.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{groupDetail.member_count} thành viên</p>
                  </div>
                  <div className="flex gap-2">
                    {groupDetail.current_user_role === "OWNER" ? (
                      <Button type="button" variant="outline" size="sm" onClick={() => setAddMemberOpen(true)}>
                        Thêm thành viên
                      </Button>
                    ) : null}
                    {groupDetail.current_user_role === "OWNER" ? (
                      <Button type="button" variant="destructive" size="sm" onClick={handleRemoveGroup}>
                        Xóa group
                      </Button>
                    ) : null}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <GroupMemberDetail
                  member={selectedMember}
                  dashboard={memberDashboard}
                  expenses={memberExpenses}
                  budgets={memberBudgets}
                  isLoading={memberDetailLoading}
                  error={memberDetailError}
                  onRetry={() => {
                    if (selectedGroupId && selectedMemberUserId) {
                      void loadMemberDetail(selectedGroupId, selectedMemberUserId)
                    }
                  }}
                />
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="py-10 text-center text-muted-foreground">
              Chọn một group để xem chi tiết.
            </CardContent>
          </Card>
        )}
      </main>

      <GroupCreateDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={async (groupId) => {
          await loadGroups()
          setSelectedGroupId(groupId)
        }}
      />
      {selectedGroupId ? (
        <GroupAddMemberDialog
          groupId={selectedGroupId}
          open={addMemberOpen}
          onOpenChange={setAddMemberOpen}
          onAdded={async () => {
            await loadDetail(selectedGroupId)
          }}
        />
      ) : null}
    </div>
  )
}
