"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { RoleSwitcher } from "../role-switcher"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AlertTriangle, CheckCircle, Clock, FileText, HelpCircle, Info } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function SettingsPage() {
  const [currentRole, setCurrentRole] = useState<"admin" | "principal" | "teacher" | "class-teacher" | "assistant">(
    "admin",
  )

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-2xl font-bold tracking-tight">Seaded</h1>
          <RoleSwitcher currentRole={currentRole} onRoleChange={setCurrentRole} />
        </div>

        <Tabs defaultValue="general">
          <TabsList>
            <TabsTrigger value="general">Üldine</TabsTrigger>
            <TabsTrigger value="statuses">Staatused</TabsTrigger>
            <TabsTrigger value="notifications">Teavitused</TabsTrigger>
            <TabsTrigger value="permissions">Õigused</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Kooli informatsioon</CardTitle>
                <CardDescription>Uuenda kooli põhiandmeid.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="school-name">Kooli nimi</Label>
                    <Input id="school-name" defaultValue="Tallinna Kunstigümnaasium" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="school-code">Kooli kood</Label>
                    <Input id="school-code" defaultValue="TKG-2025" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="address">Aadress</Label>
                    <Input id="address" defaultValue="Kopli 102a" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="city">Linn</Label>
                    <Input id="city" defaultValue="Tallinn" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="grid gap-2">
                    <Label htmlFor="state">Maakond</Label>
                    <Input id="state" defaultValue="Harjumaa" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="zip">Postiindeks</Label>
                    <Input id="zip" defaultValue="11711" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="country">Riik</Label>
                    <Input id="country" defaultValue="Eesti" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input id="phone" defaultValue="661 6891" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">E-post</Label>
                    <Input id="email" defaultValue="kool@kunst.edu.ee" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button>Salvesta muudatused</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Õppeaasta seaded</CardTitle>
                <CardDescription>Seadista praegune õppeaasta ja vastuvõtuperioodid.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="academic-year">Praegune õppeaasta</Label>
                    <Input id="academic-year" defaultValue="2024-2025" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="semester">Praegune semester</Label>
                    <Input id="semester" defaultValue="Kevad 2025" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="enrollment-start">Vastuvõtu alguskuupäev</Label>
                    <Input id="enrollment-start" type="date" defaultValue="2024-03-01" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="enrollment-end">Vastuvõtu lõppkuupäev</Label>
                    <Input id="enrollment-end" type="date" defaultValue="2024-06-15" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button>Salvesta muudatused</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statuses" className="mt-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Staatuste selgitused</CardTitle>
                <CardDescription>Ülevaade süsteemis kasutatavatest staatustest ja nende tähendustest.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="mb-4 text-lg font-medium">Dokumentide staatused</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 rounded-lg border p-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">Valmis</h4>
                          <Badge className="bg-gray-100 text-gray-800">Valmis</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Dokument on esitatud, kontrollitud ja kinnitatud. Kõik nõuded on täidetud ja dokument on
                          kehtiv. Valmis dokumendid ei vaja enam täiendavat tähelepanu.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border p-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100">
                        <Clock className="h-4 w-4 text-yellow-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">Ootel</h4>
                          <Badge className="bg-yellow-100 text-yellow-800">Ootel</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Dokument on esitatud, kuid ootab kontrollimist või kinnitamist. Ootel dokumendid vajavad
                          administraatori või õpetaja tähelepanu ja kinnitamist.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border p-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">Puudu</h4>
                          <Badge className="bg-red-100 text-red-800">Puudu</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Dokument on nõutud, kuid pole veel esitatud. Puuduvad dokumendid vajavad õpilase või
                          lapsevanema tähelepanu ja esitamist.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-4 text-lg font-medium">Intervjuu staatused</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 rounded-lg border p-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">Läbi viidud</h4>
                          <Badge className="bg-green-100 text-green-800">Läbi viidud</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Intervjuu on toimunud ja lõpetatud. Intervjuu märkmed ja protokoll on lisatud süsteemi.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border p-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                        <Clock className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">Planeeritud</h4>
                          <Badge className="bg-blue-100 text-blue-800">Planeeritud</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Intervjuu on planeeritud kindlaks kuupäevaks ja kellaajaks. Osalejad on teavitatud.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border p-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">Planeerimata</h4>
                          <Badge className="bg-red-100 text-red-800">Planeerimata</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Intervjuu on vajalik, kuid pole veel planeeritud. Vajab administraatori tähelepanu.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-4 text-lg font-medium">Vastuvõtu staatused</h3>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-800">Vastuvõetud</Badge>
                          <span>Õpilane on ametlikult kooli vastu võetud</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground">
                          Õpilane on läbinud kogu vastuvõtuprotsessi, kõik vajalikud dokumendid on esitatud ja
                          kinnitatud, ning õpilane on ametlikult kooli nimekirja lisatud. Õpilane saab alustada õppetööd
                          vastavalt õppekavale.
                        </p>
                        <div className="mt-2 rounded-md bg-muted p-2 text-sm">
                          <p className="font-medium">Nõuded staatuse saavutamiseks:</p>
                          <ul className="mt-1 list-inside list-disc">
                            <li>Kõik nõutud dokumendid on esitatud ja kinnitatud</li>
                            <li>Intervjuu on läbi viidud (kui nõutud)</li>
                            <li>Vastuvõtukomisjoni otsus on positiivne</li>
                            <li>Õppemaks või registreerimistasu on tasutud (kui nõutud)</li>
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-blue-100 text-blue-800">Ootel</Badge>
                          <span>Vastuvõtuotsus on ootel</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground">
                          Õpilase avaldus on läbivaatamisel, kuid lõplikku otsust pole veel tehtud. See võib olla
                          tingitud vajadusest koguda täiendavat informatsiooni või oodata vastuvõtukomisjoni otsust.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-red-100 text-red-800">Tagasi lükatud</Badge>
                          <span>Õpilase avaldus on tagasi lükatud</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground">
                          Õpilase avaldus on läbi vaadatud ja tagasi lükatud. Põhjused võivad olla erinevad, näiteks
                          ebapiisavad akadeemilised tulemused, kohtade puudumine või muud kriteeriumid, mis ei ole
                          täidetud.
                        </p>
                        <div className="mt-2 rounded-md bg-muted p-2 text-sm">
                          <p className="font-medium">Oluline:</p>
                          <p>Tagasilükkamise põhjus tuleb alati dokumenteerida ja õpilasele/lapsevanemale selgitada.</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-4 text-lg font-medium">Kohandatud staatused</h3>
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Kohandatud staatuste haldamine</h4>
                      <Button size="sm">
                        <Info className="mr-2 h-4 w-4" /> Lisa uus staatus
                      </Button>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Administraatorid saavad luua ja hallata kohandatud staatusi vastavalt kooli vajadustele.
                      Kohandatud staatused võimaldavad paindlikumat õpilaste ja dokumentide haldamist.
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between rounded-md bg-muted p-2">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-purple-100 text-purple-800">Erivajadustega</Badge>
                          <span className="text-sm">Õpilane vajab eritähelepanu või -tingimusi</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <HelpCircle className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between rounded-md bg-muted p-2">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-orange-100 text-orange-800">Ootejärjekorras</Badge>
                          <span className="text-sm">Õpilane on ootejärjekorras koha vabanemisel</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <HelpCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Staatuste töövoog</CardTitle>
                <CardDescription>Kuidas staatused muutuvad protsessi käigus</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border p-4">
                  <h3 className="mb-4 font-medium">Dokumentide staatuste töövoog</h3>
                  <div className="relative">
                    <div className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 bg-gray-200"></div>
                    <div className="relative flex justify-between">
                      <div className="flex flex-col items-center">
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-red-500 bg-red-50">
                          <FileText className="h-6 w-6 text-red-500" />
                        </div>
                        <div className="mt-2 text-center">
                          <div className="font-medium">Puudu</div>
                          <div className="text-xs text-muted-foreground">Dokument on nõutud, kuid pole esitatud</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-yellow-500 bg-yellow-50">
                          <Clock className="h-6 w-6 text-yellow-500" />
                        </div>
                        <div className="mt-2 text-center">
                          <div className="font-medium">Ootel</div>
                          <div className="text-xs text-muted-foreground">Dokument on esitatud, ootab kontrollimist</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-green-500 bg-green-50">
                          <CheckCircle className="h-6 w-6 text-green-500" />
                        </div>
                        <div className="mt-2 text-center">
                          <div className="font-medium">Valmis</div>
                          <div className="text-xs text-muted-foreground">Dokument on kontrollitud ja kinnitatud</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Teavituste eelistused</CardTitle>
                <CardDescription>Seadista, kuidas soovid teavitusi saada.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>E-posti teavitused</Label>
                      <p className="text-sm text-muted-foreground">Saa e-posti teavitusi oluliste uuenduste kohta.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Dokumentide esitamise teavitused</Label>
                      <p className="text-sm text-muted-foreground">Saa teavitusi, kui esitatakse uusi dokumente.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Õpilaste vastuvõtu teavitused</Label>
                      <p className="text-sm text-muted-foreground">Saa teavitusi uute õpilaste vastuvõtu kohta.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Süsteemi hoolduse teavitused</Label>
                      <p className="text-sm text-muted-foreground">Saa teavitusi planeeritud hoolduste kohta.</p>
                    </div>
                    <Switch />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button>Salvesta eelistused</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="permissions" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Rollide õigused</CardTitle>
                <CardDescription>Seadista erinevate kasutajarollide juurdepääsuõigused.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium">Administraator</h3>
                    <p className="text-sm text-muted-foreground">
                      Täielik juurdepääs kõigile süsteemi funktsioonidele ja seadetele.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Direktor</h3>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Vaata kõiki õpilaste andmeid</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Muuda kooli seadeid</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Halda töötajate kontosid</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Juhiabi</h3>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Vaata kõiki õpilaste andmeid</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Muuda õpilaste andmeid</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Kontrolli dokumente</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Klassijuhataja</h3>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Vaata määratud õpilasi</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Vaata õpilaste dokumente</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Muuda õpilaste andmeid</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Õpetaja</h3>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Vaata määratud õpilasi</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Vaata õpilaste hindeid</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Lisa hindeid</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button>Salvesta õigused</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}
