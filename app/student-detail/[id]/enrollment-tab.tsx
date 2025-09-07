import type React from "react"
;('"use client')

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface EnrollmentTabProps {
  studentId: string
  student?: any
}

export function EnrollmentTab({ studentId, student }: EnrollmentTabProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [enrollmentData, setEnrollmentData] = useState({
    enrollmentDate: student?.enrollmentDate || "",
    studiesStartDate: student?.studiesStartDate || "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setEnrollmentData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSave = () => {
    // In a real app, this would save to the backend
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Vastuvõtu andmed</CardTitle>
          {isEditing ? (
            <Button onClick={handleSave}>Salvesta</Button>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Muuda</Button>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="enrollmentDate">Vastuvõtu kuupäev</Label>
              <Input
                id="enrollmentDate"
                type="date"
                value={enrollmentData.enrollmentDate}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </div>
            <div>
              <Label htmlFor="studiesStartDate">Õpingute alguskuupäev</Label>
              <Input
                id="studiesStartDate"
                type="date"
                value={enrollmentData.studiesStartDate}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
