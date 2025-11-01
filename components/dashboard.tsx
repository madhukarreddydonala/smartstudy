"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import SubjectForm from "@/components/subject-form"
import ScheduleGenerator from "@/components/schedule-generator"
import Calendar from "@/components/calendar"
import ProgressDashboard from "@/components/progress-dashboard"
import { Menu, LogOut, Plus } from "lucide-react"

interface DashboardProps {
  userName: string
  onLogout: () => void
}

type Tab = "add-subject" | "schedule" | "calendar" | "progress"

export default function Dashboard({ userName, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>("schedule")
  const [subjects, setSubjects] = useState<any[]>([])
  const [schedule, setSchedule] = useState<any[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("subjects")
    if (saved) setSubjects(JSON.parse(saved))
    const savedSchedule = localStorage.getItem("schedule")
    if (savedSchedule) setSchedule(JSON.parse(savedSchedule))
  }, [])

  const handleAddSubject = (subject: any) => {
    const updated = [...subjects, { ...subject, id: Date.now() }]
    setSubjects(updated)
    localStorage.setItem("subjects", JSON.stringify(updated))
  }

  const handleGenerateSchedule = (newSchedule: any[]) => {
    setSchedule(newSchedule)
    localStorage.setItem("schedule", JSON.stringify(newSchedule))
    setActiveTab("schedule")
  }

  const handleDeleteSubject = (id: number) => {
    const updated = subjects.filter((s) => s.id !== id)
    setSubjects(updated)
    localStorage.setItem("subjects", JSON.stringify(updated))
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-6 hidden md:flex flex-col">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-blue-600 mb-2">StudyPlan</h1>
          <p className="text-sm text-gray-600">Welcome, {userName}</p>
        </div>

        <nav className="space-y-3 flex-1">
          <NavButton
            active={activeTab === "add-subject"}
            onClick={() => setActiveTab("add-subject")}
            icon={<Plus size={20} />}
            label="Add Subject"
          />
          <NavButton active={activeTab === "schedule"} onClick={() => setActiveTab("schedule")} label="My Schedule" />
          <NavButton active={activeTab === "calendar"} onClick={() => setActiveTab("calendar")} label="Calendar" />
          <NavButton active={activeTab === "progress"} onClick={() => setActiveTab("progress")} label="Progress" />
        </nav>

        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
        >
          <LogOut size={20} className="mr-2" />
          Logout
        </Button>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden w-full bg-white shadow-md p-4 flex items-center justify-between fixed top-0 left-0 right-0 z-50">
        <h1 className="text-xl font-bold text-blue-600">StudyPlan</h1>
        <Menu size={24} />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto pt-20 md:pt-0">
        <div className="p-6 md:p-8 max-w-6xl">
          {activeTab === "add-subject" && (
            <SubjectForm onAddSubject={handleAddSubject} subjects={subjects} onDelete={handleDeleteSubject} />
          )}
          {activeTab === "schedule" && (
            <ScheduleGenerator subjects={subjects} onGenerateSchedule={handleGenerateSchedule} schedule={schedule} />
          )}
          {activeTab === "calendar" && <Calendar schedule={schedule} />}
          {activeTab === "progress" && <ProgressDashboard subjects={subjects} schedule={schedule} />}
        </div>
      </div>
    </div>
  )
}

interface NavButtonProps {
  active: boolean
  onClick: () => void
  icon?: React.ReactNode
  label: string
}

function NavButton({ active, onClick, icon, label }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
        active ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      {icon}
      {label}
    </button>
  )
}
