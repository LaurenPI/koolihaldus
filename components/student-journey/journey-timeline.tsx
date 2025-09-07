import { Badge } from "@/components/ui/badge"
import { Calendar, CheckCircle2, Clock, FileCheck, FileText, UserCheck } from "lucide-react"

interface Student {
  id: string
  name: string
  journeyStage: string
  completionPercentage: number
}

interface StudentJourneyTimelineProps {
  student: Student
}

export function StudentJourneyTimeline({ student }: StudentJourneyTimelineProps) {
  // Näidisandmed ajatelje sündmuste jaoks
  const timelineEvents = [
    {
      id: 1,
      title: "Avaldus esitatud",
      date: "1. juuli 2023",
      description: "Esialgne avaldus esitatud veebiportaali kaudu",
      icon: <FileText className="h-5 w-5" />,
      status: "completed",
    },
    {
      id: 2,
      title: "Avaldus üle vaadatud",
      date: "5. juuli 2023",
      description: "Avaldus üle vaadatud ja heaks kiidetud vastuvõtumeeskonna poolt",
      icon: <FileCheck className="h-5 w-5" />,
      status: "completed",
    },
    {
      id: 3,
      title: "Dokumendid esitatud",
      date: "15. juuli 2023",
      description: "Vajalikud dokumendid üles laaditud õpilase portaali",
      icon: <FileText className="h-5 w-5" />,
      status: "completed",
    },
    {
      id: 4,
      title: "Dokumentide kontrollimine",
      date: "Käsil",
      description: "Dokumendid administratiivtöötajate poolt ülevaatamisel",
      icon: <Clock className="h-5 w-5" />,
      status:
        student.journeyStage === "Dokumentide kontrollimine"
          ? "current"
          : student.journeyStage === "Vastuvõetud"
            ? "completed"
            : "upcoming",
    },
    {
      id: 5,
      title: "Vastuvõtt kinnitatud",
      date: student.journeyStage === "Vastuvõetud" ? "15. august 2023" : "Ootel",
      description: "Õpilane ametlikult koolisüsteemi vastuvõetud",
      icon: <UserCheck className="h-5 w-5" />,
      status: student.journeyStage === "Vastuvõetud" ? "current" : "upcoming",
    },
  ]

  return (
    <div className="space-y-4">
      {timelineEvents.map((event, index) => (
        <div key={event.id} className="relative pl-8">
          {/* Ajatelje ühendaja */}
          {index < timelineEvents.length - 1 && (
            <div
              className={`absolute left-[18px] top-8 h-full w-0.5 ${
                event.status === "completed" ? "bg-green-200" : "bg-gray-200"
              }`}
            ></div>
          )}

          {/* Sündmuse marker */}
          <div
            className={`absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full ${
              event.status === "completed" ? "bg-green-100" : event.status === "current" ? "bg-blue-100" : "bg-gray-100"
            }`}
          >
            {event.status === "completed" ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : event.icon}
          </div>

          {/* Sündmuse sisu */}
          <div className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{event.title}</h3>
              {event.status === "current" && <Badge variant="outline">Käsil</Badge>}
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{event.date}</span>
            </div>
            <p className="mt-2 text-sm">{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
