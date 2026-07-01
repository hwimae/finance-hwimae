import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { FinanceGroupMember } from "@/lib/api/types"
import { cn } from "@/lib/utils"

interface GroupMemberListProps {
  members: FinanceGroupMember[]
  selectedMemberUserId: string | null
  canManageMembers: boolean
  onSelect(userId: string): void
  onRemove(member: FinanceGroupMember): void
}

export function GroupMemberList({
  members,
  selectedMemberUserId,
  canManageMembers,
  onSelect,
  onRemove,
}: GroupMemberListProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Thành viên</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {members.map((member) => (
          <div
            key={member.user_id}
            className={cn(
              "flex items-center justify-between rounded-lg border p-3",
              selectedMemberUserId === member.user_id && "border-primary bg-primary/5",
            )}
          >
            <button type="button" className="flex-1 text-left" onClick={() => onSelect(member.user_id)}>
              <p className="font-medium">{member.name}</p>
              <p className="text-sm text-muted-foreground">{member.email}</p>
              <p className="text-xs text-muted-foreground">{member.role}</p>
            </button>
            {canManageMembers && member.role !== "OWNER" ? (
              <Button
                type="button"
                variant="destructive"
                size="sm"
                aria-label={`Xóa thành viên ${member.name}`}
                onClick={() => onRemove(member)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
