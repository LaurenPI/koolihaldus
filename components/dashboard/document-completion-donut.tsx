"use client"

import { useEffect, useRef } from "react"

interface DocumentCompletionDonutProps {
  students: Array<{
    documentStatus: string
  }>
}

export function DocumentCompletionDonut({ students }: DocumentCompletionDonutProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Eemalda sisemised andmed ja kasuta props'idest saadud andmeid
  const completedCount = students.filter((student) => student.documentStatus === "Täielik").length
  const pendingCount = students.filter((student) => student.documentStatus === "Ootel").length
  const missingCount = students.filter((student) => student.documentStatus === "Puudulik").length
  const totalCount = students.length

  // Arvutame protsendid
  const completedPercentage = Math.round((completedCount / totalCount) * 100)
  const pendingPercentage = Math.round((pendingCount / totalCount) * 100)
  const missingPercentage = Math.round((missingCount / totalCount) * 100)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Määra lõuendi mõõtmed
    canvas.width = 200
    canvas.height = 200

    // Andmed rõngasdiagrammi jaoks
    const data = [
      { value: completedPercentage, color: "#15803d", label: "Valmis" }, // tumedam roheline
      { value: pendingPercentage, color: "#eab308", label: "Ootel" }, // tumedam kollane
      { value: missingPercentage, color: "#ef4444", label: "Puudu" }, // tumedam punane
    ]

    const total = data.reduce((sum, item) => sum + item.value, 0)
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(centerX, centerY) * 0.8
    const innerRadius = radius * 0.6

    // Joonista rõngasdiagrammi segmendid
    let startAngle = -Math.PI / 2
    data.forEach((item) => {
      const sliceAngle = (2 * Math.PI * item.value) / total

      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle)
      ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true)
      ctx.closePath()

      ctx.fillStyle = item.color
      ctx.fill()

      startAngle += sliceAngle
    })

    // Joonista keskmine tekst
    ctx.fillStyle = "#000"
    ctx.font = "bold 24px Inter, sans-serif"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(`${completedPercentage}%`, centerX, centerY - 10)

    ctx.fillStyle = "#6b7280"
    ctx.font = "14px Inter, sans-serif"
    ctx.fillText("Valmis", centerX, centerY + 15)
  }, [])

  return (
    <div className="flex flex-col items-center">
      <canvas ref={canvasRef} className="max-w-full" />
      <div className="mt-4 flex w-full justify-between text-sm">
        {[
          { label: "Valmis", color: "#15803d", value: completedCount.toString() },
          { label: "Ootel", color: "#eab308", value: pendingCount.toString() },
          { label: "Puudu", color: "#ef4444", value: missingCount.toString() },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }}></div>
            <div>
              <div className="font-medium">{item.label}</div>
              <div className="text-xs text-muted-foreground">{item.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
