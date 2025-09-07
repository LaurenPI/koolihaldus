"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronDown, ChevronUp, CheckCircle2, X, Bell, Loader2 } from 'lucide-react'
// Impordi Link komponent
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

interface DetailedViewProps {
  student: any
  openInterviewTab: () => void
}

export function DetailedView({ student, openInterviewTab }: DetailedViewProps) {
  const { toast } = useToast()
  const [isNotifying, setIsNotifying] = useState(false)
  const [hasNotifiedTeacher, setHasNotifiedTeacher] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<string | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [selectedTeacherForConfirm, setSelectedTeacherForConfirm] = useState<any>(null)

  const classTeachers = [
    { id: "teacher1", name: "Mari Kask", class: "9A", email: "mari.kask@tkg.ee" },
    { id: "teacher2", name: "Jaan Tamm", class: "9B", email: "jaan.tamm@tkg.ee" },
    { id: "teacher3", name: "Liisa Mets", class: "9C", email: "liisa.mets@tkg.ee" },
    { id: "teacher4", name: "Peeter Saar", class: "9V", email: "peeter.saar@tkg.ee" },
    { id: "teacher5", name: "Anna Kivi", class: "9S", email: "anna.kivi@tkg.ee" },
  ]

  const handleTeacherSelect = (teacher: any) => {
    setSelectedTeacherForConfirm(teacher)
    setShowConfirmDialog(true)
  }

  const confirmNotifyTeacher = async () => {
    if (!selectedTeacherForConfirm) return

    setShowConfirmDialog(false)
    setIsNotifying(true)
    setSelectedTeacher(selectedTeacherForConfirm.name)

    // Simuleerime API kutset
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setHasNotifiedTeacher(true)
    setIsNotifying(false)

    toast({
      title: "Teavitus saadetud",
      description: `Klassijuhataja ${selectedTeacherForConfirm.name} (${selectedTeacherForConfirm.class}) on teavitatud õpilase ${student.name || student.firstName + " " + student.lastName} vastuvõtust.`,
    })

    setSelectedTeacherForConfirm(null)
  }

  const [expandedSection, setExpandedSection] = useState<string | null>("personal")

  // Funktsioon 11-kohalise isikukoodi genereerimiseks
  const generatePersonalId = (studentId: string) => {
    if (student.personalId && student.personalId.length === 11) {
      return student.personalId
    }

    // Genereerime realistliku isikukoodi õpilase ID põhjal
    const idNumber = Number.parseInt(studentId.replace(/\D/g, "")) || 1
    const year = 2007 + (idNumber % 3) // 2007-2009 (9. klassi õpilased)
    const month = String(1 + (idNumber % 12)).padStart(2, "0")
    const day = String(1 + (idNumber % 28)).padStart(2, "0")
    const century = year >= 2000 ? "5" : "3" // 5 = 2000-2099 poisid, 6 = 2000-2099 tüdrukud
    const yearShort = String(year).slice(-2)
    const sequence = String(100 + (idNumber % 899)).slice(-3)

    return `${century}${yearShort}${month}${day}${sequence}1`
  }

  // Funktsioon isikukoodi valideerimiseks
  const validatePersonalId = (personalId: string) => {
    if (!/^\d{11}$/.test(personalId)) {
      return false
    }

    const weights1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1]
    const weights2 = [3, 4, 5, 6, 7, 8, 9, 1, 2, 3]

    const calculateControlNumber = (weights: number[]) => {
      let sum = 0
      for (let i = 0; i < 10; i++) {
        sum += parseInt(personalId[i]) * weights[i]
      }
      const remainder = sum % 11
      return remainder < 10 ? remainder : null
    }

    let controlNumber = calculateControlNumber(weights1)

    if (controlNumber === null) {
      controlNumber = calculateControlNumber(weights2)
      if (controlNumber !== null) {
        controlNumber = 10 - controlNumber
      } else {
        controlNumber = 0
      }
    }

    return controlNumber === parseInt(personalId[10])
  }

  const personalId = generatePersonalId(student.id)
  const isValidPersonalId = validatePersonalId(personalId)

  // Muudan enrollmentProcess objekti, et see põhineks läbitud sammude arvul
  // Asenda olemasolev totalScore arvutamine järgmisega:
  const enrollmentProcess = {
    documentStatus: {
      complete: student?.documentStatus?.complete || 0,
      pending: student?.documentStatus?.pending || 0,
      missing: student?.documentStatus?.missing || 0,
      total: student?.documentStatus?.total || 8,
    },
    interviewStatus: student?.interviewStatus || "Planeerimata",
    interviewDate: student?.interviewDate || "-",
    applicationStatus: student?.enrollmentDate !== "-" ? "Vastuvõetud" : "Ootel",
    applicationDate: "2023-07-01",
    enrollmentDate: student?.enrollmentDate || "-",
    steps: [
      {
        id: 1,
        name: "Intervjuu läbiviimine",
        status:
          student?.interviewStatus === "Läbi viidud"
            ? "Valmis"
            : student?.interviewStatus === "Planeeritud"
              ? "Ootel"
              : "Puudu",
        date: student?.interviewDate || "-",
        description:
          student?.interviewStatus === "Läbi viidud"
            ? "Intervjuu on läbi viidud"
            : student?.interviewStatus === "Planeeritud"
              ? "Intervjuu on planeeritud"
              : "Intervjuu on planeerimata",
        processor: student?.interviewStatus === "Läbi viidud" ? "Vastuvõtukomisjon" : "-",
        score: 1,
      },
      {
        id: 2,
        name: "Dokumentide esitamine",
        status:
          student?.documentStatus?.complete === student?.documentStatus?.total
            ? "Valmis"
            : student?.documentStatus?.complete > 0
              ? "Ootel"
              : "Puudu",
        date: student?.documentStatus?.complete > 0 ? "2023-07-15" : "-",
        description: `${student?.documentStatus?.complete || 0}/${student?.documentStatus?.total || 8} dokumenti esitatud`,
        processor: "Admin User",
        score: 1,
      },
      {
        id: 3,
        name: "Õppekava valikud",
        status: student?.curriculumChoicesComplete ? "Valmis" : student?.curriculumChoicesPartial ? "Ootel" : "Puudu",
        date: student?.curriculumChoicesDate || "-",
        description: student?.curriculumChoicesComplete
          ? "Kõik õppekava valikud on tehtud"
          : student?.curriculumChoicesPartial
            ? "Osad õppekava valikud on tehtud"
            : "Õppekava valikud on tegemata",
        processor: student?.curriculumChoicesComplete ? "Õppejuht" : "-",
        score: 1,
      },
    ],
  }

  // Muudan totalScore arvutamist, et see põhineks läbitud sammude arvul
  // Asenda olemasolev totalScore arvutamine järgmisega:
  const totalScore = enrollmentProcess.steps.reduce((sum, step) => {
    return sum + (step.status === "Valmis" ? step.score : 0)
  }, 0)

  // Arvutame dokumentide täitmise protsendi
  const documentCompletionPercentage = student?.documentStatus
    ? Math.round((student.documentStatus.complete / student.documentStatus.total) * 100)
    : 0

  // Funktsioon sektsiooni laiendamiseks/kokkupakkimiseks
  const toggleSection = (section: string) => {
    if (expandedSection === section) {
      setExpandedSection(null)
    } else {
      setExpandedSection(section)
    }
  }

  // Muudan calculateStage funktsiooni, et see põhineks läbitud sammude arvul
  // Asenda olemasolev calculateStage funktsioon järgmisega:
  const calculateStage = () => {
    if (totalScore === 3) return { stage: 3, text: "Lõpetatud" }
    if (totalScore === 2) return { stage: 2, text: "Edeneb hästi" }
    if (totalScore === 1) return { stage: 1, text: "Algusjärgus" }
    return { stage: 0, text: "Alustamata" }
  }

  const stage = calculateStage()

  // Arvutame lõpetatud sammude arvu
  const completedSteps = enrollmentProcess.steps.filter((step) => step.status === "Valmis").length
  const totalSteps = enrollmentProcess.steps.length

  // Kontrollime, kas õpilasel on Rajaleidja otsus
  const hasRajaleidjaDecision = student?.rajaleidjaDecision || false

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="space-y-6">
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-medium">Sisseastumisprotsess</h3>
              <span className="text-xl font-bold">{totalScore}/3</span>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-200">
              <div
                className={`h-2 rounded-full ${
                  totalScore === 3 ? "bg-green-600" : totalScore >= 1 ? "bg-amber-500" : "bg-red-600"
                }`}
                style={{ width: `${(totalScore / 3) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {stage.text} - {totalScore} sammu läbitud (intervjuu, dokumendid, õppekava valikud)
            </p>
          </div>

          {/* Õpilase põhiandmed */}
          <div className="rounded-lg border">
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/50"
              onClick={() => toggleSection("personal")}
            >
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-medium">Isikuandmed</h3>
              </div>
              {expandedSection === "personal" ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              )}
            </div>

            {expandedSection === "personal" && (
              <div className="p-4 border-t">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex flex-col items-center md:w-1/3">
                    <Avatar className="h-32 w-32">
                      <AvatarImage
                        src={student.avatar || "/placeholder.svg"}
                        alt={student.name || student.firstName + " " + student.lastName}
                      />
                      <AvatarFallback>
                        {student.name
                          ? student.name
                              .split(" ")
                              .map((n) => n[0])
                          : (student.firstName + " " + student.lastName)
                              .split(" ")
                              .map((n) => n[0])}
                      </AvatarFallback>
                    </Avatar>
                    {/* Muuda õpilase nime kuvamise osa, et see oleks klikatav */}
                    {/* Asenda olemasolev nime kuvamise kood: */}
                    {/* <h2 className="mt-4 text-xl font-bold">
                      {student.name || `${student.firstName} ${student.lastName}`}
                    </h2> */}
                    {/* Uue klikatava versiooniga: */}
                    <Link
                      href={`/students/edit/${student.id}`}
                      className="mt-4 hover:text-primary hover:underline cursor-pointer block text-center"
                    >
                      <span className="text-lg text-gray-600 font-medium">
                        {student.firstName || student.name?.split(" ")[0]}
                      </span>
                      <br />
                      <span className="text-2xl text-gray-900 font-bold">
                        {student.lastName || student.name?.split(" ").slice(1).join(" ")}
                      </span>
                    </Link>
                    <div className="text-center mt-2">
                      <p className="text-xs text-muted-foreground">
                        Isikukood: {personalId}
                      </p>
                    </div>

                    {/* Muudan klassi kuvamist õpilase detailvaates */}
                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                      <Badge
                        gradeNumber={student.gradeLevel?.replace(". klass", "") || student.grade}
                        gradeLetter={student.classLetter || "A"}
                        variant="grade"
                      />
                      {student.isInternational && (
                        <Badge variant="outline" className="bg-purple-100 text-purple-800">
                          Välismaalane
                        </Badge>
                      )}
                      {student.isRepeatingClass && (
                        <Badge variant="outline" className="bg-indigo-200 text-indigo-900">
                          Kordav
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">E-post</p>
                      <p>{student.email}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Telefon</p>
                      <p>{student.phone}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Aadress</p>
                      <p>{student.address}</p>
                    </div>

                    {/* Lisa uus lahter Tugispetsialisti jaoks */}
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Sünniaeg</p>
                      {student.dateOfBirth || student.birthDate ? (
                        <p>{student.dateOfBirth || student.birthDate}</p>
                      ) : (
                        <Badge
                          variant="outline"
                          className="bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium"
                        >
                          Määramata
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Vastuvõtu kuupäev</p>
                      <p>
                        {student.enrollmentDate && student.enrollmentDate !== "-" ? (
                          student.enrollmentDate
                        ) : (
                          <Badge variant="outline" className="bg-amber-100 text-amber-800">
                            Ootel
                          </Badge>
                        )}
                      </p>
                      {student.enrollmentDate && student.enrollmentDate !== "-" && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              size="sm"
                              variant={hasNotifiedTeacher ? "outline" : "default"}
                              disabled={isNotifying || hasNotifiedTeacher}
                              className="mt-2"
                            >
                              {isNotifying ? (
                                <>
                                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                                  Saadan...
                                </>
                              ) : hasNotifiedTeacher ? (
                                <>
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                  Teavitatud: {selectedTeacher}
                                </>
                              ) : (
                                <>
                                  <Bell className="h-3 w-3 mr-1" />
                                  Teavita klassijuhatajat
                                </>
                              )}
                            </Button>
                          </DropdownMenuTrigger>
                          {!hasNotifiedTeacher && (
                            <DropdownMenuContent align="end" className="w-64">
                              {classTeachers.map((teacher) => (
                                <DropdownMenuItem
                                  key={teacher.id}
                                  onClick={() => handleTeacherSelect(teacher)}
                                  className="flex flex-col items-start p-3"
                                >
                                  <div className="font-medium">{teacher.name}</div>
                                  <div className="text-sm text-muted-foreground">
                                    Klass: {teacher.class} • {teacher.email}
                                  </div>
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          )}
                        </DropdownMenu>
                      )}
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Õpingute alguskuupäev</p>
                      <p>
                        {student.studiesStartDate && student.studiesStartDate !== "-" ? (
                          student.studiesStartDate
                        ) : (
                          <Badge
                            variant="outline"
                            className="bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-medium"
                          >
                            Määramata
                          </Badge>
                        )}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Tugispetsialist</p>
                      <p>
                        Rajaleidja otsus:{" "}
                        <Badge
                          variant="outline"
                          className={
                            hasRajaleidjaDecision ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                          }
                        >
                          {hasRajaleidjaDecision ? "Jah" : "Ei"}
                        </Badge>
                      </p>
                    </div>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Lapsevanem/Hooldaja</p>
                    <p>{student.parentName}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Lapsevanema e-post</p>
                    <p>{student.parentEmail}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Lapsevanema telefon</p>
                    <p>{student.parentPhone}</p>
                  </div>
                </div>

                {student.isInternational && (
                  <>
                    <Separator className="my-4" />
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Eesti keele test</p>
                      <div className="flex items-center gap-2">
                        {student?.estonianLanguageTestCompleted ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : (
                          <X className="h-4 w-4 text-red-500" />
                        )}
                        <p className="text-sm">
                          {student?.estonianLanguageTestCompleted ? "Sooritatud" : "Sooritamata"}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {(student?.gradeLevel === "8. klass" ||
                  student?.gradeLevel === "9. klass" ||
                  student?.grade === "8" ||
                  student?.grade === "9") && (
                  <>
                    <Separator className="my-4" />
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Loovtöö</p>
                      <div className="flex items-center gap-2">
                        {student?.creativeWorkCompleted ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : (
                          <X className="h-4 w-4 text-red-500" />
                        )}
                        <p className="text-sm">{student?.creativeWorkCompleted ? "Sooritatud" : "Sooritamata"}</p>
                      </div>
                    </div>
                  </>
                )}

                {(student.additionalInfo || student.notes) && (
                  <>
                    <Separator className="my-4" />
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Lisainfo</p>
                      <p className="text-sm">{student.additionalInfo || student.notes}</p>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Kinnita teavituse saatmine</DialogTitle>
            <DialogDescription>Saada teavitus klassijuhatajale õpilase vastuvõtu kohta?</DialogDescription>
          </DialogHeader>
          {selectedTeacherForConfirm && (
            <div className="py-4 space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Teavituse sisu:</h4>
                <p className="text-sm text-blue-800">
                  Õpilane <strong>{student.name || student.firstName + " " + student.lastName}</strong> on vastuvõetud
                  ja määratud teie klassi <strong>{selectedTeacherForConfirm.class}</strong>.
                </p>
                <p className="text-sm text-blue-800 mt-2">
                  Palume vajadusel võtta ühendust õpilase ja tema vanemaga edasiste sammude koordineerimiseks.
                </p>
              </div>

              <div className="border-t pt-4">
                <div className="font-medium">{selectedTeacherForConfirm.name}</div>
                <div className="text-sm text-muted-foreground">
                  Klass: {selectedTeacherForConfirm.class} • {selectedTeacherForConfirm.email}
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                  <strong>Õpilase kontaktandmed:</strong>
                  <br />
                  E-post: {student.email}
                  <br />
                  Telefon: {student.phone}
                  <br />
                  Lapsevanem: {student.parentName} ({student.parentEmail})
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Tühista
            </Button>
            <Button onClick={confirmNotifyTeacher}>Saada teavitus</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
