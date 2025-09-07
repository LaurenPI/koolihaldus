"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { DetailedView } from "./detailed-view"
import { DocumentsTab } from "./documents-tab"
import { InterviewTab } from "./interview-tab"
import { NotesTab } from "./notes-tab"
import { CurriculumChoicesTab } from "./curriculum-choices-tab"

// Mock data
const studentsData = {
  STU2025001: {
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
    interviewStatus: "Läbi viidud",
    interviewDate: "2023-04-15",
    interviewTime: "14:00",
    interviewLocation: "Ruum 305",
    interviewNotes: "Väga motiveeritud õpilane, huvitatud matemaatikast ja füüsikast.",
    documents: ["Isikut tõendav dokument", "Põhikooli lõputunnistus", "Motivatsioonikiri"],
    notes: "Osales matemaatikaolümpiaadil, saavutas 3. koha.",
    program: "Reaalsuund",
    applicationDate: "2023-03-10",
    status: "Vastuvõetud",
    school: "Tallinna Reaalkool",
    grade: "9",
    gender: "Naine",
    birthDate: "2007-05-15",
  },
  STU2025002: {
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
    interviewStatus: "Planeeritud",
    interviewDate: "2023-04-18",
    interviewTime: "15:30",
    interviewLocation: "Ruum 210",
    interviewNotes: "Tugev huvi keelte ja kirjanduse vastu. Osaleb koorilaulus.",
    documents: ["Isikut tõendav dokument", "Motivatsioonikiri"],
    notes: "Vajab täiendavat infot õppekava kohta.",
    program: "Humanitaarsuund",
    applicationDate: "2023-03-12",
    status: "Ootel",
    school: "Tallinna 21. Kool",
    grade: "9",
    gender: "Mees",
    birthDate: "2007-08-21",
  },
  STU2025003: {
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
    interviewStatus: "Läbi viidud",
    interviewDate: "2023-04-20",
    interviewTime: "13:00",
    interviewLocation: "Ruum 105",
    interviewNotes: "Esitas muljetavaldava portfoolio. Tugev huvi disaini vastu.",
    documents: ["Isikut tõendav dokument", "Põhikooli lõputunnistus", "Motivatsioonikiri", "Portfoolio"],
    notes: "Osaleb kunstiringis, võitnud mitmeid konkursse.",
    program: "Kunstisuund",
    applicationDate: "2023-03-15",
    status: "Vastuvõetud",
    school: "Tallinna Prantsuse Lütseum",
    grade: "9",
    gender: "Naine",
    birthDate: "2007-02-10",
  },
  STU2025004: {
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
    interviewStatus: "Läbi viidud",
    interviewDate: "2023-04-22",
    interviewTime: "16:00",
    interviewLocation: "Ruum 305",
    interviewNotes: "Tugev matemaatikas, osaleb robootikaringis.",
    documents: ["Isikut tõendav dokument", "Motivatsioonikiri"],
    notes: "Vajab täiendavat infot stipendiumite kohta.",
    program: "Reaalsuund",
    applicationDate: "2023-03-18",
    status: "Ootel",
    school: "Tallinna 32. Keskkool",
    grade: "9",
    gender: "Mees",
    birthDate: "2007-11-05",
  },
  STU2025005: {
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
    interviewStatus: "Planeerimata",
    interviewDate: "-",
    interviewTime: "-",
    interviewLocation: "-",
    interviewNotes: "-",
    documents: [],
    notes: "Huvitatud loodusainetest. Osaleb loodusringis.",
    program: "Loodussuund",
    applicationDate: "2023-03-20",
    status: "Ootel",
    school: "Tallinna Looduskool",
    grade: "9",
    gender: "Naine",
    birthDate: "2007-09-12",
  },
  STU2025008: {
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
    interviewStatus: "Läbi viidud",
    interviewDate: "2023-04-28",
    interviewTime: "14:30",
    interviewLocation: "Ruum 110",
    interviewNotes: "Mängib klaverit ja viiulit. Osaleb kooris ja orkestris.",
    documents: ["Isikut tõendav dokument", "Põhikooli lõputunnistus", "Motivatsioonikiri"],
    notes: "Võitnud mitmeid muusikakonkursse. Soovib jätkata muusikaõpinguid kõrgkoolis.",
    program: "Muusikasuund",
    applicationDate: "2023-03-25",
    status: "Vastuvõetud",
    school: "Tallinna Mustamäe Gümnaasium",
    grade: "9",
    gender: "Naine",
    birthDate: "2010-07-07",
  },
}

