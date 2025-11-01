"use client"

import { useState } from "react"
import AuthPage from "@/components/auth-page"
import Dashboard from "@/components/dashboard"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userName, setUserName] = useState("")

  const handleLogin = (name: string) => {
    setUserName(name)
    setIsAuthenticated(true)
    localStorage.setItem("userName", name)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUserName("")
    localStorage.removeItem("userName")
    localStorage.removeItem("subjects")
    localStorage.removeItem("schedule")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {!isAuthenticated ? (
        <AuthPage onLogin={handleLogin} />
      ) : (
        <Dashboard userName={userName} onLogout={handleLogout} />
      )}
    </div>
  )
}
