"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2 } from "lucide-react"

interface SubjectFormProps {
  onAddSubject: (subject: any) => void
  subjects: any[]
  onDelete: (id: number) => void
}

export default function SubjectForm({ onAddSubject, subjects, onDelete }: SubjectFormProps) {
  const [name, setName] = useState("")
  const [deadline, setDeadline] = useState("")
  const [studyHours, setStudyHours] = useState("")
  const [priority, setPriority] = useState("medium")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim() && deadline && studyHours) {
      onAddSubject({
        name,
        deadline,
        studyHours: Number.parseInt(studyHours),
        priority,
      })
      setName("")
      setDeadline("")
      setStudyHours("")
      setPriority("medium")
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Manage Subjects</h2>
        <p className="text-gray-600">Add your courses, set deadlines, and allocate study hours</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Subject</CardTitle>
          <CardDescription>Enter subject details and we'll help you create an optimized schedule</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject Name</label>
                <Input
                  placeholder="e.g., Mathematics, Physics"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Exam/Submission Date</label>
                <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Total Study Hours Needed</label>
                <Input
                  type="number"
                  placeholder="e.g., 40"
                  value={studyHours}
                  onChange={(e) => setStudyHours(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            <Button type="submit" className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white">
              Add Subject
            </Button>
          </form>
        </CardContent>
      </Card>

      {subjects.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Subjects ({subjects.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{subject.name}</h3>
                    <p className="text-sm text-gray-600">
                      {subject.studyHours} hours • Due: {new Date(subject.deadline).toLocaleDateString()}
                    </p>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded mt-2 inline-block ${
                        subject.priority === "high"
                          ? "bg-red-100 text-red-700"
                          : subject.priority === "medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {subject.priority.charAt(0).toUpperCase() + subject.priority.slice(1)}
                    </span>
                  </div>
                  <Button
                    onClick={() => onDelete(subject.id)}
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
