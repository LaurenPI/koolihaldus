"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { FileText, Gauge, Settings, Users } from "lucide-react"
import { Logo } from "@/components/logo"

const sidebarItems = [
  {
    title: "Ülevaade",
    href: "/dashboard",
    icon: <Gauge className="h-5 w-5" />,
  },
  {
    title: "Õpilased",
    href: "/students",
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: "Dokumendid",
    href: "/documents",
    icon: <FileText className="h-5 w-5" />,
  },
  {
    title: "Seaded",
    href: "/settings",
    icon: <Settings className="h-5 w-5" />,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r bg-background">
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Logo size="sm" showText={false} />
          <span className="font-semibold">KunstiTee</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {item.icon}
            {item.title}
          </Link>
        ))}
      </nav>
    </div>
  )
}
