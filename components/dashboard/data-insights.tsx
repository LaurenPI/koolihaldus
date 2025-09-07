"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown, ChevronUp, Lightbulb, TrendingUp, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { cn } from "@/lib/utils"

const insights = [
  {
    id: 1,
    title: "Dokumentide esitamise mustrid",
    description:
      "Õpilased, kes esitavad sünnitunnistuse varakult, esitavad 3x tõenäolisemalt kõik dokumendid õigeaegselt.",
    icon: <TrendingUp className="h-5 w-5" />,
    action: "Loo sihitud meeldetuletuskampaania",
  },
  {
    id: 2,
    title: "Vastuvõtu prognoos",
    description: "Praeguste trendide põhjal on oodata 15% kasvu 9. klassi vastuvõtul järgmisel õppeaastal.",
    icon: <FileText className="h-5 w-5" />,
    action: "Planeeri ressursside jaotus",
  },
  {
    id: 3,
    title: "Protsessi optimeerimine",
    description: "Dokumentide kontrollimine võtab välisõpilaste puhul 2,5x kauem aega. Kaaluge eraldi töötlemist.",
    icon: <Lightbulb className="h-5 w-5" />,
    action: "Vaata töövoog üle",
  },
]

export function DataInsights() {
  const [expandedInsight, setExpandedInsight] = useState<number | null>(null)

  const toggleInsight = (id: number) => {
    setExpandedInsight(expandedInsight === id ? null : id)
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-medium">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          Andmete ülevaated
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className={cn(
              "rounded-lg border p-3 transition-all duration-200",
              expandedInsight === insight.id ? "bg-muted" : "",
            )}
          >
            <div className="flex cursor-pointer items-center justify-between" onClick={() => toggleInsight(insight.id)}>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {insight.icon}
                </div>
                <h3 className="font-medium">{insight.title}</h3>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                {expandedInsight === insight.id ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </div>

            {expandedInsight === insight.id && (
              <div className="mt-3 pl-11">
                <p className="text-sm text-muted-foreground">{insight.description}</p>
                <Button variant="link" className="mt-2 h-auto p-0 text-sm">
                  {insight.action} →
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
