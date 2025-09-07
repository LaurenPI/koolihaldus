import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Download, FileDown, PieChart } from "lucide-react"

export default function ReportsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
          <Button>
            <FileDown className="mr-2 h-4 w-4" /> Export Data
          </Button>
        </div>

        <Tabs defaultValue="enrollment">
          <TabsList>
            <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="demographics">Demographics</TabsTrigger>
          </TabsList>

          <TabsContent value="enrollment" className="mt-4 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Enrollment by Grade</CardTitle>
                  <CardDescription>Distribution of students across grade levels.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex h-80 items-center justify-center">
                    <BarChart className="h-40 w-40 text-muted-foreground" />
                    <p className="text-center text-sm text-muted-foreground">Chart visualization would appear here</p>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> PNG
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Enrollment Trends</CardTitle>
                  <CardDescription>Monthly enrollment statistics for the current academic year.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex h-80 items-center justify-center">
                    <BarChart className="h-40 w-40 text-muted-foreground" />
                    <p className="text-center text-sm text-muted-foreground">Chart visualization would appear here</p>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> PNG
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Enrollment Summary</CardTitle>
                <CardDescription>Key enrollment metrics and statistics.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border p-4">
                    <div className="text-sm font-medium text-muted-foreground">Total Students</div>
                    <div className="mt-1 text-2xl font-bold">1,234</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      <span className="text-green-500">↑ 5.3%</span> from last year
                    </div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-sm font-medium text-muted-foreground">New Enrollments</div>
                    <div className="mt-1 text-2xl font-bold">256</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      <span className="text-green-500">↑ 12.1%</span> from last year
                    </div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-sm font-medium text-muted-foreground">Pending Applications</div>
                    <div className="mt-1 text-2xl font-bold">42</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      <span className="text-red-500">↓ 3.1%</span> from last month
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="mt-4 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Document Status</CardTitle>
                  <CardDescription>Overview of document submission status.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex h-80 items-center justify-center">
                    <PieChart className="h-40 w-40 text-muted-foreground" />
                    <p className="text-center text-sm text-muted-foreground">Chart visualization would appear here</p>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> PNG
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Document Processing Time</CardTitle>
                  <CardDescription>Average time to process and verify documents.</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex h-80 items-center justify-center">
                    <BarChart className="h-40 w-40 text-muted-foreground" />
                    <p className="text-center text-sm text-muted-foreground">Chart visualization would appear here</p>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> PNG
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" /> CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Document Summary</CardTitle>
                <CardDescription>Key document metrics and statistics.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border p-4">
                    <div className="text-sm font-medium text-muted-foreground">Total Documents</div>
                    <div className="mt-1 text-2xl font-bold">9,872</div>
                    <div className="mt-1 text-xs text-muted-foreground">Across all students</div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-sm font-medium text-muted-foreground">Verified Documents</div>
                    <div className="mt-1 text-2xl font-bold">7,456</div>
                    <div className="mt-1 text-xs text-muted-foreground">75.5% of total documents</div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-sm font-medium text-muted-foreground">Pending Documents</div>
                    <div className="mt-1 text-2xl font-bold">2,416</div>
                    <div className="mt-1 text-xs text-muted-foreground">24.5% of total documents</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="demographics" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Demographics Report</CardTitle>
                <CardDescription>Student demographic information and statistics.</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex h-80 items-center justify-center">
                  <p className="text-center text-sm text-muted-foreground">
                    Demographic data visualization would appear here
                  </p>
                </div>
                <div className="mt-4 flex justify-center">
                  <Button>
                    <Download className="mr-2 h-4 w-4" /> Download Full Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}
