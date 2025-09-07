"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DocumentSubcategory } from "@/components/documents/document-subcategory"
import { useState, useEffect } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { FileText } from "lucide-react"
import { Progress } from "@/components/ui/progress"

// Lisame STU2025002 õpilase dokumendid
const studentDocumentsData = {
  STU2025001: [
    {
      id: "DOC2025001",
      name: "Akadeemilised dokumendid",
      studentName: "John Smith",
      studentId: "STU2025001",
      status: "Valmis",
      submissionDate: "2023-07-15",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB001", name: "Tunnistus", status: "Valmis", date: "15.07.2023" },
        { id: "SUB002", name: "Õpiraamatu väljavõte", status: "Valmis", date: "15.07.2023" },
      ],
    },
    {
      id: "DOC2025002",
      name: "Meditsiinilised dokumendid",
      studentName: "John Smith",
      studentId: "STU2025001",
      status: "Ootel",
      submissionDate: "2023-08-05",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB004", name: "Vaktsineerimistõend", status: "Valmis", date: "05.08.2023" },
        { id: "SUB005", name: "Tervisetõend", status: "Ootel" },
        { id: "SUB006", name: "Rajaleidja otsus (erisused õppimisel)", status: "Puudu" },
      ],
    },
    {
      id: "DOC2025003",
      name: "Isikut tõendavad dokumendid",
      studentName: "John Smith",
      studentId: "STU2025001",
      status: "Valmis",
      submissionDate: "2023-07-20",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB007", name: "Sünnitunnistus", status: "Valmis", date: "20.07.2023" },
        { id: "SUB008", name: "ID-kaart", status: "Valmis", date: "20.07.2023" },
      ],
    },
    {
      id: "DOC2025004",
      name: "Elukoha dokumendid",
      studentName: "John Smith",
      studentId: "STU2025001",
      status: "Valmis",
      submissionDate: "2023-07-20",
      type: "Kohustuslik",
      subDocuments: [{ id: "SUB010", name: "Elukoha registreerimise tõend", status: "Valmis", date: "20.07.2023" }],
    },
    {
      id: "DOC2025005",
      name: "Kunstiklassi dokumendid",
      studentName: "John Smith",
      studentId: "STU2025001",
      status: "Ootel",
      submissionDate: "2023-08-05",
      type: "Valikuline",
      subDocuments: [
        { id: "SUB012", name: "Kunstimapp (kunstiklassi astujatele)", status: "Valmis", date: "05.08.2023" },
        { id: "SUB013", name: "Soovituskiri kunstiõpetajalt", status: "Ootel" },
      ],
    },
  ],
  STU2025002: [
    {
      id: "DOC2025101",
      name: "Akadeemilised dokumendid",
      studentName: "Sarah Johnson",
      studentId: "STU2025002",
      status: "Ootel",
      submissionDate: "2023-08-10",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB101", name: "Tunnistus", status: "Valmis", date: "10.08.2023" },
        { id: "SUB102", name: "Õpiraamatu väljavõte", status: "Ootel" },
      ],
    },
    {
      id: "DOC2025102",
      name: "Meditsiinilised dokumendid",
      studentName: "Sarah Johnson",
      studentId: "STU2025002",
      status: "Ootel",
      submissionDate: "2023-08-12",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB104", name: "Vaktsineerimistõend", status: "Valmis", date: "12.08.2023" },
        { id: "SUB105", name: "Tervisetõend", status: "Ootel" },
      ],
    },
    {
      id: "DOC2025103",
      name: "Isikut tõendavad dokumendid",
      studentName: "Sarah Johnson",
      studentId: "STU2025002",
      status: "Valmis",
      submissionDate: "2023-08-05",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB107", name: "Sünnitunnistus", status: "Valmis", date: "05.08.2023" },
        { id: "SUB108", name: "ID-kaart", status: "Valmis", date: "05.08.2023" },
      ],
    },
    {
      id: "DOC2025104",
      name: "Elukoha dokumendid",
      studentName: "Sarah Johnson",
      studentId: "STU2025002",
      status: "Puudu",
      submissionDate: "-",
      type: "Kohustuslik",
      subDocuments: [{ id: "SUB110", name: "Elukoha registreerimise tõend", status: "Puudu" }],
    },
  ],
  STU2025003: [
    {
      id: "DOC2025301",
      name: "Akadeemilised dokumendid",
      studentName: "Michael Brown",
      studentId: "STU2025003",
      status: "Puudu",
      submissionDate: "-",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB301", name: "Tunnistus", status: "Puudu" },
        { id: "SUB302", name: "Õpiraamatu väljavõte", status: "Puudu" },
      ],
    },
    {
      id: "DOC2025302",
      name: "Meditsiinilised dokumendid",
      studentName: "Michael Brown",
      studentId: "STU2025003",
      status: "Ootel",
      submissionDate: "2023-09-05",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB304", name: "Vaktsineerimistõend", status: "Ootel" },
        { id: "SUB305", name: "Tervisetõend", status: "Ootel" },
      ],
    },
    {
      id: "DOC2025303",
      name: "Isikut tõendavad dokumendid",
      studentName: "Michael Brown",
      studentId: "STU2025003",
      status: "Valmis",
      submissionDate: "2023-08-25",
      type: "Kohustuslik",
      subDocuments: [{ id: "SUB307", name: "Sünnitunnistus", status: "Valmis", date: "25.08.2023" }],
    },
    {
      id: "DOC2025304",
      name: "Teadusklassi dokumendid",
      studentName: "Michael Brown",
      studentId: "STU2025003",
      status: "Puudu",
      submissionDate: "-",
      type: "Valikuline",
      subDocuments: [
        { id: "SUB312", name: "Teadusprojekti kirjeldus", status: "Puudu" },
        { id: "SUB313", name: "Soovituskiri teadusõpetajalt", status: "Puudu" },
      ],
    },
  ],
  STU2025004: [
    {
      id: "DOC2025401",
      name: "Akadeemilised dokumendid",
      studentName: "Emma Wilson",
      studentId: "STU2025004",
      status: "Valmis",
      submissionDate: "2023-07-25",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB401", name: "Tunnistus", status: "Valmis", date: "25.07.2023" },
        { id: "SUB402", name: "Õpiraamatu väljavõte", status: "Valmis", date: "25.07.2023" },
      ],
    },
    {
      id: "DOC2025402",
      name: "Meditsiinilised dokumendid",
      studentName: "Emma Wilson",
      studentId: "STU2025004",
      status: "Ootel",
      submissionDate: "2023-08-10",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB404", name: "Vaktsineerimistõend", status: "Valmis", date: "10.08.2023" },
        { id: "SUB405", name: "Tervisetõend", status: "Ootel" },
        { id: "SUB406", name: "Rajaleidja otsus (erisused õppimisel)", status: "Puudu" },
      ],
    },
    {
      id: "DOC2025403",
      name: "Isikut tõendavad dokumendid",
      studentName: "Emma Wilson",
      studentId: "STU2025004",
      status: "Valmis",
      submissionDate: "2023-07-30",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB407", name: "Sünnitunnistus", status: "Valmis", date: "30.07.2023" },
        { id: "SUB408", name: "ID-kaart", status: "Valmis", date: "30.07.2023" },
      ],
    },
    {
      id: "DOC2025404",
      name: "Reaalklassi dokumendid",
      studentName: "Emma Wilson",
      studentId: "STU2025004",
      status: "Ootel",
      submissionDate: "2023-08-15",
      type: "Valikuline",
      subDocuments: [
        { id: "SUB412", name: "Matemaatika olümpiaadi tunnistus", status: "Valmis", date: "15.08.2023" },
        { id: "SUB413", name: "Soovituskiri matemaatikaõpetajalt", status: "Ootel" },
      ],
    },
  ],
  STU2025006: [
    {
      id: "DOC2025101",
      name: "Akadeemilised dokumendid",
      studentName: "Toomas Tamm",
      studentId: "STU2025006",
      status: "Ootel",
      submissionDate: "2023-08-20",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB101", name: "Tunnistus", status: "Valmis", date: "20.08.2023" },
        { id: "SUB102", name: "Õpiraamatu väljavõte", status: "Ootel" },
      ],
    },
    {
      id: "DOC2025102",
      name: "Meditsiinilised dokumendid",
      studentName: "Toomas Tamm",
      studentId: "STU2025006",
      status: "Puudu",
      submissionDate: "-",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB104", name: "Vaktsineerimistõend", status: "Puudu" },
        { id: "SUB105", name: "Tervisetõend", status: "Puudu" },
      ],
    },
    {
      id: "DOC2025103",
      name: "Isikut tõendavad dokumendid",
      studentName: "Toomas Tamm",
      studentId: "STU2025006",
      status: "Valmis",
      submissionDate: "2023-08-15",
      type: "Kohustuslik",
      subDocuments: [{ id: "SUB107", name: "Sünnitunnistus", status: "Valmis", date: "15.08.2023" }],
    },
    {
      id: "DOC2025104",
      name: "Muusikaklassi dokumendid",
      studentName: "Toomas Tamm",
      studentId: "STU2025006",
      status: "Ootel",
      submissionDate: "2023-08-25",
      type: "Valikuline",
      subDocuments: [
        { id: "SUB112", name: "Muusikakooli tunnistus", status: "Ootel" },
        { id: "SUB113", name: "Soovituskiri muusikaõpetajalt", status: "Ootel" },
      ],
    },
  ],
  STU2025007: [
    {
      id: "DOC2025201",
      name: "Akadeemilised dokumendid",
      studentName: "Joonas Pärn",
      studentId: "STU2025007",
      status: "Puudu",
      submissionDate: "-",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB201", name: "Tunnistus", status: "Puudu" },
        { id: "SUB202", name: "Õpiraamatu väljavõte", status: "Puudu" },
      ],
    },
    {
      id: "DOC2025202",
      name: "Meditsiinilised dokumendid",
      studentName: "Joonas Pärn",
      studentId: "STU2025007",
      status: "Ootel",
      submissionDate: "2023-09-01",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB204", name: "Vaktsineerimistõend", status: "Ootel" },
        { id: "SUB205", name: "Tervisetõend", status: "Ootel" },
      ],
    },
    {
      id: "DOC2025203",
      name: "Isikut tõendavad dokumendid",
      studentName: "Joonas Pärn",
      studentId: "STU2025007",
      status: "Valmis",
      submissionDate: "2023-08-30",
      type: "Kohustuslik",
      subDocuments: [{ id: "SUB207", name: "Sünnitunnistus", status: "Valmis", date: "30.08.2023" }],
    },
    {
      id: "DOC2025204",
      name: "Spordiklassi dokumendid",
      studentName: "Joonas Pärn",
      studentId: "STU2025007",
      status: "Puudu",
      submissionDate: "-",
      type: "Valikuline",
      subDocuments: [
        { id: "SUB212", name: "Spordiklubi tõend", status: "Puudu" },
        { id: "SUB213", name: "Soovituskiri treenerilt", status: "Puudu" },
      ],
    },
  ],
  STU2025008: [
    {
      id: "DOC2025801",
      name: "Akadeemilised dokumendid",
      studentName: "Liisa Kask",
      studentId: "STU2025008",
      status: "Valmis",
      submissionDate: "2023-07-20",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB801", name: "Tunnistus", status: "Valmis", date: "20.07.2023" },
        { id: "SUB802", name: "Õpiraamatu väljavõte", status: "Valmis", date: "20.07.2023" },
      ],
    },
    {
      id: "DOC2025802",
      name: "Meditsiinilised dokumendid",
      studentName: "Liisa Kask",
      studentId: "STU2025008",
      status: "Valmis",
      submissionDate: "2023-07-25",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB804", name: "Vaktsineerimistõend", status: "Valmis", date: "25.07.2023" },
        { id: "SUB805", name: "Tervisetõend", status: "Valmis", date: "25.07.2023" },
      ],
    },
    {
      id: "DOC2025803",
      name: "Isikut tõendavad dokumendid",
      studentName: "Liisa Kask",
      studentId: "STU2025008",
      status: "Valmis",
      submissionDate: "2023-07-15",
      type: "Kohustuslik",
      subDocuments: [
        { id: "SUB807", name: "Sünnitunnistus", status: "Valmis", date: "15.07.2023" },
        { id: "SUB808", name: "ID-kaart", status: "Valmis", date: "15.07.2023" },
      ],
    },
    {
      id: "DOC2025804",
      name: "Muusikaklassi dokumendid",
      studentName: "Liisa Kask",
      studentId: "STU2025008",
      status: "Ootel",
      submissionDate: "2023-08-05",
      type: "Valikuline",
      subDocuments: [
        { id: "SUB812", name: "Muusikakooli tunnistus", status: "Valmis", date: "05.08.2023" },
        { id: "SUB813", name: "Soovituskiri muusikaõpetajalt", status: "Ootel" },
      ],
    },
  ],
}

