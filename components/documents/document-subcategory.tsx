"use client"

import type React from "react"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, ChevronDown, ChevronRight, Download, Circle, FileText } from "lucide-react"

interface DocumentItem {
  id: string
  name: string
  status: "Valmis" | "Ootel" | "Puudu"
  date?: string
  isChecked?: boolean
}

interface DocumentSubcategoryProps {
  document: {
    id: string
    name: string
    studentName: string
    studentId: string
    status: string
    submissionDate: string
    type: string
  }
  subDocuments: DocumentItem[]
}

export function DocumentSubcategory({ document, subDocuments }: DocumentSubcategoryProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [subDocs, setSubDocs] = useState(
    subDocuments.map((doc) => ({
      ...doc,
      isChecked: doc.status === "Valmis",
    })),
  )

  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  const toggleSubDocCheck = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation()

    const docToToggle = subDocs.find((doc) => doc.id === id)
    if (!docToToggle) return

    const message = docToToggle.isChecked
      ? `Kas olete kindel, et soovite märkida dokumendi "${docToToggle.name}" mittetäidetuks?`
      : `Kas olete kindel, et soovite märkida dokumendi "${docToToggle.name}" täidetuks?`

    if (window.confirm(message)) {
      setSubDocs((prevDocs) => prevDocs.map((doc) => (doc.id === id ? { ...doc, isChecked: !doc.isChecked } : doc)))
    }
  }

  return (
    <div className="space-y-2">
      <div
        className="flex items-center justify-between rounded-lg border p-4 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={toggleExpand}
      >
        <div className="flex items-center gap-4">
          <div className="rounded-md bg-muted p-2">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <div className="font-medium">{document.name}</div>
            <div className="text-sm text-muted-foreground">
              {document.studentName} ({document.studentId})
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge
            variant={document.status === "Valmis" ? "success" : document.status === "Ootel" ? "warning" : "destructive"}
            className={
              document.status === "Valmis"
                ? "bg-green-100 text-green-800"
                : document.status === "Ootel"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
            }
          >
            {document.status}
          </Badge>
          <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
            <Download className="h-4 w-4" />
          </Button>
          {isExpanded ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="ml-8 space-y-2 border-l pl-4">
          {subDocs.map((subDoc) => (
            <div key={subDoc.id} className="flex items-center justify-between rounded-lg border p-3">
              <div className="flex items-center gap-3">
                <div
                  className="rounded-full bg-muted p-1 cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={toggleSubDocCheck(subDoc.id)}
                >
                  {subDoc.isChecked ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <div className="font-medium">{subDoc.name}</div>
                  {subDoc.date && <div className="text-xs text-muted-foreground">Esitatud: {subDoc.date}</div>}
                </div>
              </div>
              <Badge
                variant={subDoc.status === "Valmis" ? "success" : subDoc.status === "Ootel" ? "warning" : "destructive"}
                className={
                  subDoc.status === "Valmis"
                    ? "bg-green-100 text-green-800"
                    : subDoc.status === "Ootel"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                }
              >
                {subDoc.status}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
