"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Award, Calendar, CheckCircle2, Clock, FileCheck, Gift, Medal, Star, Trophy, Users } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function GamificationPage() {
  const [activeTab, setActiveTab] = useState("leaderboard")

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Dokumentide väljakutse</h1>
          <Button>
            <Gift className="mr-2 h-4 w-4" /> Nõua auhindu
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Sinu progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary bg-primary/10">
                    <Trophy className="h-12 w-12 text-primary" />
                  </div>
                  <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-500 text-white">
                    <Star className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-bold">Kuldtase</h3>
                <p className="text-sm text-muted-foreground">Dokumentide meister</p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Taseme progress</span>
                    <span>Tase 8</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="mt-1 text-xs text-muted-foreground">125 XP järgmise tasemeni</p>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>Esitatud dokumendid</span>
                    <span>42/50</span>
                  </div>
                  <Progress value={84} className="h-2" />
                  <p className="mt-1 text-xs text-muted-foreground">Veel 8, et jõuda plaatinatasemel</p>
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <h3 className="font-medium">Praegune seeria</h3>
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                    <Calendar className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">14 päeva</div>
                    <p className="text-xs text-muted-foreground">Jätka nii lisaauhindade saamiseks!</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="md:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="leaderboard">Edetabel</TabsTrigger>
                <TabsTrigger value="badges">Märgid</TabsTrigger>
                <TabsTrigger value="challenges">Väljakutsed</TabsTrigger>
              </TabsList>

              <TabsContent value="leaderboard" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Parimad dokumentide meistrid</CardTitle>
                    <CardDescription>Töötajad, kes on kontrollinud kõige rohkem dokumente</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          rank: 1,
                          name: "Admin User",
                          role: "Administraator",
                          score: 256,
                          avatar: "/placeholder.svg?height=40&width=40",
                        },
                        {
                          rank: 2,
                          name: "Jane Smith",
                          role: "Õppealajuhataja",
                          score: 218,
                          avatar: "/placeholder.svg?height=40&width=40",
                        },
                        {
                          rank: 3,
                          name: "Robert Johnson",
                          role: "Õpetaja",
                          score: 195,
                          avatar: "/placeholder.svg?height=40&width=40",
                        },
                        {
                          rank: 4,
                          name: "Sina",
                          role: "Administraator",
                          score: 187,
                          avatar: "/placeholder.svg?height=40&width=40",
                          isCurrentUser: true,
                        },
                        {
                          rank: 5,
                          name: "Emily Davis",
                          role: "Õpetaja",
                          score: 164,
                          avatar: "/placeholder.svg?height=40&width=40",
                        },
                      ].map((user) => (
                        <div
                          key={user.rank}
                          className={`flex items-center justify-between rounded-lg border p-4 ${
                            user.isCurrentUser ? "border-primary bg-primary/5" : ""
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                                user.rank === 1
                                  ? "bg-yellow-100 text-yellow-600"
                                  : user.rank === 2
                                    ? "bg-gray-100 text-gray-600"
                                    : user.rank === 3
                                      ? "bg-amber-100 text-amber-600"
                                      : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {user.rank}
                            </div>
                            <Avatar>
                              <AvatarImage src={user.avatar} alt={user.name} />
                              <AvatarFallback>
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">
                                {user.name} {user.isCurrentUser && "(Sina)"}
                              </div>
                              <div className="text-xs text-muted-foreground">{user.role}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold">{user.score}</div>
                            <div className="text-xs text-muted-foreground">Dokumenti</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="badges" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Sinu märgid</CardTitle>
                    <CardDescription>Saavutused, mille oled oma töö käigus teeninud</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                      {[
                        {
                          name: "Kiire kontrollija",
                          description: "Kontrollis 10 dokumenti ühe päeva jooksul",
                          icon: <Clock className="h-8 w-8" />,
                          earned: true,
                        },
                        {
                          name: "Dokumentide meister",
                          description: "Kontrollis kokku 100 dokumenti",
                          icon: <FileCheck className="h-8 w-8" />,
                          earned: true,
                        },
                        {
                          name: "Täiuslik täpsus",
                          description: "100% kontrollimise täpsus kuu aja jooksul",
                          icon: <CheckCircle2 className="h-8 w-8" />,
                          earned: true,
                        },
                        {
                          name: "Meeskonnamängija",
                          description: "Aitas 5 kolleegi dokumentide kontrollimisel",
                          icon: <Users className="h-8 w-8" />,
                          earned: true,
                        },
                        {
                          name: "Varajane lind",
                          description: "Esimene, kes kontrollis dokumente 5 päeva järjest",
                          icon: <Calendar className="h-8 w-8" />,
                          earned: false,
                        },
                        {
                          name: "Järjepidevuse kuningas",
                          description: "Kontrollis dokumente 30 päeva järjest",
                          icon: <Award className="h-8 w-8" />,
                          earned: false,
                        },
                        {
                          name: "Kontrollimise veteran",
                          description: "Üks aasta dokumentide kontrollimist",
                          icon: <Medal className="h-8 w-8" />,
                          earned: false,
                        },
                        {
                          name: "Tehisaru assistent",
                          description: "Kasutas tehisaru skannerit 50 dokumendi jaoks",
                          icon: <Trophy className="h-8 w-8" />,
                          earned: false,
                        },
                      ].map((badge) => (
                        <div
                          key={badge.name}
                          className={`flex flex-col items-center rounded-lg border p-4 text-center ${
                            !badge.earned ? "opacity-50" : ""
                          }`}
                        >
                          <div
                            className={`flex h-16 w-16 items-center justify-center rounded-full ${
                              badge.earned ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {badge.icon}
                          </div>
                          <h3 className="mt-2 font-medium">{badge.name}</h3>
                          <p className="mt-1 text-xs text-muted-foreground">{badge.description}</p>
                          {!badge.earned && (
                            <Badge variant="outline" className="mt-2 text-xs">
                              Lukus
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="challenges" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Aktiivsed väljakutsed</CardTitle>
                    <CardDescription>Täida väljakutseid, et teenida auhindu ja märke</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          title: "Märtsi väljakutse",
                          description: "Kontrolli 50 dokumenti märtsi lõpuks",
                          progress: 42,
                          total: 50,
                          reward: "500 XP + Kuldmärk",
                          deadline: "31. märts 2025",
                          icon: <Calendar className="h-5 w-5" />,
                        },
                        {
                          title: "Täpsuse väljakutse",
                          description: "Säilita 95% täpsus 2 nädala jooksul",
                          progress: 10,
                          total: 14,
                          reward: "300 XP + Eriline avatar",
                          deadline: "20. märts 2025",
                          icon: <CheckCircle2 className="h-5 w-5" />,
                        },
                        {
                          title: "Meeskonna väljakutse",
                          description: "Kontrollige ühiselt 1000 dokumenti",
                          progress: 756,
                          total: 1000,
                          reward: "Meeskonna lõuna + 1000 XP",
                          deadline: "15. aprill 2025",
                          icon: <Users className="h-5 w-5" />,
                        },
                      ].map((challenge, index) => (
                        <div key={index} className="rounded-lg border p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className="rounded-md bg-primary/10 p-2 text-primary">{challenge.icon}</div>
                              <div>
                                <h3 className="font-medium">{challenge.title}</h3>
                                <p className="mt-1 text-sm text-muted-foreground">{challenge.description}</p>
                                <div className="mt-3">
                                  <div className="mb-1 flex justify-between text-xs">
                                    <span>Progress</span>
                                    <span>
                                      {challenge.progress}/{challenge.total}
                                    </span>
                                  </div>
                                  <Progress value={(challenge.progress / challenge.total) * 100} className="h-2" />
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline" className="text-xs">
                                {challenge.deadline}
                              </Badge>
                              <div className="mt-2 text-xs font-medium text-primary">Auhind: {challenge.reward}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
