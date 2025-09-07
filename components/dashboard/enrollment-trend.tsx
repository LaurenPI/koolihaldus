"use client"
import { useEffect } from "react"

interface EnrollmentTrendProps {
  students: { acceptedDate?: Date | null; enrollmentDate?: Date | null }[]
}

export function EnrollmentTrend({ students }: EnrollmentTrendProps) {
  useEffect(() => {
    // Andmete töötlus joondiagrammi jaoks
    const months = ["Sept", "Okt", "Nov", "Dets", "Jaan", "Veeb", "Märts", "Apr"]

    const monthlyData = students.reduce(
      (acc, student) => {
        const date = student.acceptedDate || student.enrollmentDate
        if (date) {
          const month = new Date(date).getMonth()
          acc[month] = (acc[month] || 0) + 1
        }
        return acc
      },
      {} as Record<number, number>,
    )

    const enrollmentData = Array.from({ length: 8 }, (_, i) => {
      const monthIndex = (new Date().getMonth() - 7 + i + 12) % 12
      return monthlyData[monthIndex] || 0
    })

    // Joondiagrammi andmed
    const chartData = months.map((month, index) => ({
      month,
      students: enrollmentData[index],
    }))

    // Salvesta andmed komponendi state'i (kui vaja)
  }, [students])

  return (
    <div className="relative w-full h-full">
      <svg width="100%" height="300" viewBox="0 0 800 300">
        {/* Taust ja võrgustik */}
        <defs>
          <pattern id="grid" width="40" height="30" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Joondiagramm */}
        <g transform="translate(40, 20)">
          {/* Andmete punktid ja joon */}
          {(() => {
            const months = ["Sept", "Okt", "Nov", "Dets", "Jaan", "Veeb", "Märts", "Apr"]
            const monthlyData = students.reduce(
              (acc, student) => {
                const date = student.acceptedDate || student.enrollmentDate
                if (date) {
                  const month = new Date(date).getMonth()
                  acc[month] = (acc[month] || 0) + 1
                }
                return acc
              },
              {} as Record<number, number>,
            )

            const enrollmentData = Array.from({ length: 8 }, (_, i) => {
              const monthIndex = (new Date().getMonth() - 7 + i + 12) % 12
              return monthlyData[monthIndex] || 0
            })

            const maxValue = Math.max(...enrollmentData) || 1
            const chartWidth = 720
            const chartHeight = 240

            const points = enrollmentData.map((value, index) => {
              const x = (index / (enrollmentData.length - 1)) * chartWidth
              const y = chartHeight - (value / maxValue) * chartHeight
              return { x, y, value, month: months[index] }
            })

            const pathData = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ")

            return (
              <>
                {/* Joon */}
                <path
                  d={pathData}
                  fill="none"
                  stroke="#EDB157"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Punktid */}
                {points.map((point, index) => (
                  <g key={index}>
                    <circle cx={point.x} cy={point.y} r="6" fill="#EDB157" stroke="white" strokeWidth="2" />
                    {/* Väärtuse silt */}
                    <text
                      x={point.x}
                      y={point.y - 15}
                      textAnchor="middle"
                      fontSize="12"
                      fill="#374151"
                      fontWeight="bold"
                    >
                      {point.value}
                    </text>
                    {/* Kuu silt */}
                    <text x={point.x} y={chartHeight + 20} textAnchor="middle" fontSize="12" fill="#6b7280">
                      {point.month}
                    </text>
                  </g>
                ))}
              </>
            )
          })()}
        </g>
      </svg>
    </div>
  )
}
