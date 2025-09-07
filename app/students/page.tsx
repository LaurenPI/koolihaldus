"use client"

import { useState, useEffect } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Filter, Pencil, Plus, Search, Trash2 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useRouter } from "next/navigation"
import { Label } from "@/components/ui/label"

// Näidisandmed õpilaste jaoks
const initialStudents = [
  {
    id: "STU2025001",
    name: "Mari Maasikas",
    firstName: "Mari",
    lastName: "Maasikas",
    email: "mari.maasikas@gmail.com",
    personalId: "50705152743",
    documentStatus: "Valmis",
    gradeLevel: "8. klass",
    classLetter: "A",
    enrollmentDate: "2023-08-15",
    studiesStartDate: "2023-09-01",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 3,
    isRepeatingClass: false,
    dateOfBirth: "2007-05-15",
    phone: "+372 5551 2345",
    address: "Pikk 5, Tallinn",
    parentName: "Mart Maasikas",
    parentEmail: "mart.maasikas@gmail.com",
    parentPhone: "+372 5552 3456",
    additionalInfo: "Osaleb matemaatikaolümpiaadil, saavutas 3. koha.",
  },
  {
    id: "STU2025002",
    name: "Jaan Jõesaar",
    firstName: "Jaan",
    lastName: "Jõesaar",
    email: "jaan.joesaar@gmail.com",
    personalId: "50708212742",
    documentStatus: "Ootel",
    gradeLevel: "7. klass",
    classLetter: "B",
    enrollmentDate: "-",
    studiesStartDate: "-",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 2,
    isRepeatingClass: false,
    dateOfBirth: "2007-08-21",
    phone: "+372 5553 4567",
    address: "Lai 12, Tallinn",
    parentName: "Jana Jõesaar",
    parentEmail: "jana.joesaar@gmail.com",
    parentPhone: "+372 5554 5678",
    additionalInfo: "Tugev huvi keelte ja kirjanduse vastu. Osaleb koorilaulus.",
  },
  {
    id: "STU2025003",
    name: "Kadri Kask",
    firstName: "Kadri",
    lastName: "Kask",
    email: "kadri.kask@gmail.com",
    personalId: "50702102741",
    documentStatus: "Puudulik",
    gradeLevel: "9. klass",
    classLetter: "C",
    enrollmentDate: "-",
    studiesStartDate: "-",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 1,
    isRepeatingClass: true,
    dateOfBirth: "2007-02-10",
    phone: "+372 5555 6789",
    address: "Männi 3, Tallinn",
    parentName: "Kalle Kask",
    parentEmail: "kalle.kask@gmail.com",
    parentPhone: "+372 5556 7890",
    additionalInfo: "Tugev huvi disaini vastu. Osaleb kunstiringis.",
  },
  {
    id: "STU2025004",
    name: "Toomas Tamm",
    firstName: "Toomas",
    lastName: "Tamm",
    email: "toomas.tamm@gmail.com",
    personalId: "50711052740",
    documentStatus: "Valmis",
    gradeLevel: "6. klass",
    classLetter: "V",
    enrollmentDate: "2023-07-25",
    studiesStartDate: "2023-09-01",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 4,
    isRepeatingClass: false,
    dateOfBirth: "2007-11-05",
    phone: "+372 5557 8901",
    address: "Kase 8, Tallinn",
    parentName: "Tiina Tamm",
    parentEmail: "tiina.tamm@gmail.com",
    parentPhone: "+372 5558 9012",
    additionalInfo: "Tugev matemaatikas, osaleb robootikaringis.",
  },
  {
    id: "STU2025005",
    name: "Liisa Lepp",
    firstName: "Liisa",
    lastName: "Lepp",
    email: "liisa.lepp@gmail.com",
    personalId: "50709122745",
    documentStatus: "Ootel",
    gradeLevel: "5. klass",
    classLetter: "S",
    enrollmentDate: "-",
    studiesStartDate: "-",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 2,
    isRepeatingClass: false,
    dateOfBirth: "2007-09-12",
    phone: "+372 5559 0123",
    address: "Tamme 10, Tallinn",
    parentName: "Lembit Lepp",
    parentEmail: "lembit.lepp@gmail.com",
    parentPhone: "+372 5560 1234",
    additionalInfo: "Huvitatud loodusainetest. Osaleb loodusringis.",
  },
  {
    id: "STU2025006",
    name: "Andres Kuusk",
    firstName: "Andres",
    lastName: "Kuusk",
    email: "andres.kuusk@gmail.com",
    personalId: "38111111234",
    documentStatus: "Ootel",
    gradeLevel: "4. klass",
    classLetter: "A",
    enrollmentDate: "-",
    studiesStartDate: "-",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 1,
    isRepeatingClass: false,
    dateOfBirth: "2006-11-11",
    phone: "+372 5561 2345",
    address: "Pärna 15, Tallinn",
    parentName: "Anne Kuusk",
    parentEmail: "anne.kuusk@gmail.com",
    parentPhone: "+372 5562 3456",
    additionalInfo: "Aktiivne spordis, eriti jalgpallis.",
  },
  {
    id: "STU2025007",
    name: "Joonas Pärn",
    firstName: "Joonas",
    lastName: "Pärn",
    email: "joonas.parn@gmail.com",
    personalId: "39605051234",
    documentStatus: "Puudulik",
    gradeLevel: "6. klass",
    classLetter: "B",
    enrollmentDate: "-",
    studiesStartDate: "-",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 0,
    isRepeatingClass: true,
    dateOfBirth: "2009-05-05",
    phone: "+372 5563 4567",
    address: "Kuuse 20, Tallinn",
    parentName: "Jaak Pärn",
    parentEmail: "jaak.parn@gmail.com",
    parentPhone: "+372 5564 5678",
    additionalInfo: "Vajab tuge matemaatikas. Tugev muusikas.",
  },
  // Lisame rohkem õpilasi, et pagination oleks nähtav
  {
    id: "STU2025008",
    name: "Liisa Kask",
    firstName: "Liisa",
    lastName: "Kask",
    email: "liisa.kask@gmail.com",
    personalId: "49207071234",
    documentStatus: "Valmis",
    gradeLevel: "5. klass",
    classLetter: "A",
    enrollmentDate: "2023-08-10",
    studiesStartDate: "2023-09-01",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 4,
    isRepeatingClass: false,
    dateOfBirth: "2010-07-07",
    phone: "+372 5565 6789",
    address: "Lepa 25, Tallinn",
    parentName: "Lembit Kask",
    parentEmail: "lembit.kask@gmail.com",
    parentPhone: "+372 5566 7890",
    additionalInfo: "Mängib klaverit ja viiulit. Osaleb kooris ja orkestris.",
  },
  {
    id: "STU2025009",
    name: "Mart Mets",
    firstName: "Mart",
    lastName: "Mets",
    email: "mart.mets@gmail.com",
    personalId: "38909091234",
    documentStatus: "Valmis",
    gradeLevel: "7. klass",
    classLetter: "C",
    enrollmentDate: "2023-07-30",
    studiesStartDate: "2023-09-01",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 3,
    isRepeatingClass: false,
    dateOfBirth: "2008-09-09",
    phone: "+372 5567 8901",
    address: "Saare 30, Tallinn",
    parentName: "Malle Mets",
    parentEmail: "malle.mets@gmail.com",
    parentPhone: "+372 5568 9012",
    additionalInfo: "Huvitatud ajaloost ja geograafiast. Osaleb mälumänguringis.",
  },
  {
    id: "STU2025010",
    name: "Kadri Lepp",
    firstName: "Kadri",
    lastName: "Lepp",
    email: "kadri.lepp@gmail.com",
    personalId: "49010101234",
    documentStatus: "Ootel",
    gradeLevel: "8. klass",
    classLetter: "B",
    enrollmentDate: "-",
    studiesStartDate: "-",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 2,
    isRepeatingClass: false,
    dateOfBirth: "2007-10-10",
    phone: "+372 5569 0123",
    address: "Kaasiku 35, Tallinn",
    parentName: "Kalev Lepp",
    parentEmail: "kalev.lepp@gmail.com",
    parentPhone: "+372 5570 1234",
    additionalInfo: "Tugev keeltes. Osaleb keelteringis.",
  },
  {
    id: "STU2025011",
    name: "Andres Kuusk",
    firstName: "Andres",
    lastName: "Kuusk",
    email: "andres.kuusk@gmail.com",
    personalId: "38111111234",
    documentStatus: "Puudulik",
    gradeLevel: "9. klass",
    classLetter: "A",
    enrollmentDate: "-",
    studiesStartDate: "-",
    avatar: "/placeholder.svg?height=32&width=32",
    admissionProgress: 1,
    isRepeatingClass: true,
    dateOfBirth: "2006-11-11",
    phone: "+372 5571 2345",
    address: "Männiku 40, Tallinn",
    parentName: "Anne Kuusk",
    parentEmail: "anne.kuusk@gmail.com",
    parentPhone: "+372 5572 3456",
    additionalInfo: "Huvitatud IT-st ja programmeerimisest. Osaleb IT-ringis.",
  },
]

