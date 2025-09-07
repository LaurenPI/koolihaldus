"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Download, FileText, ThumbsDown, ThumbsUp, X } from "lucide-react"

// Näidisandmed dokumentide jaoks - uuendatud vastavalt kasutaja nõuetele
const documents = [
  {
    id: "DOC2025006",
    name: "Tunnistus",
    studentName: "Michael Brown",
    studentId: "STU2025003",
    submissionDate: "10. märts 2025",
    fileType: "PDF",
    fileSize: "1.2 MB",
    preview: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "DOC2025007",
    name: "Õpiraamatu väljavõte",
    studentName: "Sarah Johnson",
    studentId: "STU2025002",
    submissionDate: "9. märts 2025",
    fileType: "PDF",
    fileSize: "0.8 MB",
    preview: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "DOC2025008",
    name: "Kunstimapp (kunstiklassi astujatele)",
    studentName: "Emily Davis",
    studentId: "STU2025004",
    submissionDate: "8. märts 2025",
    fileType: "PDF",
    fileSize: "5.3 MB",
    preview: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "DOC2025009",
    name: "Rajaleidja otsus (erisused õppimisel)",
    studentName: "David Wilson",
    studentId: "STU2025005",
    submissionDate: "7. märts 2025",
    fileType: "PDF",
    fileSize: "1.5 MB",
    preview: "/placeholder.svg?height=300&width=400",
  },
]

export function DocumentVerifier() {
  const [currentDocIndex, setCurrentDocIndex] = useState(0)
  const [verifiedDocs, setVerifiedDocs] = useState<string[]>([])
  const [rejectedDocs, setRejectedDocs] = useState<string[]>([])

  const currentDoc = documents[currentDocIndex]

  const handleVerify = () => {
    setVerifiedDocs([...verifiedDocs, currentDoc.id])
    if (currentDocIndex < documents.length - 1) {
      setCurrentDocIndex(currentDocIndex + 1)
    }
  }

  const handleReject = () => {
    setRejectedDocs([...rejectedDocs, currentDoc.id])
    if (currentDocIndex < documents.length - 1) {
      setCurrentDocIndex(currentDocIndex + 1)
    }
  }

  const isDocumentProcessed = (docId: string) => {
    return verifiedDocs.includes(docId) || rejectedDocs.includes(docId)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {currentDocIndex + 1} / {documents.length}
          </Badge>
          <span className="text-sm text-muted-foreground">Dokumendid järjekorras</span>
        </div>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" /> Lae alla
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <div className="aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
            <img
              src={currentDoc.preview || "/placeholder.svg"}
              alt={currentDoc.name}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{currentDoc.name}</span>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {currentDoc.fileType} • {currentDoc.fileSize}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-red-200 bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600"
                onClick={handleReject}
              >
                <ThumbsDown className="mr-2 h-4 w-4" /> Lükka tagasi
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-green-200 bg-green-50 text-green-500 hover:bg-green-100 hover:text-green-600"
                onClick={handleVerify}
              >
                <ThumbsUp className="mr-2 h-4 w-4" /> Kinnita
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Dokumendi teave</h3>
            <div className="mt-2 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Dokumendi ID</span>
                <span className="text-sm font-medium">{currentDoc.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Dokumendi tüüp</span>
                <span className="text-sm font-medium">{currentDoc.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Esitamise kuupäev</span>
                <span className="text-sm font-medium">{currentDoc.submissionDate}</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Õpilase teave</h3>
            <div className="mt-2 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Õpilase nimi</span>
                <span className="text-sm font-medium">{currentDoc.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Õpilase ID</span>
                <span className="text-sm font-medium">{currentDoc.studentId}</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border p-4">
            <h3 className="font-medium">Kontrollimise nimekiri</h3>
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="check1" className="h-4 w-4 rounded border-gray-300" />
                <label htmlFor="check1" className="text-sm">
                  Dokument on loetav ja selge
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="check2" className="h-4 w-4 rounded border-gray-300" />
                <label htmlFor="check2" className="text-sm">
                  Teave vastab õpilase andmetele
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="check3" className="h-4 w-4 rounded border-gray-300" />
                <label htmlFor="check3" className="text-sm">
                  Dokument ei ole aegunud
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="check4" className="h-4 w-4 rounded border-gray-300" />
                <label htmlFor="check4" className="text-sm">
                  Puuduvad võltsimise või muutmise märgid
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="mb-2 font-medium">Dokumentide järjekord</h3>
        <div className="space-y-2">
          {documents.map((doc, index) => (
            <div
              key={doc.id}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 ${
                currentDocIndex === index ? "border-primary bg-primary/5" : ""
              }`}
              onClick={() => setCurrentDocIndex(index)}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-md bg-muted p-2">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">{doc.name}</div>
                  <div className="text-xs text-muted-foreground">{doc.studentName}</div>
                </div>
              </div>
              {isDocumentProcessed(doc.id) && (
                <Badge
                  variant={verifiedDocs.includes(doc.id) ? "success" : "destructive"}
                  className={verifiedDocs.includes(doc.id) ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                >
                  {verifiedDocs.includes(doc.id) ? (
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                  ) : (
                    <X className="mr-1 h-3 w-3" />
                  )}
                  {verifiedDocs.includes(doc.id) ? "Kinnitatud" : "Tagasi lükatud"}
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
