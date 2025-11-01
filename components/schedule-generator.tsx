"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

interface Subject {
  id: number
  name: string
  deadline: string
  studyHours: number
  priority: string
}

interface ScheduleGeneratorProps {
  subjects: Subject[]
  onGenerateSchedule: (schedule: any[]) => void
  schedule: any[]
}

export default function ScheduleGenerator({ subjects, onGenerateSchedule, schedule }: ScheduleGeneratorProps) {
  const [dailyHours, setDailyHours] = useState("3")
  const [startDate, setStartDate] = useState("")

  const generateSchedule = () => {
    if (!startDate || !dailyHours) return

    const hours = Number.parseInt(dailyHours)
    const start = new Date(startDate)
    const newSchedule: any[] = []

    // Sort subjects by priority and deadline
    const sortedSubjects = [...subjects].sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      const aPriority = priorityOrder[a.priority as keyof typeof priorityOrder] ?? 2
      const bPriority = priorityOrder[b.priority as keyof typeof priorityOrder] ?? 2
      if (aPriority !== bPriority) return aPriority - bPriority
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    })

    const currentDate = new Date(start)
    let subjectIndex = 0
    let hoursAllocated = 0
    let currentSubject = sortedSubjects[0]

    while (subjectIndex < sortedSubjects.length) {
      if (hoursAllocated >= currentSubject.studyHours) {
        subjectIndex++
        hoursAllocated = 0
        if (subjectIndex >= sortedSubjects.length) break
        currentSubject = sortedSubjects[subjectIndex]
      }

      const dateStr = currentDate.toISOString().split("T")[0]
      newSchedule.push({
        date: dateStr,
        subject: currentSubject.name,
        hours,
        dayOfWeek: currentDate.toLocaleDateString("en-US", { weekday: "long" }),
      })

      hoursAllocated += hours
      currentDate.setDate(currentDate.getDate() + 1)
    }

    onGenerateSchedule(newSchedule)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Generate Study Schedule</h2>
        <p className="text-gray-600">Let us create an optimized schedule based on your priorities and deadlines</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-blue-600" />
            Schedule Settings
          </CardTitle>
          <CardDescription>Configure how you want your schedule to be generated</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Daily Study Hours</label>
              <input
                type="number"
                min="1"
                max="8"
                value={dailyHours}
                onChange={(e) => setDailyHours(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <Button
            onClick={generateSchedule}
            disabled={!startDate || !dailyHours || subjects.length === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Generate Schedule
          </Button>
        </CardContent>
      </Card>

      {schedule.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Personalized Study Schedule</CardTitle>
            <CardDescription>Follow this schedule to stay on track with your studies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b-2 border-gray-300">
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700">Date</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700">Day</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700">Subject</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700">Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.slice(0, 20).map((item, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-800">{new Date(item.date).toLocaleDateString()}</td>
                      <td className="px-4 py-3 text-gray-600">{item.dayOfWeek}</td>
                      <td className="px-4 py-3 font-medium text-blue-600">{item.subject}</td>
                      <td className="px-4 py-3 text-gray-800">{item.hours}h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {schedule.length > 20 && (
                <p className="text-center text-gray-600 mt-4">Showing 20 of {schedule.length} entries</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {subjects.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">Add subjects first to generate a schedule</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
