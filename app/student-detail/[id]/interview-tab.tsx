"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar, Download, FileText, Pencil, Upload, CheckCircle, XCircle, Loader2 } from "lucide-react"
import { Separator } from "@/components/ui/separator"

// Mock interview data
const interviewData = {
  status: "Läbi viidud",
  date: "2023-07-20",
  interviewer: "Direktor Johnson",
  duration: "45 minutit",
  location: "Koolihoone, ruum 105",
  protocol: {
    exists: true,
    uploadDate: "2023-07-21",
    uploadedBy: "Admin User",
    fileSize: "1.2 MB",
    fileName: "intervjuu_protokoll_STU2025001.pdf",
  },
  notes: `Õpilane näitas huvi kunstiainete vastu. Soovitatud kunstiklassi.

Õpilane on väga motiveeritud ja selgete eesmärkidega. Vanemad toetavad õpilase kunstihuvi.

Õpilane on osalenud mitmetel kunstivõistlustel ja saavutanud häid tulemusi. Eelmises koolis oli kunstiringi aktiivne liige.`,
}

interface InterviewTabProps {
  student: any
}

export function InterviewTab({ student }: InterviewTabProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [notes, setNotes] = useState(interviewData.notes)

  const [showAdmissionQuestion, setShowAdmissionQuestion] = useState(false)
  const [admissionStatus, setAdmissionStatus] = useState<"pending" | "accepted" | "rejected">("pending")
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInterviewStatusChange = (status: string) => {
    // Simuleerime intervjuu staatuse muutmist
    // Päris rakenduses salvestaks see andmebaasi

    // Kui intervjuu on märgitud läbiviiduks, näita vastuvõtu küsimust
    if (status === "Läbi viidud") {
      setShowAdmissionQuestion(true)
    } else {
      setShowAdmissionQuestion(false)
      setAdmissionStatus("pending")
      setShowEmailForm(false)
    }
  }

  const handleSaveNotes = () => {
    // In a real app, this would save to the backend
    setIsEditing(false)
  }

  const handleAdmissionDecision = (decision: "accepted" | "rejected") => {
    setAdmissionStatus(decision)

    // Kui õpilane võetakse vastu, näita e-maili vormi
    if (decision === "accepted") {
      setShowEmailForm(true)
    } else {
      setShowEmailForm(false)
    }
  }

  const handleSendEmail = () => {
    setIsSubmitting(true)

    // Simuleerime e-maili saatmist
    setTimeout(() => {
      setIsSubmitting(false)
      setEmailSent(true)

      // Näitame teadet 3 sekundi jooksul
      setTimeout(() => {
        setEmailSent(false)
        setShowEmailForm(false)
      }, 3000)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Intervjuu andmed</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-medium">Intervjuu staatus</h3>
                <Badge
                  variant={interviewData.status === "Läbi viidud" ? "success" : "warning"}
                  className="cursor-pointer"
                  onClick={() =>
                    handleInterviewStatusChange(interviewData.status === "Läbi viidud" ? "Ootel" : "Läbi viidud")
                  }
                >
                  {interviewData.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Intervjuu viidi läbi {interviewData.date}, kestus {interviewData.duration}
              </p>
            </div>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" /> Planeeri uus intervjuu
            </Button>
          </div>

          <Separator />

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-medium">Intervjuu detailid</h3>
              <div className="space-y-2 rounded-lg border p-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Intervjueerija</span>
                  <span className="text-sm font-medium">{interviewData.interviewer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Kuupäev</span>
                  <span className="text-sm font-medium">{interviewData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Kestus</span>
                  <span className="text-sm font-medium">{interviewData.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Asukoht</span>
                  <span className="text-sm font-medium">{interviewData.location}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-2 font-medium">Intervjuu protokoll</h3>
              {interviewData.protocol.exists ? (
                <div className="space-y-4 rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="rounded-md bg-blue-50 p-2">
                        <FileText className="h-4 w-4 text-blue-500" />
                      </div>
                      <div>
                        <div className="font-medium">{interviewData.protocol.fileName}</div>
                        <div className="text-xs text-muted-foreground">
                          Üles laetud: {interviewData.protocol.uploadDate} • {interviewData.protocol.fileSize}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="mr-2 h-4 w-4" /> Lae alla
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Üles laadinud: {interviewData.protocol.uploadedBy}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-6">
                  <div className="rounded-full bg-muted p-2">
                    <Upload className="h-4 w-4" />
                  </div>
                  <h4 className="mt-2 font-medium">Protokoll puudub</h4>
                  <p className="mt-1 text-center text-sm text-muted-foreground">
                    Lae üles intervjuu protokoll PDF või Word formaadis
                  </p>
                  <Button className="mt-4" size="sm">
                    <Upload className="mr-2 h-4 w-4" /> Lae üles protokoll
                  </Button>
                </div>
              )}
            </div>
          </div>

          <Separator />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-medium">Intervjuu märkmed</h3>
              {!isEditing && (
                <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                  <Pencil className="mr-2 h-4 w-4" /> Muuda
                </Button>
              )}
            </div>
            {isEditing ? (
              <div className="space-y-2">
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[200px]"
                  placeholder="Sisesta intervjuu märkmed..."
                />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                    Tühista
                  </Button>
                  <Button size="sm" onClick={handleSaveNotes}>
                    Salvesta
                  </Button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border p-4">
                <pre className="whitespace-pre-wrap text-sm">{notes}</pre>
              </div>
            )}
          </div>
          {showAdmissionQuestion && (
            <div className="mt-6 space-y-4">
              <Separator />

              <div className="rounded-lg border p-4 bg-muted/20">
                <h3 className="font-medium mb-4">Vastuvõtu otsus</h3>

                {admissionStatus === "pending" ? (
                  <div className="space-y-4">
                    <p className="text-sm">Intervjuu on läbi viidud. Kas õpilane võetakse vastu?</p>
                    <div className="flex gap-2">
                      <Button onClick={() => handleAdmissionDecision("accepted")} variant="default">
                        Võta vastu
                      </Button>
                      <Button onClick={() => handleAdmissionDecision("rejected")} variant="outline">
                        Lükka tagasi
                      </Button>
                    </div>
                  </div>
                ) : admissionStatus === "accepted" ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-5 w-5" />
                      <p className="font-medium">Õpilane on vastu võetud</p>
                    </div>

                    {!showEmailForm && !emailSent && (
                      <Button onClick={() => setShowEmailForm(true)} variant="outline" size="sm" className="mt-2">
                        Teavita vanemat
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-600">
                    <XCircle className="h-5 w-5" />
                    <p className="font-medium">Õpilane ei ole vastu võetud</p>
                  </div>
                )}

                {showEmailForm && (
                  <div className="mt-4 space-y-4 p-4 border rounded-lg">
                    <h4 className="font-medium">Saada teavitus vanemale</h4>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Saaja</span>
                        <span>{student.parentEmail || student.parentName}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Teema</span>
                        <span>Vastuvõtu kinnitus - {student.name || `${student.firstName} ${student.lastName}`}</span>
                      </div>
                    </div>

                    <Textarea
                      className="min-h-[120px]"
                      defaultValue={`Lugupeetud ${student.parentName},

Meil on hea meel teatada, et ${student.name || `${student.firstName} ${student.lastName}`} on vastu võetud meie kooli.

Palun tutvuge vastuvõtu tingimustega ja täitke vajalikud dokumendid.

Lugupidamisega,
Kooli vastuvõtukomisjon`}
                    />

                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowEmailForm(false)}
                        disabled={isSubmitting}
                      >
                        Tühista
                      </Button>
                      <Button size="sm" onClick={handleSendEmail} disabled={isSubmitting || emailSent}>
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saadan...
                          </>
                        ) : emailSent ? (
                          <>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Saadetud!
                          </>
                        ) : (
                          "Saada e-mail"
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
