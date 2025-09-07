"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, ArrowRight, FileText, Scan } from "lucide-react"

export function DocumentAnalyzer() {
  const [scanStage, setScanStage] = useState<"upload" | "analyzing" | "results">("upload")
  const [progress, setProgress] = useState(0)
  const [file, setFile] = useState<File | null>(null)
  const [documentType, setDocumentType] = useState<string>("tunnistus")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleAnalyze = () => {
    if (!file) return

    setScanStage("analyzing")
    setProgress(0)

    // Simuleeri analüüsi edenemist
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setScanStage("results")
          return 100
        }
        return prev + 5
      })
    }, 200)
  }

  const handleReset = () => {
    setScanStage("upload")
    setProgress(0)
    setFile(null)
  }

  // Määra dokumendi tüübi põhjal erinevad tulemused
  const getDocumentResults = () => {
    switch (documentType) {
      case "tunnistus":
        return {
          title: "Tunnistus",
          fields: [
            { label: "Õpilase nimi", value: "Michael Brown" },
            { label: "Klass", value: "9. klass" },
            { label: "Õppeaasta", value: "2022/2023" },
            { label: "Keskmine hinne", value: "4.5" },
            { label: "Väljaandja", value: "Tallinna Keskkool" },
          ],
        }
      case "opiraamat":
        return {
          title: "Õpiraamatu väljavõte",
          fields: [
            { label: "Õpilase nimi", value: "Sarah Johnson" },
            { label: "Klass", value: "10. klass" },
            { label: "Õppeained", value: "Matemaatika, Eesti keel, Inglise keel, Ajalugu" },
            { label: "Periood", value: "2022/2023 I poolaasta" },
            { label: "Väljaandja", value: "Tallinna Gümnaasium" },
          ],
        }
      case "kunstimapp":
        return {
          title: "Kunstimapp",
          fields: [
            { label: "Õpilase nimi", value: "Emily Davis" },
            { label: "Tööde arv", value: "12" },
            { label: "Tehnikad", value: "Akvarell, õli, grafiit" },
            { label: "Hinnang", value: "Väga hea" },
            { label: "Soovitused", value: "Sobib kunstiklassi" },
          ],
        }
      case "rajaleidja":
        return {
          title: "Rajaleidja otsus",
          fields: [
            { label: "Õpilase nimi", value: "David Wilson" },
            { label: "Otsuse number", value: "RL-2023-156" },
            { label: "Soovitused", value: "Pikendatud aeg testide sooritamisel" },
            { label: "Kehtivus", value: "2023-2025" },
            { label: "Väljaandja", value: "Rajaleidja Keskus" },
          ],
        }
      default:
        return {
          title: "Dokument",
          fields: [
            { label: "Õpilase nimi", value: "Michael Brown" },
            { label: "Dokumendi ID", value: "DOC-12345" },
            { label: "Kuupäev", value: "12.05.2023" },
          ],
        }
    }
  }

  const documentResults = getDocumentResults()

  return (
    <div className="space-y-6">
      {scanStage === "upload" && (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8">
          <Scan className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">Lae dokument üles analüüsimiseks</h3>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Lae dokument üles, et automaatselt teavet eraldada ja kontrollida
          </p>
          <div className="mt-6 w-full max-w-sm space-y-4">
            <div>
              <Label htmlFor="document-type">Dokumendi tüüp</Label>
              <select
                id="document-type"
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2"
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
              >
                <option value="tunnistus">Tunnistus</option>
                <option value="opiraamat">Õpiraamatu väljavõte</option>
                <option value="kunstimapp">Kunstimapp (kunstiklassi astujatele)</option>
                <option value="rajaleidja">Rajaleidja otsus (erisused õppimisel)</option>
              </select>
            </div>
            <div>
              <Label htmlFor="file-upload">Vali dokument</Label>
              <Input
                id="file-upload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="mt-1"
                onChange={handleFileChange}
              />
            </div>
          </div>
          <Button className="mt-4" disabled={!file} onClick={handleAnalyze}>
            <Scan className="mr-2 h-4 w-4" /> Analüüsi dokument
          </Button>
        </div>
      )}

      {scanStage === "analyzing" && (
        <div className="flex flex-col items-center justify-center rounded-lg border p-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
            <Scan className="h-8 w-8 text-blue-500 animate-pulse" />
          </div>
          <h3 className="mt-4 text-lg font-medium">Dokumendi analüüsimine</h3>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Süsteem analüüsib dokumenti ja eraldab teavet
          </p>
          <div className="mt-6 w-full max-w-md">
            <Progress value={progress} className="h-2" />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Dokumendi analüüsimine...</span>
              <span>{progress}%</span>
            </div>
          </div>
        </div>
      )}

      {scanStage === "results" && (
        <div className="space-y-6">
          <Alert variant="success" className="bg-green-50 text-green-800">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Dokument edukalt analüüsitud</AlertTitle>
            <AlertDescription>Dokument on analüüsitud ja teave on eraldatud.</AlertDescription>
          </Alert>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
                <img
                  src="/placeholder.svg?height=300&width=400"
                  alt="Dokumendi eelvaade"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{file?.name || `${documentResults.title}.pdf`}</span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {file?.type || "PDF"} • {file?.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "1.2 MB"}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border p-4">
                <h3 className="font-medium">Eraldatud teave</h3>
                <div className="mt-2 space-y-2">
                  {documentResults.fields.map((field, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-sm text-muted-foreground">{field.label}</span>
                      <span className="text-sm font-medium">{field.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <h3 className="font-medium">Kontrollimise tulemused</h3>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-green-100 p-1">
                      <AlertCircle className="h-3 w-3 text-green-500" />
                    </div>
                    <span className="text-sm">Dokument tundub autentne</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-green-100 p-1">
                      <AlertCircle className="h-3 w-3 text-green-500" />
                    </div>
                    <span className="text-sm">Teave vastab õpilase andmetele</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-yellow-100 p-1">
                      <AlertCircle className="h-3 w-3 text-yellow-500" />
                    </div>
                    <span className="text-sm">Dokumendi kvaliteet on keskmine</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleReset} variant="outline">
                  Analüüsi teine dokument
                </Button>
                <Button>
                  Salvesta õpilase andmetesse <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
