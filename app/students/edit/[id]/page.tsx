import { MainLayout } from "@/components/layout/main-layout"
import { StudentForm } from "@/components/students/student-form"

// Näidisandmed õpilase jaoks
const mockStudent = {
  id: "STU2025001",
  firstName: "John",
  lastName: "Smith",
  email: "john.smith@example.com",
  phone: "(555) 123-4567",
  address: "123 Student Lane, Springfield, IL 62704",
  dateOfBirth: "2007-05-15",
  gradeLevel: "10. klass",
  classLetter: "A",
  parentName: "Robert & Mary Smith",
  parentEmail: "rsmith@example.com",
  parentPhone: "(555) 987-6543",
  emergencyContact: "Jane Smith (Aunt) - (555) 456-7890",
  avatar: "/placeholder.svg?height=128&width=128",
  additionalInfo: "Õpilane on osalenud riiklikel kunstivõistlustel. Eelmises koolis kunstiringi liige.",
}

export default function EditStudentPage({ params }: { params: { id: string } }) {
  // Päris rakenduses laeks see andmed andmebaasist ID põhjal
  const studentId = params.id

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Muuda õpilase andmeid</h1>
        <StudentForm student={mockStudent} isEditing={true} />
      </div>
    </MainLayout>
  )
}
