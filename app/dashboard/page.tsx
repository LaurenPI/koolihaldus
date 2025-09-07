"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Calendar, FileCheck, Filter, Pencil, Search } from "lucide-react"
import { EnrollmentTrend } from "@/components/dashboard/enrollment-trend"
import { DocumentCompletionDonut } from "@/components/dashboard/document-completion-donut"
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"

// Näidisandmed juhtpaneeli jaoks
const initialRecentStudents = [
  {
    id: "STU2025001",
    name: "Mari Maasikas",
    firstName: "Mari",
    lastName: "Maasikas",
    email: "mari.maasikas@gmail.com",
    documentStatus: "Täielik",
    gradeLevel: "8. klass",
    completionRate: 100,
    avatar: "/placeholder.svg?height=32&width=32",
    personalId: "50705152743",
    admissionProgress: 3,
    classLetter: "A",
    studiesStartDate: "01.09.2025",
    enrollmentDate: "15.03.2025",
  },
  {
    id: "STU2025002",
    name: "Jaan Jõesaar",
    firstName: "Jaan",
    lastName: "Jõesaar",
    email: "jaan.joesaar@gmail.com",
    documentStatus: "Ootel",
    gradeLevel: "7. klass",
    completionRate: 75,
    avatar: "/placeholder.svg?height=32&width=32",
    personalId: "50708212742",
    admissionProgress: 2,
    classLetter: "B",
    studiesStartDate: "01.09.2025",
    enrollmentDate: "20.03.2025",
  },
]

// Õpilased, kes vajavad tähelepanu
const studentsNeedingAttention = [
  {
    id: "STU2025003",
    name: "Kadri Kask",
    firstName: "Kadri",
    lastName: "Kask",
    email: "kadri.kask@gmail.com",
    documentStatus: "Puudulik",
    gradeLevel: "9. klass",
    completionRate: 30,
    avatar: "/placeholder.svg?height=32&width=32",
    issue: "Puuduvad olulised dokumendid",
    personalId: "50702102741",
    admissionProgress: 1,
    classLetter: "C",
    studiesStartDate: "01.09.2025",
    enrollmentDate: null,
  },
  {
    id: "STU2025004",
    name: "Toomas Tamm",
    firstName: "Toomas",
    lastName: "Tamm",
    email: "toomas.tamm@gmail.com",
    documentStatus: "Ootel",
    gradeLevel: "6. klass",
    completionRate: 60,
    avatar: "/placeholder.svg?height=32&width=32",
    issue: "Loovtöö tähtaeg läheneb",
    personalId: "50711052740",
    admissionProgress: 2,
    classLetter: "V",
    studiesStartDate: "01.09.2025",
    enrollmentDate: "10.03.2025",
  },
  {
    id: "STU2025005",
    name: "Liisa Lepp",
    firstName: "Liisa",
    lastName: "Lepp",
    email: "liisa.lepp@gmail.com",
    documentStatus: "Ootel",
    gradeLevel: "5. klass",
    completionRate: 45,
    avatar: "/placeholder.svg?height=32&width=32",
    issue: "Puuduv lapsevanema kontakt",
    personalId: "50709122745",
    admissionProgress: 2,
    classLetter: "S",
    studiesStartDate: "01.09.2025",
    enrollmentDate: "25.03.2025",
  },
]

// Vastuvõetud õpilased
const acceptedStudents = [
  {
    id: "STU2025006",
    name: "Andres Kuusk",
    firstName: "Andres",
    lastName: "Kuusk",
    email: "andres.kuusk@gmail.com",
    documentStatus: "Täielik",
    gradeLevel: "4. klass",
    completionRate: 100,
    avatar: "/placeholder.svg?height=32&width=32",
    acceptedDate: "15.03.2025",
    personalId: "38111111234",
    admissionProgress: 3,
    classLetter: "A",
    studiesStartDate: "01.09.2025",
    enrollmentDate: "15.03.2025",
  },
  {
    id: "STU2025007",
    name: "Joonas Pärn",
    firstName: "Joonas",
    lastName: "Pärn",
    email: "joonas.parn@gmail.com",
    documentStatus: "Täielik",
    gradeLevel: "6. klass",
    completionRate: 95,
    avatar: "/placeholder.svg?height=32&width=32",
    acceptedDate: "12.03.2025",
    personalId: "39605051234",
    admissionProgress: 3,
    classLetter: "B",
    studiesStartDate: "01.09.2025",
    enrollmentDate: "12.03.2025",
  },
  {
    id: "STU2025008",
    name: "Liisa Kask",
    firstName: "Liisa",
    lastName: "Kask",
    email: "liisa.kask@gmail.com",
    documentStatus: "Ootel",
    gradeLevel: "5. klass",
    completionRate: 85,
    avatar: "/placeholder.svg?height=32&width=32",
    acceptedDate: "10.03.2025",
    personalId: "49207071234",
    admissionProgress: 2,
    classLetter: "A",
    studiesStartDate: "01.09.2025",
    enrollmentDate: "10.03.2025",
  },
]