// Mock data for student curriculum choices
const studentChoicesData = {
  STU2025001: {
    id: "STU2025001",
    mainTrack: "Reaalsuund",
    languages: ["Inglise keel (A2)", "Saksa keel (B1)"],
    electiveCourses: ["Programmeerimine", "Robootika", "Majandusõpetus"],
    additionalActivities: ["Matemaatika olümpiaad", "Teadusring"],
    specialNeeds: "Ei ole",
    comments: "Soovib osaleda rahvusvahelistes projektides.",
  },
  STU2025002: {
    id: "STU2025002",
    mainTrack: "Humanitaarsuund",
    languages: ["Inglise keel (C1)", "Prantsuse keel (A2)", "Vene keel (B1)"],
    electiveCourses: ["Loovkirjutamine", "Filosoofia", "Kultuurilugu"],
    additionalActivities: ["Debatiklubi", "Koolileht"],
    specialNeeds: "Ei ole",
    comments: "Huvitatud keeleõppest ja kirjandusest.",
  },
  STU2025003: {
    id: "STU2025003",
    mainTrack: "Kunstisuund",
    languages: ["Inglise keel (B2)", "Hispaania keel (A1)"],
    electiveCourses: ["Joonistamine", "Maalimine", "Disaini alused", "Kunstiajalugu"],
    additionalActivities: ["Kunstiring", "Näituste külastamine"],
    specialNeeds: "Ei ole",
    comments: "Soovib keskenduda graafilisele disainile.",
  },
  STU2025004: {
    id: "STU2025004",
    mainTrack: "Reaalsuund",
    languages: ["Inglise keel (B2)", "Rootsi keel (A1)"],
    electiveCourses: ["Programmeerimine", "Füüsika praktikum", "Keemia praktikum"],
    additionalActivities: ["Robootikaring", "Teadusklubi"],
    specialNeeds: "Ei ole",
    comments: "Huvitatud inseneriteadustest ja tehnoloogiast.",
  },
  STU2025008: {
    id: "STU2025008",
    mainTrack: "Muusikasuund",
    languages: ["Inglise keel (B2)", "Itaalia keel (A2)"],
    electiveCourses: ["Muusikateooria", "Kompositsioon", "Ansambel"],
    additionalActivities: ["Koor", "Orkester", "Solfedžo"],
    specialNeeds: "Ei ole",
    comments: "Soovib keskenduda klassikalisele muusikale ja kompositsiooniõppele.",
  },
}

export default function StudentDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [student, setStudent] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("details")

  useEffect(() => {
    // Get student ID from URL params
    const studentId = params.id

    // Find student in mock data
    const foundStudent = studentsData[studentId as string]

    if (foundStudent) {
      // Kui leiame õpilase mock andmetest, lisame name välja, kui seda pole
      if (!foundStudent.name) {
        foundStudent.name = `${foundStudent.firstName} ${foundStudent.lastName}`
      }
      setStudent(foundStudent)
    } else {
      // Try to get from localStorage
      const localStudent = localStorage.getItem(`student_${studentId}`)
      if (localStudent) {
        const parsedStudent = JSON.parse(localStudent)
        // Kui leiame õpilase localStorage'ist, lisame name välja, kui seda pole
        if (!parsedStudent.name && parsedStudent.firstName && parsedStudent.lastName) {
          parsedStudent.name = `${parsedStudent.firstName} ${parsedStudent.lastName}`
        }
        // Kui on ainult name, aga pole firstName/lastName, siis proovime need eraldada
        if (parsedStudent.name && (!parsedStudent.firstName || !parsedStudent.lastName)) {
          const nameParts = parsedStudent.name.split(" ")
          if (nameParts.length >= 2) {
            parsedStudent.firstName = parsedStudent.firstName || nameParts[0]
            parsedStudent.lastName = parsedStudent.lastName || nameParts.slice(1).join(" ")
          }
        }
        setStudent(parsedStudent)
      } else {
        alert(`Õpilast ID-ga ${studentId} ei leitud`)
        router.push("/students")
      }
    }
  }, [params.id, router])

  const openInterviewTab = () => {
    setActiveTab("interview")
  }

  if (!student) {
    return <div className="p-8">Laadin...</div>
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center mb-6">
        <Button variant="ghost" className="mr-4" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Tagasi
        </Button>
        <h1 className="text-2xl font-bold">{student.name || `${student.firstName} ${student.lastName}`}</h1>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="details">Ülevaade</TabsTrigger>
          <TabsTrigger value="documents">Dokumendid</TabsTrigger>
          <TabsTrigger value="interview">Intervjuu</TabsTrigger>
          <TabsTrigger value="curriculum">Valikud õppekavas</TabsTrigger>
          <TabsTrigger value="notes">Lisainfo</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <DetailedView student={student} openInterviewTab={openInterviewTab} />
        </TabsContent>

        <TabsContent value="documents">
          <DocumentsTab studentId={student.id} />
        </TabsContent>

        <TabsContent value="interview">
          <InterviewTab student={student} />
        </TabsContent>

        <TabsContent value="notes">
          <NotesTab studentId={student.id} />
        </TabsContent>

        <TabsContent value="curriculum">
          <CurriculumChoicesTab studentId={student.id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
