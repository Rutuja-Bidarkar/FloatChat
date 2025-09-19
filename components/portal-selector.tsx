"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, FlaskConical, BarChart3, Brain, Shield, Zap } from "lucide-react"

interface PortalSelectorProps {
  onSelectPortal: (portal: "user" | "scientist") => void
}

export function PortalSelector({ onSelectPortal }: PortalSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 pt-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Research Portal System</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your portal to access specialized tools and AI-powered insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* User Portal */}
          <Card className="relative overflow-hidden border-2 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                  General Access
                </Badge>
              </div>
              <CardTitle className="text-2xl text-gray-900">User Portal</CardTitle>
              <CardDescription className="text-gray-600">
                Access user-friendly visualizations and get AI assistance for all your research queries
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-700">Interactive Data Visualizations</span>
                </div>
                <div className="flex items-center gap-3">
                  <Brain className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-700">AI Brain Assistant</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-700">Real-time Query Processing</span>
                </div>
              </div>
              <Button onClick={() => onSelectPortal("user")} className="w-full bg-blue-600 hover:bg-blue-700">
                Enter User Portal
              </Button>
            </CardContent>
          </Card>

          {/* Scientist Portal */}
          <Card className="relative overflow-hidden border-2 hover:border-green-300 transition-all duration-300 hover:shadow-xl">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <FlaskConical className="h-6 w-6 text-green-600" />
                </div>
                <Badge variant="secondary" className="bg-green-50 text-green-700">
                  Secure Access
                </Badge>
              </div>
              <CardTitle className="text-2xl text-gray-900">Scientist Portal</CardTitle>
              <CardDescription className="text-gray-600">
                Advanced research tools with secure authentication and specialized AI assistance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">Scientist ID Authentication</span>
                </div>
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">Advanced Visualization Types</span>
                </div>
                <div className="flex items-center gap-3">
                  <Brain className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-gray-700">Specialized AI Assistant</span>
                </div>
              </div>
              <Button onClick={() => onSelectPortal("scientist")} className="w-full bg-green-600 hover:bg-green-700">
                Enter Scientist Portal
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            Both portals feature AI-powered assistance and comprehensive visualization tools
          </p>
        </div>
      </div>
    </div>
  )
}