interface DocumentsTabProps {
  studentId: string
  student?: any
}

export function DocumentsTab({ studentId, student }: DocumentsTabProps) {
  const [studentDocuments, setStudentDocuments] = useState(studentDocumentsData[studentId] || [])
  const [showAlert, setShowAlert] = useState(false)

  // Uuenda dokumente, kui õpilase ID muutub
  useEffect(() => {
    if (studentId in studentDocumentsData) {
      setStudentDocuments(studentDocumentsData[studentId])
    } else {
      // Kui dokumente ei leita, seame tühja massiivi
      setStudentDocuments([])
      console.warn(`Õpilase ${studentId} dokumente ei leitud`)
    }
  }, [studentId])

  // Arvuta dokumentide statistika
  const totalDocuments = studentDocuments?.length
    ? studentDocuments.reduce((acc, doc) => acc + doc.subDocuments.length, 0)
    : 0
  const completedDocuments = studentDocuments?.length
    ? studentDocuments.reduce(
        (acc, doc) => acc + doc.subDocuments.filter((subDoc) => subDoc.status === "Valmis").length,
        0,
      )
    : 0
  const pendingDocuments = studentDocuments?.length
    ? studentDocuments.reduce(
        (acc, doc) => acc + doc.subDocuments.filter((subDoc) => subDoc.status === "Ootel").length,
        0,
      )
    : 0
  const missingDocuments = studentDocuments?.length
    ? studentDocuments.reduce(
        (acc, doc) => acc + doc.subDocuments.filter((subDoc) => subDoc.status === "Puudu").length,
        0,
      )
    : 0

  const handleAddDocument = () => {
    setShowAlert(true)
    setTimeout(() => setShowAlert(false), 3000)
  }

  return (
    <div className="space-y-4">
      {showAlert && (
        <Alert className="bg-green-50 text-green-800 border-green-200">
          <FileText className="h-4 w-4" />
          <AlertTitle>Dokumendi lisamine</AlertTitle>
          <AlertDescription>
            Dokumendi lisamise funktsionaalsus on arendamisel. Täname kannatlikkuse eest!
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Dokumentide ülevaade</CardTitle>
          <CardDescription>Õpilase dokumentide esitamise staatus</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border p-3 text-center">
              <div className="text-sm font-medium text-muted-foreground">Kokku</div>
              <div className="mt-1 text-2xl font-bold">{totalDocuments}</div>
            </div>
            <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-center">
              <div className="text-sm font-medium text-green-800">Valmis</div>
              <div className="mt-1 text-2xl font-bold text-green-800">{completedDocuments}</div>
            </div>
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-3 text-center">
              <div className="text-sm font-medium text-yellow-800">Ootel</div>
              <div className="mt-1 text-2xl font-bold text-yellow-800">{pendingDocuments}</div>
            </div>
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-center">
              <div className="text-sm font-medium text-red-800">Puudu</div>
              <div className="mt-1 text-2xl font-bold text-red-800">{missingDocuments}</div>
            </div>
          </div>

          {/* Lisa dokumentide täitmise skaala siia */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-medium">Dokumentide täitmine</h3>
              <span className="text-sm font-medium">
                {((completedDocuments / totalDocuments) * 100).toFixed(0)}% täidetud
              </span>
            </div>
            <Progress value={(completedDocuments / totalDocuments) * 100} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Nõutud dokumendid</CardTitle>
            <CardDescription>Klõpsa dokumendil, et näha alamdokumente</CardDescription>
          </div>
          <Button size="sm" onClick={handleAddDocument}>
            Lisa dokument
          </Button>
        </CardHeader>
        <CardContent>
          {/* Lisame linnukesed dokumentide juurde */}
          <div className="space-y-4">
            {studentDocuments.map((document) => (
              <DocumentSubcategory key={document.id} document={document} subDocuments={document.subDocuments} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
