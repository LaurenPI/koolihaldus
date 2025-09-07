"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileCheck, FileText, Filter, Plus, Search, Clock } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { DocumentSubcategory } from "@/components/documents/document-subcategory"

// Dokumendi statistika - uuendatud vastavalt õpilaste arvule (11 õpilast)
const documentStats = [
  {
    title: "Dokumente kokku",
    value: "45",
    icon: <FileText className="h-5 w-5" />,
  },
  {
    title: "Kontrollitud dokumendid",
    value: "28",
    icon: <FileCheck className="h-5 w-5" />,
    progress: 62,
  },
  {
    title: "Ootel dokumendid",
    value: "17",
    icon: <Clock className="h-5 w-5" />,
    progress: 38,
  },
]

// Näidisandmed dokumentide jaoks - uuendatud vastavalt kasutaja nõuetele
const documents = [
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
    studentName: "Sarah Johnson",
    studentId: "STU2025002",
    status: "Ootel",
    submissionDate: "2023-08-10",
    type: "Kohustuslik",
    subDocuments: [
      { id: "SUB004", name: "Vaktsineerimistõend", status: "Valmis", date: "10.08.2023" },
      { id: "SUB005", name: "Tervisetõend", status: "Ootel" },
      { id: "SUB006", name: "Rajaleidja otsus (erisused õppimisel)", status: "Puudu" },
    ],
  },
  {
    id: "DOC2025003",
    name: "Isikut tõendavad dokumendid",
    studentName: "Michael Brown",
    studentId: "STU2025003",
    status: "Puudu",
    submissionDate: "-",
    type: "Kohustuslik",
    subDocuments: [
      { id: "SUB007", name: "Sünnitunnistus", status: "Puudu" },
      { id: "SUB008", name: "ID-kaart", status: "Puudu" },
    ],
  },
  {
    id: "DOC2025004",
    name: "Elukoha dokumendid",
    studentName: "Emily Davis",
    studentId: "STU2025004",
    status: "Valmis",
    submissionDate: "2023-07-20",
    type: "Kohustuslik",
    subDocuments: [{ id: "SUB010", name: "Elukoha registreerimise tõend", status: "Valmis", date: "20.07.2023" }],
  },
  {
    id: "DOC2025005",
    name: "Kunstiklassi dokumendid",
    studentName: "David Wilson",
    studentId: "STU2025005",
    status: "Ootel",
    submissionDate: "2023-08-05",
    type: "Valikuline",
    subDocuments: [
      { id: "SUB012", name: "Kunstimapp (kunstiklassi astujatele)", status: "Valmis", date: "05.08.2023" },
      { id: "SUB013", name: "Soovituskiri kunstiõpetajalt", status: "Ootel" },
    ],
  },
]

export default function DocumentsPage() {
  // Lisan olekumuutuja otsinguterminile
  const [searchTerm, setSearchTerm] = useState("")

  // Lisan filtreerimisfunktsioonid iga tabi jaoks
  const filteredDocuments = documents.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const filteredPendingDocuments = documents.filter(
    (doc) =>
      doc.status === "Ootel" &&
      (doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.id.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const filteredVerifiedDocuments = documents.filter(
    (doc) =>
      doc.status === "Valmis" &&
      (doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.id.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const filteredMissingDocuments = documents.filter(
    (doc) =>
      doc.status === "Puudu" &&
      (doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.id.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  // Lisan funktsiooni komponendi sisse, enne return-i
  const handleAddDocument = () => {
    alert("Dokumendi lisamise funktsionaalsus tuleb siia!")
    // Päris rakenduses suunaks see dokumendi lisamise vormile
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Dokumendid</h1>
          <Button onClick={handleAddDocument}>
            <Plus className="mr-2 h-4 w-4" /> Lisa dokument
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {documentStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">{stat.icon}</div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                  </div>
                </div>
                {stat.progress && (
                  <div className="mt-4">
                    <Progress value={stat.progress} className="h-2" />
                    <p className="mt-1 text-xs text-muted-foreground">{stat.progress}% kõigist dokumentidest</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="all">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList>
              <TabsTrigger value="all">Kõik dokumendid</TabsTrigger>
              <TabsTrigger value="pending">Ootel</TabsTrigger>
              <TabsTrigger value="verified">Valmis</TabsTrigger>
              <TabsTrigger value="missing">Puudu</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Otsi dokumente..."
                  className="w-full rounded-md pl-8 md:w-[300px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <TabsContent value="all" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Kõik dokumendid</CardTitle>
                <CardDescription>Klõpsa dokumendil, et näha alamdokumente</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredDocuments.map((document) => (
                  <DocumentSubcategory key={document.id} document={document} subDocuments={document.subDocuments} />
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Ootel dokumendid</CardTitle>
                <CardDescription>Dokumendid, mis ootavad kontrollimist</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredPendingDocuments.map((document) => (
                  <DocumentSubcategory key={document.id} document={document} subDocuments={document.subDocuments} />
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="verified" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Valmis</CardTitle>
                <CardDescription>Dokumendid, mis on kontrollitud ja kinnitatud</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredVerifiedDocuments.map((document) => (
                  <DocumentSubcategory key={document.id} document={document} subDocuments={document.subDocuments} />
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="missing" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Puudu</CardTitle>
                <CardDescription>Dokumendid, mis on veel esitamata</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredMissingDocuments.map((document) => (
                  <DocumentSubcategory key={document.id} document={document} subDocuments={document.subDocuments} />
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}
