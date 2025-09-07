"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Pencil, Plus, Trash2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

// Mock notes data
const notesData = [
  {
    id: 1,
    title: "Lisainfo kunstihuvi kohta",
    content:
      "Õpilane on osalenud riiklikel kunstivõistlustel. Eelmises koolis kunstiringi liige. Soovib jätkata kunstiõpinguid ka gümnaasiumis.",
    author: "Admin User",
    authorAvatar: "/placeholder.svg?height=32&width=32",
    date: "2023-08-20",
    category: "Lisainfo",
  },
  {
    id: 2,
    title: "Puuduvad erivajaduste dokumendid",
    content:
      "Õpilase eelmine kool mainis erivajaduste teenuseid, kuid dokumente pole veel saadud. Palun võtke vanematega ühendust.",
    author: "Admin User",
    authorAvatar: "/placeholder.svg?height=32&width=32",
    date: "2023-08-15",
    category: "Dokumendid",
  },
  {
    id: 3,
    title: "Esialgne kohtumine",
    content:
      "Toimus esialgne kohtumine õpilase ja vanematega. Nad tulevad Lincoln High School'ist meie täiustatud teadusprogrammi tõttu.",
    author: "Direktor Johnson",
    authorAvatar: "/placeholder.svg?height=32&width=32",
    date: "2023-07-10",
    category: "Kohtumine",
  },
]

interface NotesTabProps {
  studentId: string
}

export function NotesTab({ studentId }: NotesTabProps) {
  const [notes, setNotes] = useState(notesData)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    category: "Lisainfo",
  })

  const handleAddNote = () => {
    // In a real app, this would save to the backend
    const newNoteItem = {
      id: notes.length + 1,
      title: newNote.title,
      content: newNote.content,
      author: "Admin User",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      date: new Date().toISOString().split("T")[0],
      category: newNote.category,
    }

    setNotes([newNoteItem, ...notes])
    setNewNote({
      title: "",
      content: "",
      category: "Lisainfo",
    })
    setIsDialogOpen(false)
  }

  const handleDeleteNote = (id: number) => {
    // In a real app, this would delete from the backend
    setNotes(notes.filter((note) => note.id !== id))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Lisainfo</CardTitle>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Lisa märkus
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Lisa uus märkus</DialogTitle>
                <DialogDescription>Lisa õpilase kohta täiendavat informatsiooni või märkusi.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Pealkiri</Label>
                  <Input
                    id="title"
                    value={newNote.title}
                    onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                    placeholder="Märkuse pealkiri"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Kategooria</Label>
                  <select
                    id="category"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={newNote.category}
                    onChange={(e) => setNewNote({ ...newNote, category: e.target.value })}
                  >
                    <option value="Lisainfo">Lisainfo</option>
                    <option value="Dokumendid">Dokumendid</option>
                    <option value="Kohtumine">Kohtumine</option>
                    <option value="Intervjuu">Intervjuu</option>
                    <option value="Muu">Muu</option>
                  </select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="content">Sisu</Label>
                  <Textarea
                    id="content"
                    value={newNote.content}
                    onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                    placeholder="Märkuse sisu..."
                    className="min-h-[100px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Tühista
                </Button>
                <Button onClick={handleAddNote} disabled={!newNote.title || !newNote.content}>
                  Salvesta
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notes.map((note) => (
              <div key={note.id} className="rounded-lg border p-4">
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{note.title}</h3>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs">{note.category}</span>
                    </div>
                    <p className="mt-2 text-sm">{note.content}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-red-500"
                      onClick={() => handleDeleteNote(note.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={note.authorAvatar || "/placeholder.svg"} alt={note.author} />
                      <AvatarFallback>
                        {note.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{note.author}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{note.date}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