export default function DashboardPage() {
  const [recentStudents, setRecentStudents] = useState(initialRecentStudents)
  const [studentToDelete, setStudentToDelete] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentDate, setCurrentDate] = useState(new Date())

  // Lisan olekumuutujad iga tabi jaoks
  const [attentionSearchTerm, setAttentionSearchTerm] = useState("")
  const [acceptedSearchTerm, setAcceptedSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(5)

  const filteredStudents = recentStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Arvutan, milliseid andmeid kuvada vastavalt praegusele leheküljele
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredStudents.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)

  // Arvutame õpilaste arvu staatuse järgi
  const acceptedCount = [...initialRecentStudents, ...acceptedStudents].filter(
    (student) => student.documentStatus === "Täielik",
  ).length

  const pendingCount = [...initialRecentStudents, ...studentsNeedingAttention, ...acceptedStudents].filter(
    (student) => student.documentStatus === "Ootel" || student.documentStatus === "Puudulik",
  ).length

  // Dünaamiline statistika
  const stats = [
    {
      title: "Vastuvõetud õpilased",
      value: acceptedCount.toString(),
      trend: acceptedCount > 0 ? `+${Math.min(acceptedCount, 5)}` : "0",
      trendUp: acceptedCount > 0,
      icon: <FileCheck className="h-5 w-5" />,
    },
    {
      title: "Ootel õpilased",
      value: pendingCount.toString(),
      trend: pendingCount > 0 ? `-${Math.min(pendingCount, 3)}` : "0",
      trendUp: false,
      icon: <AlertTriangle className="h-5 w-5" />,
    },
  ]

  const router = useRouter()

  const formatMonth = (date: Date) => {
    const months = [
      "jaanuar",
      "veebruar",
      "märts",
      "aprill",
      "mai",
      "juuni",
      "juuli",
      "august",
      "september",
      "oktoober",
      "november",
      "detsember",
    ]
    return `${months[date.getMonth()]} ${date.getFullYear()}`
  }

  const formatEstonianDate = (dateString: string) => {
    if (!dateString || dateString === "-" || dateString === "Määramata") return dateString

    const date = new Date(dateString)

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "Määramata"
    }

    const day = date.getDate().toString().padStart(2, "0")
    const month = (date.getMonth() + 1).toString().padStart(2, "0")
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  }

  const handlePreviousMonth = () => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() - 1)
    setCurrentDate(newDate)
  }

  const handleNextMonth = () => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() + 1)
    setCurrentDate(newDate)
  }

  const handleDeleteStudent = () => {
    if (studentToDelete) {
      // In a real app, this would delete from the backend
      setRecentStudents(recentStudents.filter((student) => student.id !== studentToDelete))
      setStudentToDelete(null)
    }
  }

  const handleViewStudent = (id: string) => {
    router.push(`/student-detail/${id}`)
  }

  const handleEditStudent = (id: string) => {
    // In a real app, this would navigate to an edit page or open a modal
    alert(`Muudan õpilase andmeid: ${id}`)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  // Lisan filtreerimisfunktsioonid
  const filteredAttentionStudents = studentsNeedingAttention.filter(
    (student) =>
      student.name.toLowerCase().includes(attentionSearchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(attentionSearchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(attentionSearchTerm.toLowerCase()) ||
      student.issue.toLowerCase().includes(attentionSearchTerm.toLowerCase()),
  )

  const filteredAcceptedStudents = acceptedStudents
    .filter(
      (student) =>
        student.name.toLowerCase().includes(acceptedSearchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(acceptedSearchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(acceptedSearchTerm.toLowerCase()) ||
        student.gradeLevel.toLowerCase().includes(acceptedSearchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      const dateA = new Date(a.acceptedDate || a.enrollmentDate || "1900-01-01")
      const dateB = new Date(b.acceptedDate || b.enrollmentDate || "1900-01-01")
      return dateB.getTime() - dateA.getTime() // Hiljutised esmalt
    })

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Ülevaade</h1>
          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm">
                  <Calendar className="mr-2 h-4 w-4" /> {formatMonth(currentDate)}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <CalendarComponent
                  mode="single"
                  selected={currentDate}
                  onSelect={(date) => {
                    if (date) {
                      setCurrentDate(date)
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {stats.map((stat) => (
            <Card key={stat.title} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-2xl font-bold">{stat.value}</h3>
                    </div>
                  </div>
                </div>
                <div className={`h-1 w-full ${stat.trendUp ? "bg-green-600" : "bg-red-600"}`}></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Dokumentide täitmine</CardTitle>
            </CardHeader>
            <CardContent>
              <DocumentCompletionDonut
                students={[...initialRecentStudents, ...studentsNeedingAttention, ...acceptedStudents]}
              />
            </CardContent>
          </Card>

          <Card className="md:col-span-1 lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Vastuvõtu trend</CardTitle>
            </CardHeader>
            <CardContent>
              <EnrollmentTrend
                students={[...initialRecentStudents, ...studentsNeedingAttention, ...acceptedStudents]}
              />
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-6 md:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Uued õpilased</h2>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Otsi õpilasi..."
                  className="w-full rounded-md pl-8 md:w-[300px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <Tabs defaultValue="attention">
              <TabsList>
                <TabsTrigger value="attention">Vajavad tähelepanu</TabsTrigger>
                <TabsTrigger value="new">Viimati vastuvõetud</TabsTrigger>
              </TabsList>
              <TabsContent value="attention">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Otsi õpilasi..."
                      className="w-full rounded-md pl-8 md:w-[300px]"
                      value={attentionSearchTerm}
                      onChange={(e) => setAttentionSearchTerm(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ÕPILANE</TableHead>
                          <TableHead>PROTSESS</TableHead>
                          <TableHead>KLASS</TableHead>
                          <TableHead>VASTUVÕTU KUUPÄEV</TableHead>
                          <TableHead>ÕPINGUTE ALGUSKUUPÄEV</TableHead>
                          <TableHead>PROBLEEM</TableHead>
                          <TableHead>TEGEVUSED</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredAttentionStudents.map((student) => (
                          <TableRow key={student.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={student.avatar || "/placeholder.svg"} alt={student.name} />
                                  <AvatarFallback>
                                    {student.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <Link
                                    href={`/student-detail/${student.id}`}
                                    className="hover:text-primary cursor-pointer"
                                  >
                                    <div className="text-sm text-gray-600">{student.firstName}</div>
                                    <div className="font-semibold">{student.lastName}</div>
                                  </Link>
                                  <div className="text-sm text-muted-foreground">
                                    {student.personalId || "Isikukood puudub"}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="h-2 w-full max-w-24 rounded-full bg-gray-200">
                                  <div
                                    className={`h-2 rounded-full ${
                                      (student.admissionProgress || 0) === 3
                                        ? "bg-green-600"
                                        : (student.admissionProgress || 0) >= 2
                                          ? "bg-amber-500"
                                          : "bg-red-600"
                                    }`}
                                    style={{ width: `${((student.admissionProgress || 0) / 3) * 100}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs font-medium">{student.admissionProgress || 0}/3</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <Badge
                                  gradeNumber={student.gradeLevel?.split(".")[0] || "-"}
                                  gradeLetter={student.classLetter || "-"}
                                  variant="grade"
                                />
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium"
                              >
                                Määramata
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium"
                              >
                                Määramata
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-red-600">{student.issue}</span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleViewStudent(student.id)}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="new">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Otsi õpilasi..."
                      className="w-full rounded-md pl-8 md:w-[300px]"
                      value={acceptedSearchTerm}
                      onChange={(e) => setAcceptedSearchTerm(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ÕPILANE</TableHead>
                          <TableHead>PROTSESS</TableHead>
                          <TableHead>KLASS</TableHead>
                          <TableHead>VASTUVÕTU KUUPÄEV</TableHead>
                          <TableHead>ÕPINGUTE ALGUSKUUPÄEV</TableHead>
                          <TableHead>TEGEVUSED</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredAcceptedStudents.map((student) => (
                          <TableRow key={student.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage src={student.avatar || "/placeholder.svg"} alt={student.name} />
                                  <AvatarFallback>
                                    {student.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <Link
                                    href={`/student-detail/${student.id}`}
                                    className="hover:text-primary cursor-pointer"
                                  >
                                    <div className="text-sm text-gray-600">{student.firstName}</div>
                                    <div className="font-semibold">{student.lastName}</div>
                                  </Link>
                                  <div className="text-sm text-muted-foreground">
                                    {student.personalId || "Isikukood puudub"}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="h-2 w-full max-w-24 rounded-full bg-gray-200">
                                  <div
                                    className={`h-2 rounded-full ${
                                      (student.admissionProgress || 0) === 3
                                        ? "bg-green-600"
                                        : (student.admissionProgress || 0) >= 2
                                          ? "bg-amber-500"
                                          : "bg-red-600"
                                    }`}
                                    style={{ width: `${((student.admissionProgress || 0) / 3) * 100}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs font-medium">{student.admissionProgress || 0}/3</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <Badge
                                  gradeNumber={student.gradeLevel?.split(".")[0] || "-"}
                                  gradeLetter={student.classLetter || "-"}
                                  variant="grade"
                                />
                              </div>
                            </TableCell>
                            <TableCell>
                              {formatEstonianDate(student.acceptedDate || student.enrollmentDate) || "Määramata"}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className="bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium"
                              >
                                Määramata
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleViewStudent(student.id)}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <UpcomingDeadlines />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
