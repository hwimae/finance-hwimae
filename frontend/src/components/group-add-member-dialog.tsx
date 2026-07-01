"use client"

import { useState } from "react"
import { useGlobalToast } from "@/contexts/toast-context"
import { groupAPI } from "@/lib/api/group"
import { authStorage } from "@/lib/auth"
import { getErrorMessage } from "@/lib/error-handler"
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

interface GroupAddMemberDialogProps {
  groupId: string
  open: boolean
  onOpenChange(open: boolean): void
  onAdded(): Promise<void> | void
}

export function GroupAddMemberDialog({ groupId, open, onOpenChange, onAdded }: GroupAddMemberDialogProps) {
  const { addToast } = useGlobalToast()
  const [email, setEmail] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit() {
    const token = authStorage.getToken()
    if (!token) return

    try {
      setIsSaving(true)
      await groupAPI.addMember(groupId, { email }, token)
      await onAdded()
      addToast({
        title: "Đã thêm thành viên",
        description: email,
        variant: "success",
      })
      setEmail("")
      onOpenChange(false)
    } catch (error) {
      addToast({
        title: "Thêm thành viên thất bại",
        description: getErrorMessage(error),
        variant: "error",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Thêm thành viên</DialogTitle>
          <DialogDescription>Mời một thành viên mới bằng email.</DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="member-email">Email</Label>
          <Input id="member-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={isSaving || !email.trim()}>
            {isSaving ? "Đang thêm..." : "Thêm thành viên"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
