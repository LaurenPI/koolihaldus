"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { StudentForm } from "@/components/students/student-form"
import { useRouter } from "next/navigation"

export default function AddStudentPage() {
  const router = useRouter()

  const handleAddStudent = (newStudent: any) => {
    // Päris rakenduses salvestaksime andmed andmebaasi
    // Praegu simuleerime seda, et uus õpilane lisatakse nimekirja
    // Andmed salvestatakse localStorage'isse, et neid saaks hiljem kasutada
    try {
      // Loeme olemasolevad õpilased
      const existingStudentsJSON = localStorage.getItem("students")
      const existingStudents = existingStudentsJSON ? JSON.parse(existingStudentsJSON) : []

      // Lisame uue õpilase
      const updatedStudents = [...existingStudents, newStudent]

      // Salvestame uuendatud nimekirja
      localStorage.setItem("students", JSON.stringify(updatedStudents))
    } catch (error) {
      console.error("Viga õpilase salvestamisel:", error)
    }
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Lisa uus õpilane</h1>
        <StudentForm onAddStudent={handleAddStudent} />
      </div>
    </MainLayout>
  )
}
