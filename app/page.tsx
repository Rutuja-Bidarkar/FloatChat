"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, FlaskConical, BarChart3, Brain, Shield, Eye } from "lucide-react"
import { ScientistAuth } from "@/components/scientist-auth"
import { ScientistDashboard } from "@/components/scientist-dashboard"
import { UserDashboard } from "@/components/user-dashboard"
import { UserVisualize } from "@/components/user-visualize"
import { ScientistVisualize } from "@/components/scientist-visualize"

export default function HomePage() {
  const [selectedPortal, setSelectedPortal] = useState<"user" | "scientist" | null>(null)

  if (selectedPortal === "user") {
    return <UserPortal onBack={() => setSelectedPortal(null)} />
  }

  if (selectedPortal === "scientist") {
    return <ScientistPortal onBack={() => setSelectedPortal(null)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Research Portal System</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Access specialized portals designed for different user types with advanced AI assistance and visualization
            capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* User Portal Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-300">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl text-gray-900">User Portal</CardTitle>
              <CardDescription className="text-gray-600">
                General access portal with AI-powered query assistance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">Advanced Visualization Tools</span>
                </div>
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">AI Assistant for All Queries</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">Interactive Data Analysis</span>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Public Access</Badge>
                <Badge variant="outline">AI Powered</Badge>
              </div>
              <Button onClick={() => setSelectedPortal("user")} className="w-full bg-blue-600 hover:bg-blue-700">
                Enter User Portal
              </Button>
            </CardContent>
          </Card>

          {/* Scientist Portal Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-300">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FlaskConical className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-gray-900">Scientist Portal</CardTitle>
              <CardDescription className="text-gray-600">
                Secure access for researchers with advanced tools
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Scientist ID Authentication</span>
                </div>
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Specialized AI Assistant</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Advanced Visualization Types</span>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">Secure Access</Badge>
                <Badge variant="outline">Research Tools</Badge>
              </div>
              <Button onClick={() => setSelectedPortal("scientist")} className="w-full bg-green-600 hover:bg-green-700">
                Enter Scientist Portal
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// User Portal Component
function UserPortal({ onBack }: { onBack: () => void }) {
  const [activeSection, setActiveSection] = useState<"dashboard" | "visualize">("dashboard")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack}>
                ← Back
              </Button>
              <div className="flex items-center gap-2">
                <Users className="w-6 h-6 text-blue-600" />
                <h1 className="text-xl font-semibold text-gray-900">User Portal</h1>
              </div>
            </div>
            <Badge variant="outline">Public Access</Badge>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveSection("dashboard")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeSection === "dashboard"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveSection("visualize")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeSection === "visualize"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Visualize
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeSection === "dashboard" && <UserDashboard />}
        {activeSection === "visualize" && <UserVisualize />}
      </main>
    </div>
  )
}

// Scientist Portal Component
function ScientistPortal({ onBack }: { onBack: () => void }) {
  const [scientistData, setScientistData] = useState<{ id: string; name: string; department: string } | null>(null)
  const [activeSection, setActiveSection] = useState<"dashboard" | "visualize">("dashboard")

  if (!scientistData) {
    return <ScientistAuth onAuth={(data) => setScientistData(data)} onBack={onBack} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack}>
                ← Back
              </Button>
              <div className="flex items-center gap-2">
                <FlaskConical className="w-6 h-6 text-green-600" />
                <h1 className="text-xl font-semibold text-gray-900">Scientist Portal</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Authenticated</Badge>
              <Button variant="outline" size="sm" onClick={() => setScientistData(null)}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveSection("dashboard")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeSection === "dashboard"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveSection("visualize")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeSection === "visualize"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Visualize
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeSection === "dashboard" && <ScientistDashboard scientistData={scientistData} />}
        {activeSection === "visualize" && <ScientistVisualize />}
      </main>
    </div>
  )
}
