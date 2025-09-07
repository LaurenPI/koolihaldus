"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle2, Pencil, Save } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

// Huvitundide valikud
const interestClasses = [
  { id: "kunst1", name: "Kunst 1", category: "Kunstiained" },
  { id: "kunst2", name: "Kunst 2", category: "Kunstiained" },
  { id: "keraamika", name: "Keraamika", category: "Kunstiained" },
  { id: "ikt", name: "IKT", category: "Tehnoloogia" },
  { id: "inglise", name: "Võõrkeel (inglise)", category: "Keeled" },
  { id: "vene", name: "Võõrkeel (vene)", category: "Keeled" },
  { id: "vepa", name: "VEPA või KIVA (sots oskused/vaimne tervis)", category: "Sotsiaalsed oskused" },
  { id: "sf4c", name: "Tervislik toitumine (SF4C)", category: "Tervis" },
  { id: "roheline", name: "Roheline kool", category: "Keskkond" },
  { id: "liikumine", name: "Liikumistegevus", category: "Tervis" },
  { id: "rahatarkus", name: "Rahatarkus", category: "Majandus" },
  { id: "loodus", name: "Loodusainete valdkond", category: "Loodus" },
]

// Tehnoloogia rühma valikud
const technologyGroups = [
  { id: "kasitoo", name: "Käsitöö", minGrade: 4 },
  { id: "kodundus", name: "Kodundus", minGrade: 4 },
  { id: "puutoo", name: "Puutöö", minGrade: 4 },
  { id: "digitehnoloogia", name: "Digitehnoloogia", minGrade: 4 },
  { id: "taaskasutus", name: "Taaskasutus", minGrade: 4 },
]

// B-võõrkeele valikud
const secondLanguages = [
  { id: "soome", name: "Soome keel", minGrade: 6 },
  { id: "vene_emakeel", name: "Vene keel (emakeelena)", minGrade: 6 },
  { id: "vene_voorkeelena", name: "Vene keel (võõrkeelena)", minGrade: 6 },
  { id: "prantsuse", name: "Prantsuse keel", minGrade: 6 },
]

// Matemaatika rühma valikud
const mathGroups = [
  { id: "math1", name: "Rühm 1", minGrade: 3 },
  { id: "math2", name: "Rühm 2", minGrade: 3 },
  { id: "math3", name: "Rühm 3", minGrade: 3 },
  { id: "math4", name: "Rühm 4", minGrade: 3 },
]

// Näidisandmed õpilaste huvitundide valikute kohta
const studentChoicesData = {
  STU2025001: {
    interest: "kunst1",
    technology: "kasitoo",
    secondLanguage: "soome",
    mathGroup: "math2",
  },
  STU2025002: {
    interest: "ikt",
    technology: "digitehnoloogia",
    secondLanguage: "vene_voorkeelena",
    mathGroup: "math3",
  },
  STU2025003: {
    interest: "vene",
    technology: "taaskasutus",
    secondLanguage: "prantsuse",
    mathGroup: "math1",
  },
  STU2025004: {
    interest: "ikt",
    technology: "puutoo",
    secondLanguage: "soome",
    mathGroup: "math4",
  },
  STU2025008: {
    interest: "kunst1",
    technology: "kodundus",
    secondLanguage: "vene_emakeel",
    mathGroup: "math2",
  },
}

// Grupeerime huvitunnid kategooriate järgi
const groupedInterestClasses = interestClasses.reduce(
  (acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  },
  {} as Record<string, typeof interestClasses>,
)

interface CurriculumChoicesTabProps {
  studentId: string
  student?: any
}