export default function StudentsPage() {
  const [students, setStudents] = useState(initialStudents)
  const [studentToDelete, setStudentToDelete] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [newSearchTerm, setNewSearchTerm] = useState("")
  const router = useRouter()

  // Lehekülje vahetuse olekumuutujad
  const [currentPage, setCurrentPage] = useState(1)
  const [newCurrentPage, setNewCurrentPage] = useState(1)
  const itemsPerPage = 5 // Õpilaste arv ühel leheküljel

  // Kontrollime, kas localStorage'is on salvestatud õpilasi
  useEffect(() => {
    try {
      const storedStudentsJSON = localStorage.getItem("students")
      if (storedStudentsJSON) {
        const storedStudents = JSON.parse(storedStudentsJSON)
        if (Array.isArray(storedStudents) && storedStudents.length > 0) {
          // Kombineerime salvestatud õpilased olemasolevate õpilastega
          // Vältides duplikaate ID põhjal
          const existingIds = new Set(students.map((s) => s.id))
          const newStudents = storedStudents.filter((s) => !existingIds.has(s.id))

          if (newStudents.length > 0) {
            setStudents((prev) => [...prev, ...newStudents])
          }
        }
      }
    } catch (error) {
      console.error("Viga salvestatud õpilaste laadimisel:", error)
    }
  }, [])

  // Filtreerime "Uued õpilased" vahekaardi jaoks õpilased, kelle dokumentide staatus on "Ootel" või student.documentStatus === "Puudulik"
  const newStudents = students.filter(
    (student) => student.documentStatus === "Ootel" || student.documentStatus === "Puudulik",
  )

  // Lisan uued olekumuutujad filtreerimiseks
  const [showFilterDialog, setShowFilterDialog] = useState(false)
  const [enrollmentDateFilter, setEnrollmentDateFilter] = useState<string | null>(null)
  const [studiesStartDateFilter, setStudiesStartDateFilter] = useState<string | null>(null)

  // Lisan filtreerimisfunktsiooni
  const applyFilters = (students: any[]) => {
    let result = [...students]

    // Filtreeri vastuvõtu kuupäeva järgi
    if (enrollmentDateFilter) {
      result = result.filter(
        (student) =>
          student.enrollmentDate !== "-" && new Date(student.enrollmentDate) >= new Date(enrollmentDateFilter),
      )
    }

    // Filtreeri õpingute alguskuupäeva järgi
    if (studiesStartDateFilter) {
      result = result.filter(
        (student) =>
          student.studiesStartDate &&
          student.studiesStartDate !== "-" &&
          new Date(student.studiesStartDate) >= new Date(studiesStartDateFilter),
      )
    }

    return result
  }

  const handleDeleteStudent = () => {
    if (studentToDelete) {
      // Päris rakenduses kustutaks see andmebaasist
      setStudents(students.filter((student) => student.id !== studentToDelete))
      setStudentToDelete(null)
    }
  }

  // Muuda handleViewStudent funktsiooni, et see salvestaks õpilase andmed localStorage'i enne navigeerimist

  const handleViewStudent = (id: string) => {
    // Leia õpilane ID järgi
    const student = students.find((s) => s.id === id)

    // Kui õpilane leiti, salvesta see localStorage'i
    if (student) {
      localStorage.setItem(`student_${id}`, JSON.stringify(student))
    }

    // Suuna kasutaja detailvaate lehele
    router.push(`/student-detail/${id}`)
  }

  const handleEditStudent = (id: string) => {
    router.push(`/students/edit/${id}`)
  }

  const handleAddStudent = () => {
    router.push("/students/add")
  }

  // Filtreerimise nupu käitleja
  const handleFilterClick = () => {
    setShowFilterDialog(true)
  }

  // Filtrite rakendamise funktsioon
  const handleApplyFilters = () => {
    setShowFilterDialog(false)
    setCurrentPage(1) // Lähtesta lehekülg filtrite rakendamisel
    setNewCurrentPage(1)
  }

  // Filtrite lähtestamise funktsioon
  const handleResetFilters = () => {
    setEnrollmentDateFilter(null)
    setStudiesStartDateFilter(null)
    setShowFilterDialog(false)
    setCurrentPage(1)
    setNewCurrentPage(1)
  }

  // Filtreerime õpilased otsinguterminiga
  const filteredStudents = applyFilters(
    students.filter(
      (student) =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  )

  const filteredNewStudents = applyFilters(
    newStudents.filter(
      (student) =>
        student.name.toLowerCase().includes(newSearchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(newSearchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(newSearchTerm.toLowerCase()) ||
        student.gradeLevel.toLowerCase().includes(newSearchTerm.toLowerCase()),
    ),
  )

  // Arvutame lehekülje vahetuse jaoks vajalikud andmed
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)
  const newTotalPages = Math.ceil(filteredNewStudents.length / itemsPerPage)

  // Lõikame õpilaste massiivi vastavalt praegusele leheküljele
  const paginatedStudents = filteredStudents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const paginatedNewStudents = filteredNewStudents.slice(
    (newCurrentPage - 1) * itemsPerPage,
    newCurrentPage * itemsPerPage,
  )

  // Kui otsingutermin muutub, lähtestame lehekülje
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  useEffect(() => {
    setNewCurrentPage(1)
  }, [newSearchTerm])

  // Lehekülje vahetuse funktsioonid
  const goToPage = (page: number) => {
    setCurrentPage(page)
  }

  const goToNewPage = (page: number) => {
    setNewCurrentPage(page)
  }

  // Genereerime lehekülje numbrid
  const generatePageNumbers = (currentPage: number, totalPages: number) => {
    const pageNumbers = []
    const maxVisiblePages = 3

    if (totalPages <= maxVisiblePages) {
      // Kui lehekülgi on vähe, näitame kõiki
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i)
      }
    } else {
      // Muidu näitame praegust lehekülge ja selle ümbruses olevaid
      let startPage = Math.max(1, currentPage - 1)
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

      if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1)
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i)
      }
    }

    return pageNumbers
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Õpilased</h1>
          <Button onClick={handleAddStudent}>
            <Plus className="mr-2 h-4 w-4" /> Lisa õpilane
          </Button>
        </div>

        <Tabs defaultValue="all">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList>
              <TabsTrigger value="all">Kõik õpilased</TabsTrigger>
              <TabsTrigger value="new">Uued õpilased</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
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
              <Button variant="outline" size="icon" onClick={handleFilterClick}>
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <TabsContent value="all" className="mt-4">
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
                    {paginatedStudents.map((student) => (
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
                              <div
                                className="cursor-pointer hover:text-primary"
                                onClick={() => handleViewStudent(student.id)}
                              >
                                <div className="text-sm text-gray-600">{student.firstName}</div>
                                <div className="font-semibold">{student.lastName}</div>
                              </div>
                              <div className="text-sm text-muted-foreground">{student.personalId}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-full max-w-24 rounded-full bg-gray-200">
                              <div
                                className={`h-2 rounded-full ${
                                  student.admissionProgress >= 3
                                    ? "bg-green-600"
                                    : student.admissionProgress >= 2
                                      ? "bg-amber-500"
                                      : "bg-red-600"
                                }`}
                                style={{ width: `${(Math.min(student.admissionProgress, 3) / 3) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium">{Math.min(student.admissionProgress, 3)}/3</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Badge
                              gradeNumber={student.gradeLevel?.replace(". klass", "") || student.grade}
                              gradeLetter={student.classLetter || "-"}
                              variant="grade"
                            />
                            {student.isRepeatingClass && (
                              <Badge variant="outline" className="bg-purple-100 text-purple-800">
                                Kordav
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {student.documentStatus === "Valmis" ? (
                            student.enrollmentDate
                          ) : (
                            <Badge variant="outline" className="bg-amber-100 text-amber-800">
                              Ootel
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {student.studiesStartDate !== "-" ? (
                            student.studiesStartDate
                          ) : (
                            <Badge
                              variant="outline"
                              className="bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium"
                            >
                              Määramata
                            </Badge>
                          )}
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
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-red-500"
                                  onClick={() => setStudentToDelete(student.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Kas olete kindel?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Seda toimingut ei saa tagasi võtta. See kustutab jäädavalt õpilase andmed ja kõik
                                    seotud dokumendid.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel onClick={() => setStudentToDelete(null)}>
                                    Tühista
                                  </AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={handleDeleteStudent}
                                    className="bg-red-500 hover:bg-red-600"
                                  >
                                    Kustuta
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between border-t px-4 py-2">
                  <div className="text-sm text-muted-foreground">
                    Näitan {(currentPage - 1) * itemsPerPage + 1} kuni{" "}
                    {Math.min(currentPage * itemsPerPage, filteredStudents.length)} kirjet {filteredStudents.length}-st
                  </div>
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => goToPage(Math.max(1, currentPage - 1))}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>

                      {generatePageNumbers(currentPage, totalPages).map((page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => goToPage(page)}
                            isActive={currentPage === page}
                            className="cursor-pointer"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}

                      {totalPages > 3 && currentPage < totalPages - 1 && (
                        <PaginationItem>
                          <PaginationEllipsis />
                        </PaginationItem>
                      )}

                      <PaginationItem>
                        <PaginationNext
                          onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="new" className="mt-4">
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
                    {paginatedNewStudents.map((student) => (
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
                              <div
                                className="cursor-pointer hover:text-primary"
                                onClick={() => handleViewStudent(student.id)}
                              >
                                <div className="text-sm text-gray-600">{student.firstName}</div>
                                <div className="font-semibold">{student.lastName}</div>
                              </div>
                              <div className="text-sm text-muted-foreground">{student.personalId}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-full max-w-24 rounded-full bg-gray-200">
                              <div
                                className={`h-2 rounded-full ${
                                  student.admissionProgress >= 3
                                    ? "bg-green-600"
                                    : student.admissionProgress >= 2
                                      ? "bg-amber-500"
                                      : "bg-red-600"
                                }`}
                                style={{ width: `${(Math.min(student.admissionProgress, 3) / 3) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium">{Math.min(student.admissionProgress, 3)}/3</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Badge
                              gradeNumber={student.gradeLevel?.replace(". klass", "") || student.grade}
                              gradeLetter={student.classLetter || "-"}
                              variant="grade"
                            />
                            {student.isRepeatingClass && (
                              <Badge variant="outline" className="bg-purple-100 text-purple-800">
                                Kordav
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {student.documentStatus === "Valmis" ? (
                            student.enrollmentDate
                          ) : (
                            <Badge variant="outline" className="bg-amber-100 text-amber-800">
                              Ootel
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {student.studiesStartDate !== "-" ? (
                            student.studiesStartDate
                          ) : (
                            <Badge
                              variant="outline"
                              className="bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium"
                            >
                              Määramata
                            </Badge>
                          )}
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
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-red-500"
                                  onClick={() => setStudentToDelete(student.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Kas olete kindel?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Seda toimingut ei saa tagasi võtta. See kustutab jäädavalt õpilase andmed ja kõik
                                    seotud dokumendid.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel onClick={() => setStudentToDelete(null)}>
                                    Tühista
                                  </AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={handleDeleteStudent}
                                    className="bg-red-500 hover:bg-red-600"
                                  >
                                    Kustuta
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="flex items-center justify-between border-t px-4 py-2">
                  <div className="text-sm text-muted-foreground">
                    Näitan {(newCurrentPage - 1) * itemsPerPage + 1} kuni{" "}
                    {Math.min(newCurrentPage * itemsPerPage, filteredNewStudents.length)} kirjet{" "}
                    {filteredNewStudents.length}-st
                  </div>
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => goToNewPage(Math.max(1, newCurrentPage - 1))}
                          className={newCurrentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>

                      {generatePageNumbers(newCurrentPage, newTotalPages).map((page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => goToNewPage(page)}
                            isActive={newCurrentPage === page}
                            className="cursor-pointer"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}

                      {newTotalPages > 3 && newCurrentPage < newTotalPages - 1 && (
                        <PaginationItem>
                          <PaginationEllipsis />
                        </PaginationItem>
                      )}

                      <PaginationItem>
                        <PaginationNext
                          onClick={() => goToNewPage(Math.min(newTotalPages, newCurrentPage + 1))}
                          className={
                            newCurrentPage === newTotalPages ? "pointer-events-none opacity-50" : "cursor-pointer"
                          }
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      {/* Filtreerimise dialoog */}
      {showFilterDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-background p-6 shadow-lg">
            <h3 className="mb-4 text-lg font-medium">Filtreeri õpilasi</h3>

            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="enrollmentDate">Vastuvõtu kuupäev alates</Label>
                <Input
                  id="enrollmentDate"
                  type="date"
                  value={enrollmentDateFilter || ""}
                  onChange={(e) => setEnrollmentDateFilter(e.target.value || null)}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="studiesStartDate">Õpingute alguskuupäev alates</Label>
                <Input
                  id="studiesStartDate"
                  type="date"
                  value={studiesStartDateFilter || ""}
                  onChange={(e) => setStudiesStartDateFilter(e.target.value || null)}
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <Button variant="outline" onClick={handleResetFilters}>
                Lähtesta
              </Button>
              <Button onClick={handleApplyFilters}>Rakenda</Button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  )
}
