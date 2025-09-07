import type { ReactNode } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  // Näidisandmed kasutaja kohta - päris rakenduses tuleks see autentimisest
  const user = {
    name: "Admin Kasutaja",
    email: "admin@kunstigymnaasium.ee",
    role: "Administraator",
  }

  return (
    <div className="flex h-screen w-full flex-col md:flex-row">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header user={user} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  )
}
