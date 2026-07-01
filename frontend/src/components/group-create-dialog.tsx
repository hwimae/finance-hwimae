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

interface GroupCreateDialogProps {
  open: boolean
  onOpenChange(open: boolean): void
  onCreated(groupId: string): Promise<void> | void
}

export function GroupCreateDialog({ open, onOpenChange, onCreated }: GroupCreateDialogProps) {
  const { addToast } = useGlobalToast()
  const [name, setName] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit() {
    const token = authStorage.getToken()
    if (!token) return

    try {
      setIsSaving(true)
      const group = await groupAPI.create({ name }, token)
      await onCreated(group.id)
      addToast({
        title: "Đã tạo group",
        description: `Group ${group.name} đã được tạo`,
        variant: "success",
      })
      setName("")
      onOpenChange(false)
    } catch (error) {
      addToast({
        title: "Tạo group thất bại",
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
          <DialogTitle>Tạo group</DialogTitle>
          <DialogDescription>Tạo một nhóm tài chính mới để quản lý thành viên.</DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="group-name">Tên group</Label>
          <Input id="group-name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={isSaving || !name.trim()}>
            {isSaving ? "Đang tạo..." : "Tạo group"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
