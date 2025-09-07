"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { useState, useEffect } from "react"

const deadlines = [
  {
    id: 1,
    title: "Dokumentide esitamise tähtaeg",
    date: "15. märts 2025",
    timeLeft: "2 päeva jäänud",
    urgent: true,
  },
  {
    id: 2,
    title: "Intervjuude toimumise meeldetuletus",
    date: "20. märts 2025",
    timeLeft: "7 päeva jäänud",
    urgent: false,
  },
  {
    id: 3,
    title: "Lastevanemate koosolek",
    date: "25. märts 2025",
    timeLeft: "12 päeva jäänud",
    urgent: false,
  },
]

const reminderTimeOptions = [
  { value: "2", label: "2 tundi enne", hours: 2 },
  { value: "6", label: "6 tundi enne", hours: 6 },
  { value: "12", label: "12 tundi enne", hours: 12 },
  { value: "24", label: "1 päev enne", hours: 24 },
  { value: "48", label: "2 päeva enne", hours: 48 },
  { value: "72", label: "3 päeva enne", hours: 72 },
  { value: "120", label: "5 päeva enne", hours: 120 },
  { value: "168", label: "1 nädal enne", hours: 168 },
  { value: "336", label: "2 nädalat enne", hours: 336 },
  { value: "720", label: "1 kuu enne", hours: 720 },
]

export function UpcomingDeadlines() {
  const { toast } = useToast()
  const [setReminders, setSetReminders] = useState<number[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedDeadline, setSelectedDeadline] = useState<(typeof deadlines)[0] | null>(null)
  const [selectedTime, setSelectedTime] = useState("24")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    const existingReminders = JSON.parse(localStorage.getItem("deadlineReminders") || "[]")
    const reminderIds = existingReminders.map((reminder: any) => reminder.id)
    setSetReminders(reminderIds)
  }, [])

  const handleOpenDialog = (deadline: (typeof deadlines)[0]) => {
    setSelectedDeadline(deadline)
    setSelectedTime("24")
    setNotes("")
    setIsDialogOpen(true)
  }

  const handleConfirmReminder = async () => {
    if (!selectedDeadline) return

    try {
      setIsDialogOpen(false)

      // Simulate API call to set reminder
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const selectedOption = reminderTimeOptions.find((option) => option.value === selectedTime)
      const reminderDate = new Date(Date.now() + (selectedOption?.hours || 24) * 60 * 60 * 1000)

      // Store reminder in localStorage for persistence
      const existingReminders = JSON.parse(localStorage.getItem("deadlineReminders") || "[]")
      const newReminder = {
        id: selectedDeadline.id,
        title: selectedDeadline.title,
        setAt: new Date().toISOString(),
        reminderDate: reminderDate.toISOString(),
        reminderTime: selectedOption?.label || "1 päev enne",
        notes: notes,
      }

      const updatedReminders = [...existingReminders, newReminder]
      localStorage.setItem("deadlineReminders", JSON.stringify(updatedReminders))

      setSetReminders((prev) => [...prev, selectedDeadline.id])

      toast({
        title: "Meeldetuletus seadistatud ✓",
        description: `Meeldetuletus "${selectedDeadline.title}" kohta on seadistatud ${selectedOption?.label}.`,
        duration: 3000,
      })
    } catch (error) {
      console.error("Error setting reminder:", error)
      toast({
        title: "Viga",
        description: "Meeldetuletuse seadistamisel tekkis viga. Palun proovige uuesti.",
        variant: "destructive",
        duration: 3000,
      })
    }
  }

  return (
    <>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-medium">
            <Calendar className="h-5 w-5 text-orange-500" />
            Lähenevad tähtajad
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {deadlines.map((deadline) => (
            <div key={deadline.id} className="flex items-start justify-between rounded-lg border p-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{deadline.title}</h3>
                  {deadline.urgent && (
                    <Badge variant="destructive" className="text-[10px]">
                      Kiire
                    </Badge>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{deadline.date}</span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs font-medium text-orange-500">
                  <Clock className="h-3 w-3" />
                  <span>{deadline.timeLeft}</span>
                </div>
              </div>
              <Button
                variant={setReminders.includes(deadline.id) ? "default" : "outline"}
                size="sm"
                className="h-8"
                disabled={setReminders.includes(deadline.id)}
                onClick={() => handleOpenDialog(deadline)}
              >
                {setReminders.includes(deadline.id) ? "Seadistatud ✓" : "Tuleta meelde"}
              </Button>
            </div>
          ))}
          <Button variant="ghost" className="w-full text-sm">
            Vaata kõiki tähtaegu
          </Button>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Meeldetuletuse seadistamine</DialogTitle>
            <DialogDescription>Seadista meeldetuletus tähtaja "{selectedDeadline?.title}" jaoks.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Millal soovid meeldetuletust?</Label>
              <RadioGroup value={selectedTime} onValueChange={setSelectedTime}>
                <div className="grid grid-cols-2 gap-2">
                  {reminderTimeOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value} className="text-sm">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-sm font-medium">
                Lisainfo (valikuline)
              </Label>
              <Textarea
                id="notes"
                placeholder="Lisa märkusi meeldetuletuse kohta..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Tühista
            </Button>
            <Button onClick={handleConfirmReminder}>Seadista meeldetuletus</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