export function CurriculumChoicesTab({ studentId, student }: CurriculumChoicesTabProps) {
  // Õpilase klass (numbriline väärtus)
  const studentGrade = Number.parseInt(student?.gradeLevel?.replace(/\D/g, "") || "0", 10)

  // Õpilase valikud
  const [selectedInterest, setSelectedInterest] = useState<string>(studentChoicesData[studentId]?.interest || "")
  const [selectedTechnology, setSelectedTechnology] = useState<string>(studentChoicesData[studentId]?.technology || "")
  const [selectedSecondLanguage, setSelectedSecondLanguage] = useState<string>(
    studentChoicesData[studentId]?.secondLanguage || "",
  )
  const [selectedMathGroup, setSelectedMathGroup] = useState<string>(studentChoicesData[studentId]?.mathGroup || "")

  const [isEditing, setIsEditing] = useState(false)
  const [showSaveAlert, setShowSaveAlert] = useState(false)
  const [activeTab, setActiveTab] = useState("huvitunnid")

  // Valikute käsitlejad
  const handleToggleInterest = (choiceId: string) => {
    if (isEditing) {
      setSelectedInterest(choiceId)
    }
  }

  const handleToggleTechnology = (choiceId: string) => {
    if (isEditing) {
      setSelectedTechnology(choiceId)
    }
  }

  const handleToggleSecondLanguage = (choiceId: string) => {
    if (isEditing) {
      setSelectedSecondLanguage(choiceId)
    }
  }

  const handleToggleMathGroup = (choiceId: string) => {
    if (isEditing) {
      setSelectedMathGroup(choiceId)
    }
  }

  const handleSave = () => {
    // Päris rakenduses salvestaks see andmebaasi
    studentChoicesData[studentId] = {
      interest: selectedInterest,
      technology: selectedTechnology,
      secondLanguage: selectedSecondLanguage,
      mathGroup: selectedMathGroup,
    }
    setIsEditing(false)
    setShowSaveAlert(true)
    setTimeout(() => setShowSaveAlert(false), 3000)
  }

  return (
    <div className="space-y-6">
      {showSaveAlert && (
        <Alert className="bg-green-50 text-green-800 border-green-200">
          <CheckCircle2 className="h-4 w-4" />
          <AlertTitle>Muudatused salvestatud</AlertTitle>
          <AlertDescription>Õpilase õppekava valikud on edukalt salvestatud.</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Valikud õppekavas</CardTitle>
          {isEditing ? (
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" /> Salvesta
            </Button>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Pencil className="mr-2 h-4 w-4" /> Muuda
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="huvitunnid">Huvitunnid</TabsTrigger>
              <TabsTrigger value="tehnoloogia">Tehnoloogia</TabsTrigger>
              <TabsTrigger value="voorkeeled">B-võõrkeel</TabsTrigger>
              <TabsTrigger value="matemaatika">Matemaatika</TabsTrigger>
            </TabsList>

            {/* Huvitundide valikud */}
            <TabsContent value="huvitunnid" className="space-y-4">
              <div className="rounded-lg border p-4">
                <h3 className="mb-2 font-medium">Õpilase huvitundide valikud</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {student?.name || "Õpilane"} on valinud {selectedInterest ? 1 : 0} huvitundi.
                  {isEditing ? " Märgi või eemalda valikud allpool." : ""}
                </p>

                {Object.entries(groupedInterestClasses).map(([category, items]) => (
                  <div key={category} className="mb-6">
                    <h4 className="text-sm font-medium mb-2">{category}</h4>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-center space-x-2 p-2 rounded-md cursor-pointer ${
                            !isEditing && selectedInterest !== item.id ? "opacity-70" : ""
                          } ${selectedInterest === item.id ? "bg-blue-50" : ""}`}
                          onClick={() => handleToggleInterest(item.id)}
                        >
                          <Checkbox
                            id={`interest-${item.id}`}
                            checked={selectedInterest === item.id}
                            onCheckedChange={() => handleToggleInterest(item.id)}
                            disabled={!isEditing}
                            className={selectedInterest === item.id ? "text-blue-500 border-blue-500" : ""}
                          />
                          <Label
                            htmlFor={`interest-${item.id}`}
                            className={`cursor-pointer ${!isEditing && selectedInterest !== item.id ? "text-muted-foreground" : ""}`}
                          >
                            {item.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                    {Object.keys(groupedInterestClasses).indexOf(category) <
                      Object.keys(groupedInterestClasses).length - 1 && <Separator className="my-4" />}
                  </div>
                ))}
              </div>

              <div className="rounded-lg border p-4">
                <h3 className="mb-2 font-medium">Valitud huvitund</h3>
                <div className="space-y-2">
                  {selectedInterest ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        <span>{interestClasses.find((c) => c.id === selectedInterest)?.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {interestClasses.find((c) => c.id === selectedInterest)?.category}
                      </span>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Õpilane ei ole valinud ühtegi huvitundi.</p>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Tehnoloogia rühma valikud */}
            <TabsContent value="tehnoloogia" className="space-y-4">
              <>
                <div className="rounded-lg border p-4">
                  <h3 className="mb-2 font-medium">Tehnoloogia rühma valikud (alates 4. klassist)</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {studentGrade < 4
                      ? "Need valikud on mõeldud alates 4. klassist, kuid saad juba tutvuda võimalustega."
                      : "Vali üks tehnoloogia rühm."}
                  </p>

                  <RadioGroup
                    value={selectedTechnology}
                    onValueChange={handleToggleTechnology}
                    disabled={!isEditing || studentGrade < 4}
                    className="space-y-3"
                  >
                    {technologyGroups.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center space-x-2 p-2 rounded-md ${
                          (!isEditing && selectedTechnology !== item.id) || studentGrade < 4 ? "opacity-70" : ""
                        } ${selectedTechnology === item.id ? "bg-blue-50" : ""}`}
                      >
                        <RadioGroupItem
                          id={`tech-${item.id}`}
                          value={item.id}
                          disabled={!isEditing || studentGrade < 4}
                          className={selectedTechnology === item.id ? "text-blue-500 border-blue-500" : ""}
                        />
                        <Label
                          htmlFor={`tech-${item.id}`}
                          className={`cursor-pointer ${(!isEditing && selectedTechnology !== item.id) || studentGrade < 4 ? "text-muted-foreground" : ""}`}
                        >
                          {item.name}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="rounded-lg border p-4">
                  <h3 className="mb-2 font-medium">Valitud tehnoloogia rühm</h3>
                  <div className="space-y-2">
                    {selectedTechnology ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        <span>{technologyGroups.find((c) => c.id === selectedTechnology)?.name}</span>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {studentGrade < 4
                          ? "Tehnoloogia rühma valik on võimalik alates 4. klassist."
                          : "Õpilane ei ole valinud tehnoloogia rühma."}
                      </p>
                    )}
                  </div>
                </div>
              </>
            </TabsContent>

            {/* B-võõrkeele valikud */}
            <TabsContent value="voorkeeled" className="space-y-4">
              <>
                <div className="rounded-lg border p-4">
                  <h3 className="mb-2 font-medium">B-võõrkeele valikud (alates 6. klassist)</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {studentGrade < 6
                      ? "Need valikud on mõeldud alates 6. klassist, kuid saad juba tutvuda võimalustega."
                      : "Vali üks B-võõrkeel."}
                  </p>

                  <RadioGroup
                    value={selectedSecondLanguage}
                    onValueChange={handleToggleSecondLanguage}
                    disabled={!isEditing || studentGrade < 6}
                    className="space-y-3"
                  >
                    {secondLanguages.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center space-x-2 p-2 rounded-md ${
                          (!isEditing && selectedSecondLanguage !== item.id) || studentGrade < 6 ? "opacity-70" : ""
                        } ${selectedSecondLanguage === item.id ? "bg-blue-50" : ""}`}
                      >
                        <RadioGroupItem
                          id={`lang-${item.id}`}
                          value={item.id}
                          disabled={!isEditing || studentGrade < 6}
                          className={selectedSecondLanguage === item.id ? "text-blue-500 border-blue-500" : ""}
                        />
                        <Label
                          htmlFor={`lang-${item.id}`}
                          className={`cursor-pointer ${(!isEditing && selectedSecondLanguage !== item.id) || studentGrade < 6 ? "text-muted-foreground" : ""}`}
                        >
                          {item.name}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="rounded-lg border p-4">
                  <h3 className="mb-2 font-medium">Valitud B-võõrkeel</h3>
                  <div className="space-y-2">
                    {selectedSecondLanguage ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        <span>{secondLanguages.find((c) => c.id === selectedSecondLanguage)?.name}</span>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {studentGrade < 6
                          ? "B-võõrkeele valik on võimalik alates 6. klassist."
                          : "Õpilane ei ole valinud B-võõrkeelt."}
                      </p>
                    )}
                  </div>
                </div>
              </>
            </TabsContent>

            {/* Matemaatika rühma valikud */}
            <TabsContent value="matemaatika" className="space-y-4">
              <>
                <div className="rounded-lg border p-4">
                  <h3 className="mb-2 font-medium">Matemaatika rühma valikud (alates 3. klassist)</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {studentGrade < 3
                      ? "Need valikud on mõeldud alates 3. klassist, kuid saad juba tutvuda võimalustega."
                      : "Vali üks matemaatika rühm."}
                  </p>

                  <RadioGroup
                    value={selectedMathGroup}
                    onValueChange={handleToggleMathGroup}
                    disabled={!isEditing || studentGrade < 3}
                    className="space-y-3"
                  >
                    {mathGroups.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center space-x-2 p-2 rounded-md ${
                          (!isEditing && selectedMathGroup !== item.id) || studentGrade < 3 ? "opacity-70" : ""
                        } ${selectedMathGroup === item.id ? "bg-blue-50" : ""}`}
                      >
                        <RadioGroupItem
                          id={`math-${item.id}`}
                          value={item.id}
                          disabled={!isEditing || studentGrade < 3}
                          className={selectedMathGroup === item.id ? "text-blue-500 border-blue-500" : ""}
                        />
                        <Label
                          htmlFor={`math-${item.id}`}
                          className={`cursor-pointer ${(!isEditing && selectedMathGroup !== item.id) || studentGrade < 3 ? "text-muted-foreground" : ""}`}
                        >
                          {item.name}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="rounded-lg border p-4">
                  <h3 className="mb-2 font-medium">Valitud matemaatika rühm</h3>
                  <div className="space-y-2">
                    {selectedMathGroup ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        <span>{mathGroups.find((c) => c.id === selectedMathGroup)?.name}</span>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {studentGrade < 3
                          ? "Matemaatika rühma valik on võimalik alates 3. klassist."
                          : "Õpilane ei ole valinud matemaatika rühma."}
                      </p>
                    )}
                  </div>
                </div>
              </>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
