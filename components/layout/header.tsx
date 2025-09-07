"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, LogOut, Settings, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"

interface HeaderProps {
  user: {
    name: string
    email: string
    role: string
    avatar?: string
  }
}

export function Header({ user }: HeaderProps) {
  const router = useRouter()
  const [notifications, setNotifications] = useState(3)
  const [notificationsList, setNotificationsList] = useState([
    {
      id: 1,
      title: "Uus õpilane lisatud",
      message: "Mari Maasikas on edukalt süsteemi lisatud",
      time: "2 min tagasi",
      read: false,
    },
    {
      id: 2,
      title: "Dokument kontrollitud",
      message: "Jaan Tamme dokumendid on kontrollitud",
      time: "1 tund tagasi",
      read: false,
    },
    {
      id: 3,
      title: "Intervjuu planeeritud",
      message: "Liisa Lepiku intervjuu on planeeritud",
      time: "3 tundi tagasi",
      read: true,
    },
  ])

  // Muudan e-posti domeeni
  const userDetails = {
    name: "Admin Kasutaja",
    email: "admin@kunstitee.ee",
    role: "Administraator",
  }

  const handleLogout = () => {
    // Päris rakenduses käsitleks see väljalogimise loogikat
    router.push("/login")
  }

  const clearNotifications = () => {
    setNotifications(0)
    setNotificationsList((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const markAsRead = (id: number) => {
    setNotificationsList((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
    const unreadCount = notificationsList.filter((n) => !n.read && n.id !== id).length
    setNotifications(unreadCount)
  }

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:px-8">
      <div className="md:hidden">{/* Logo eemaldatud */}</div>
      <div className="hidden md:block">{/* Logo eemaldatud */}</div>
      <div className="ml-auto flex items-center gap-1 pr-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80" align="end">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Teavitused</span>
              {notifications > 0 && (
                <Button variant="ghost" size="sm" onClick={clearNotifications}>
                  Märgi kõik loetuks
                </Button>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notificationsList.length === 0 ? (
              <DropdownMenuItem disabled>Teavitusi pole</DropdownMenuItem>
            ) : (
              notificationsList.map((notification) => (
                <DropdownMenuItem
                  key={notification.id}
                  className="flex flex-col items-start p-3 cursor-pointer"
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start justify-between w-full">
                    <div className="flex-1">
                      <div className={`font-medium ${!notification.read ? "text-primary" : ""}`}>
                        {notification.title}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">{notification.message}</div>
                      <div className="text-xs text-muted-foreground mt-1">{notification.time}</div>
                    </div>
                    {!notification.read && <div className="w-2 h-2 bg-primary rounded-full ml-2 mt-1"></div>}
                  </div>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback>
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              {notifications > 0 && (
                <Badge
                  className="absolute right-0 -top-1 flex h-4 w-4 items-center justify-center rounded-full p-0 text-[10px]"
                  variant="destructive"
                >
                  {notifications}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{userDetails.name}</p>
                <p className="text-xs leading-none text-muted-foreground">{userDetails.email}</p>
                <p className="text-xs leading-none text-muted-foreground">Roll: {userDetails.role}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profiil</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Seaded</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logi välja</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
