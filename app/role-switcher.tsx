"use client"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

type Role = "admin" | "principal" | "teacher" | "class-teacher" | "assistant"

interface RoleSwitcherProps {
  onRoleChange: (role: Role) => void
  currentRole: Role
}

export function RoleSwitcher({ onRoleChange, currentRole }: RoleSwitcherProps) {
  const roles = [
    { id: "admin", label: "Administraator" },
    { id: "principal", label: "Direktor" },
    { id: "assistant", label: "Juhiabi" },
    { id: "class-teacher", label: "Klassijuhataja" },
    { id: "teacher", label: "Õpetaja" },
  ]

  const currentRoleLabel = roles.find((r) => r.id === currentRole)?.label || "Administraator"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full justify-between md:w-[200px]">
          {currentRoleLabel}
          <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[200px]">
        <DropdownMenuLabel>Vaheta roll</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {roles.map((role) => (
          <DropdownMenuItem
            key={role.id}
            onClick={() => onRoleChange(role.id as Role)}
            className={currentRole === role.id ? "bg-muted" : ""}
          >
            {role.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
