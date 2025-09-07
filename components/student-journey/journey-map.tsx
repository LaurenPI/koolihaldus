"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, CheckCircle2, Clock, FileCheck, FileText, GraduationCap, UserCheck } from "lucide-react"

interface Student {
  id: string
  name: string
  journeyStage: string
  completionPercentage: number
}

interface JourneyStage {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  status: "completed" | "current" | "upcoming" | "blocked"
}

interface StudentJourneyMapProps {
  student: Student
}

export function StudentJourneyMap({ student }: StudentJourneyMapProps) {
  const [journeyStages, setJourneyStages] = useState<JourneyStage[]>([])

  useEffect(() => {
    // Määra etapid õpilase praeguse etapi põhjal
    const stages: JourneyStage[] = [
      {
        id: "application",
        title: "Avaldus",
        description: "Esialgne avaldus esitatud",
        icon: <FileText className="h-6 w-6" />,
        status: "completed",
      },
      {
        id: "document-submission",
        title: "Dokumentide esitamine",
        description: "Vajalikud dokumendid üles laaditud",
        icon: <FileText className="h-6 w-6" />,
        status: "completed",
      },
      {
        id: "document-verification",
        title: "Dokumentide kontrollimine",
        description: "Dokumendid üle vaadatud ja kontrollitud",
        icon: <FileCheck className="h-6 w-6" />,
        status:
          student.journeyStage === "Dokumentide kontrollimine"
            ? "current"
            : student.journeyStage === "Vastuvõetud"
              ? "completed"
              : "upcoming",
      },
      {
        id: "enrollment",
        title: "Vastuvõtt",
        description: "Õpilane ametlikult vastuvõetud",
        icon: <UserCheck className="h-6 w-6" />,
        status: student.journeyStage === "Vastuvõetud" ? "current" : "upcoming",
      },
      {
        id: "orientation",
        title: "Orientatsioon",
        description: "Õpilase orientatsioon lõpetatud",
        icon: <GraduationCap className="h-6 w-6" />,
        status: "upcoming",
      },
    ]

    setJourneyStages(stages)
  }, [student])

  return (
    <div className="space-y-8">
      <div className="relative">
        {/* Edenemisriba */}
        <div className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 bg-gray-200"></div>
        <div
          className="absolute left-0 top-1/2 h-1 -translate-y-1/2 bg-primary"
          style={{ width: `${student.completionPercentage}%` }}
        ></div>

        {/* Teekonna etapid */}
        <div className="relative flex justify-between">
          {journeyStages.map((stage, index) => (
            <div key={stage.id} className="flex flex-col items-center">
              <div
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                  stage.status === "completed"
                    ? "border-green-500 bg-green-50"
                    : stage.status === "current"
                      ? "border-blue-500 bg-blue-50"
                      : stage.status === "blocked"
                        ? "border-red-500 bg-red-50"
                        : "border-gray-300 bg-white"
                }`}
              >
                {stage.status === "completed" ? (
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                ) : stage.status === "blocked" ? (
                  <AlertTriangle className="h-6 w-6 text-red-500" />
                ) : stage.status === "current" ? (
                  <Clock className="h-6 w-6 text-blue-500" />
                ) : (
                  stage.icon
                )}
              </div>
              <div className="mt-2 text-center">
                <div className="font-medium">{stage.title}</div>
                <div className="text-xs text-muted-foreground">{stage.description}</div>
                {stage.status === "current" && (
                  <Badge className="mt-1" variant="outline">
                    Käsil
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border p-4">
        <h3 className="text-lg font-medium">Järgmised sammud</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {student.journeyStage === "Dokumentide kontrollimine"
            ? "Lõpeta dokumentide kontrollimise protsess. Ootan koolidokumentide kontrollimist."
            : student.journeyStage === "Vastuvõetud"
              ? "Valmista ette õpilase orientatsioon. Planeeri kohtumine akadeemilise nõustajaga."
              : "Esita vajalikud dokumendid vastuvõtu jätkamiseks."}
        </p>
        <div className="mt-4 flex gap-2">
          <Button>Tegutse</Button>
          <Button variant="outline">Vaata üksikasju</Button>
        </div>
      </div>
    </div>
  )
}
