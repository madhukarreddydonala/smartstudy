"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface ProgressDashboardProps {
  subjects: any[]
  schedule: any[]
}

export default function ProgressDashboard({ subjects, schedule }: ProgressDashboardProps) {
  // Calculate study hours by subject
  const subjectStats = subjects.map((subject) => {
    const scheduledHours = schedule.filter((item) => item.subject === subject.name).length * (schedule[0]?.hours || 0)
    return {
      name: subject.name,
      planned: subject.studyHours,
      scheduled: scheduledHours,
    }
  })

  // Calculate weekly statistics
  const weeklyData = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - 6 + i)
    const dateStr = date.toISOString().split("T")[0]
    const hours = schedule.filter((item) => item.date === dateStr).reduce((sum, item) => sum + item.hours, 0)
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      hours,
      date: dateStr,
    }
  })

  const totalPlanned = subjects.reduce((sum, s) => sum + s.studyHours, 0)
  const totalScheduled = schedule.length * (schedule[0]?.hours || 0)
  const averageDaily = Math.round(totalScheduled / (schedule.length > 0 ? Math.ceil(schedule.length / 7) : 1))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Study Progress & Analytics</h2>
        <p className="text-gray-600">Track your study efforts and visualize your progress</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Study Hours Planned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{totalPlanned}</div>
            <p className="text-xs text-gray-500 mt-2">Across {subjects.length} subjects</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Scheduled Study Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{totalScheduled}</div>
            <p className="text-xs text-gray-500 mt-2">In your current schedule</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Average Daily Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">{averageDaily}</div>
            <p className="text-xs text-gray-500 mt-2">Per study day</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {schedule.length > 0 && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Weekly Study Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="hours" stroke="#3b82f6" name="Study Hours" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Study Hours by Subject</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="planned" fill="#3b82f6" name="Planned Hours" />
                  <Bar dataKey="scheduled" fill="#10b981" name="Scheduled Hours" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}

      {subjects.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">Add subjects and generate a schedule to see your progress analytics</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
