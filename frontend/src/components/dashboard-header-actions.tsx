import Link from "next/link"
import { Banknote, Settings, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardHeaderActions() {
  return (
    <div className="flex gap-3">
      <Button asChild variant="outline" size="sm">
        <Link href="/expenses">
          <Banknote className="mr-2 h-4 w-4" />
          Chi tiêu
        </Link>
      </Button>
      <Button asChild variant="outline" size="sm">
        <Link href="/groups">
          <Users className="mr-2 h-4 w-4" />
          Group
        </Link>
      </Button>
      <Button asChild variant="outline" size="sm">
        <Link href="/settings">
          <Settings className="mr-2 h-4 w-4" />
          Cài đặt ngân sách
        </Link>
      </Button>
    </div>
  )
}
