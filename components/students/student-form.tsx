"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"

interface StudentFormProps {
  student?: any
  isEditing?: boolean
  onAddStudent?: (student: any) => void
}

export function StudentForm({ student, isEditing, onAddStudent }: StudentFormProps) {
  const [firstName, setFirstName] = useState(student?.firstName || "")
  const [lastName, setLastName] = useState(student?.lastName || "")
  const [personalId, setPersonalId] = useState(student?.personalId || "")
  const [email, setEmail] = useState(student?.email || "")
  const [phone, setPhone] = useState(student?.phone || "")
  const [address, setAddress] = useState(student?.address || "")
  const [dateOfBirth, setDateOfBirth] = useState(student?.dateOfBirth || "")
  const [gradeLevel, setGradeLevel] = useState(student?.gradeLevel || "")
  const [classLetter, setClassLetter] = useState(student?.classLetter || "")
  const [parentFirstName, setParentFirstName] = useState(student?.parentFirstName || "")
  const [parentLastName, setParentLastName] = useState(student?.parentLastName || "")
  const [parentEmail, setParentEmail] = useState(student?.parentEmail || "")
  const [parentPhone, setParentPhone] = useState(student?.parentPhone || "")
  const [additionalInfo, setAdditionalInfo] = useState(student?.additionalInfo || "")
  const [name, setName] = useState(student?.name || "")
  const [isForeigner, setIsForeigner] = useState(student?.isForeigner || false)

  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newStudent = {
      id: student?.id || `STU${Date.now()}`,
      name: name || `${firstName} ${lastName}`,
      firstName,
      lastName,
      personalId,
      email,
      phone,
      address,
      dateOfBirth,
      gradeLevel,
      classLetter,
      isForeigner,
      parentFirstName,
      parentLastName,
      parentName: `${parentFirstName} ${parentLastName}`,
      parentEmail,
      parentPhone,
      additionalInfo,
    }

    if (onAddStudent) {
      onAddStudent(newStudent)
    }

    router.push("/students")
  }

  useEffect(() => {
    if (!name || name === `${firstName} ${lastName}`.trim()) {
      setName(`${firstName} ${lastName}`.trim())
    }
  }, [firstName, lastName, name])

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEditing ? "Muuda õpilase andmeid" : "Lisa uus õpilane"}</CardTitle>
        <CardDescription>Sisesta õpilase andmed allolevasse vormi.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="mb-4">
            <h3 className="text-lg font-medium">Õpilase isikuandmed</h3>
            <Separator className="mt-2" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="firstName">Eesnimi</Label>
              <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="lastName">Perekonnanimi</Label>
              <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="personalId">Isikukood</Label>
              <Input
                id="personalId"
                value={personalId}
                onChange={(e) => {
                  // Lubame ainult numbreid ja maksimaalselt 11 numbrit
                  const value = e.target.value.replace(/\D/g, "").slice(0, 11)
                  setPersonalId(value)
                }}
                maxLength={11}
                pattern="[0-9]{11}"
                inputMode="numeric"
                required
              />
              {personalId && personalId.length > 0 && personalId.length < 11 && (
                <p className="text-sm text-red-500">Peab sisaldama 11 numbrit</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">E-post</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address">Aadress</Label>
              <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="dateOfBirth">Sünniaeg</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="gradeLevel">Klass</Label>
              <select
                id="gradeLevel"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
                required
              >
                <option value="">Vali klass</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="classLetter">Klassitäht</Label>
              <select
                id="classLetter"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={classLetter}
                onChange={(e) => setClassLetter(e.target.value)}
              >
                <option value="">Vali klassitäht</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="V">V</option>
                <option value="S">S</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2 mt-2">
            <div className="flex items-center space-x-2 mr-4">
              <Checkbox id="isRepeatingClass" checked={false} onCheckedChange={(checked) => {}} />
              <Label htmlFor="isRepeatingClass" className="font-normal">
                Õpilane kordab klassi
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isForeigner"
                checked={isForeigner}
                onCheckedChange={(checked) => setIsForeigner(checked as boolean)}
              />
              <Label htmlFor="isForeigner" className="font-normal">
                Välismaalane
              </Label>
            </div>
          </div>

          <div className="mt-6 mb-4">
            <h3 className="text-lg font-medium">Lapsevanema/hooldaja andmed</h3>
            <Separator className="mt-2" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="parentFirstName">Lapsevanema eesnimi</Label>
              <Input
                id="parentFirstName"
                value={parentFirstName}
                onChange={(e) => setParentFirstName(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="parentLastName">Lapsevanema perekonnanimi</Label>
              <Input
                id="parentLastName"
                value={parentLastName}
                onChange={(e) => setParentLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="parentEmail">Lapsevanema e-post</Label>
              <Input
                id="parentEmail"
                type="email"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="parentPhone">Lapsevanema telefon</Label>
              <Input
                id="parentPhone"
                type="tel"
                value={parentPhone}
                onChange={(e) => setParentPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="additionalInfo">Lisainfo</Label>
            <Input id="additionalInfo" value={additionalInfo} onChange={(e) => setAdditionalInfo(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit">{isEditing ? "Salvesta muudatused" : "Lisa õpilane"}</Button>
        </CardFooter>
      </form>
    </Card>
  )
}
