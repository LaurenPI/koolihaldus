"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search } from "lucide-react"
import { StudentJourneyMap } from "@/components/student-journey/journey-map"
import { StudentJourneyTimeline } from "@/components/student-journey/journey-timeline"

// Näidisandmed õpilaste kohta
const students = [
  {
    id: "STU2025001",
    name: "John Smith",
    email: "john.smith@example.com",
    gradeLevel: "10. klass",
    enrollmentDate: "2023-08-15",
    avatar: "/placeholder.svg?height=40&width=40",
    journeyStage: "Vastuvõetud",
    completionPercentage: 85,
  },
  {
    id: "STU2025002",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    gradeLevel: "11. klass",
    enrollmentDate: "2023-08-10",
    avatar: "/placeholder.svg?height=40&width=40",
    journeyStage: "Dokumentide kontrollimine",
    completionPercentage: 60,
  },
]

export default function StudentJourneyPage() {
  const [selectedStudent, setSelectedStudent] = useState(students[0])

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Õpilase teekonna kaardistamine</h1>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Otsi õpilasi..." className="w-full rounded-md pl-8 md:w-[300px]" />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="text-base font-medium">Vali õpilane</CardTitle>
              <CardDescription>Vaata üksikasjalikku teekonna teavet</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {students.map((student) => (
                <div
                  key={student.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                    selectedStudent.id === student.id ? "border-primary bg-primary/5" : ""
                  }`}
                  onClick={() => setSelectedStudent(student)}
                >
                  <Avatar>
                    <AvatarImage src={student.avatar} alt={student.name} />
                    <AvatarFallback>
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{student.name}</div>
                    <div className="text-xs text-muted-foreground">{student.id}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="md:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedStudent.name} teekond</CardTitle>
                    <CardDescription>
                      Praegune etapp: <Badge>{selectedStudent.journeyStage}</Badge>
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">Täitmine</div>
                    <div className="text-2xl font-bold">{selectedStudent.completionPercentage}%</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="map">
                  <TabsList className="mb-4">
                    <TabsTrigger value="map">Teekonna kaart</TabsTrigger>
                    <TabsTrigger value="timeline">Ajatelg</TabsTrigger>
                  </TabsList>
                  <TabsContent value="map">
                    <StudentJourneyMap student={selectedStudent} />
                  </TabsContent>
                  <TabsContent value="timeline">
                    <StudentJourneyTimeline student={selectedStudent} />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
