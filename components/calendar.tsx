"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CalendarProps {
  schedule: any[]
}

export default function Calendar({ schedule }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const getScheduleForDay = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return schedule.filter((item) => item.date === dateStr)
  }

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  const subjectColors: { [key: string]: string } = {
    Mathematics: "bg-blue-100 text-blue-700",
    Physics: "bg-purple-100 text-purple-700",
    Chemistry: "bg-green-100 text-green-700",
    History: "bg-yellow-100 text-yellow-700",
    Literature: "bg-pink-100 text-pink-700",
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Study Calendar</h2>
        <p className="text-gray-600">View your scheduled study sessions for each day</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle>{currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</CardTitle>
          <div className="flex gap-2">
            <button onClick={previousMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Day headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-semibold text-gray-600 text-sm py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-2">
              {emptyDays.map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {days.map((day) => {
                const daySchedule = getScheduleForDay(day)
                return (
                  <div
                    key={day}
                    className="aspect-square border border-gray-200 rounded-lg p-2 hover:border-blue-400 transition-colors bg-white"
                  >
                    <div className="font-semibold text-gray-700 text-sm mb-1">{day}</div>
                    <div className="space-y-1">
                      {daySchedule.slice(0, 2).map((item, idx) => (
                        <div
                          key={idx}
                          className={`text-xs px-1.5 py-0.5 rounded truncate ${
                            subjectColors[item.subject] || "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {item.subject}
                        </div>
                      ))}
                      {daySchedule.length > 2 && (
                        <div className="text-xs text-gray-500 px-1.5">+{daySchedule.length - 2} more</div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {schedule.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <p className="text-gray-600">Generate a schedule to see it displayed on the calendar</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
