"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Logo } from "@/components/logo"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Päris rakenduses käsitleks see sisselogimise loogikat
    router.push("/dashboard")
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="mb-8 flex flex-col items-center">
        <Logo size="xl" showText={false} />
        <h2 className="mt-4 text-2xl font-semibold text-gray-700">KunstiTee</h2>
        <p className="text-gray-500">Õpilaste haldussüsteem</p>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Logi sisse</CardTitle>
          <CardDescription>Sisesta oma kasutajanimi ja parool, et jätkata</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-post</Label>
              <Input
                id="email"
                type="email"
                placeholder="sinu.email@kunst.edu.ee"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Parool</Label>
                <Button variant="link" className="h-auto p-0 text-sm">
                  Unustasid parooli?
                </Button>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              Logi sisse
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
