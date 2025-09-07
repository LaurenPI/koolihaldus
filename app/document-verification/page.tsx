"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, CheckCircle2, Download, FileCheck, Search, Upload, X, Clock } from "lucide-react"
import { DocumentVerifier } from "@/components/document-verification/document-verifier"
// Impordi DocumentAnalyzer DocumentScanner-i asemel
import { DocumentAnalyzer } from "@/components/document-verification/document-analyzer"

export default function DocumentVerificationPage() {
  const [activeTab, setActiveTab] = useState("queue")

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Dokumentide kontrollimine</h1>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Otsi dokumente..." className="w-full rounded-md pl-8 md:w-[300px]" />
            </div>
            <Button>
              <Upload className="mr-2 h-4 w-4" /> Lae dokument üles
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="text-base font-medium">Kontrollimise statistika</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-yellow-100 p-1">
                    <Clock className="h-4 w-4 text-yellow-500" />
                  </div>
                  <div className="text-sm font-medium">Ootel</div>
                </div>
                <div className="mt-1 text-2xl font-bold">42</div>
              </div>

              <div className="rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-green-100 p-1">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  </div>
                  <div className="text-sm font-medium">Kontrollitud täna</div>
                </div>
                <div className="mt-1 text-2xl font-bold">18</div>
              </div>

              <div className="rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-red-100 p-1">
                    <X className="h-4 w-4 text-red-500" />
                  </div>
                  <div className="text-sm font-medium">Tagasi lükatud</div>
                </div>
                <div className="mt-1 text-2xl font-bold">5</div>
              </div>

              <div className="rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-blue-100 p-1">
                    <AlertTriangle className="h-4 w-4 text-blue-500" />
                  </div>
                  <div className="text-sm font-medium">Vajab ülevaatamist</div>
                </div>
                <div className="mt-1 text-2xl font-bold">12</div>
              </div>
            </CardContent>
          </Card>

          <div className="md:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="queue">Kontrollimise järjekord</TabsTrigger>
                {/* Muuda TabsTrigger tekst */}
                <TabsTrigger value="scanner">Dokumentide analüsaator</TabsTrigger>
                <TabsTrigger value="history">Kontrollimise ajalugu</TabsTrigger>
              </TabsList>

              <TabsContent value="queue" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Kontrollimist ootavad dokumendid</CardTitle>
                    <CardDescription>Vaata üle ja kontrolli esitatud dokumente</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <DocumentVerifier />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="scanner" className="mt-4">
                <Card>
                  {/* Muuda CardTitle ja CardDescription */}
                  <CardHeader>
                    <CardTitle>Dokumentide analüsaator</CardTitle>
                    <CardDescription>Skanni ja eralda automaatselt teavet dokumentidest</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* Asenda DocumentScanner DocumentAnalyzer-iga */}
                    <DocumentAnalyzer />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Kontrollimise ajalugu</CardTitle>
                    <CardDescription>Hiljuti kontrollitud dokumendid</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between rounded-lg border p-4">
                          <div className="flex items-center gap-4">
                            <div className="rounded-md bg-green-100 p-2">
                              <FileCheck className="h-5 w-5 text-green-500" />
                            </div>
                            <div>
                              <div className="font-medium">Sünnitunnistus</div>
                              <div className="text-sm text-muted-foreground">Õpilane: John Smith (STU2025001)</div>
                              <div className="mt-1 text-xs text-muted-foreground">
                                Kontrollis: Admin User • 10. märts 2025
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
