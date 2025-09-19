"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, AlertCircle, CheckCircle } from "lucide-react"

interface ScientistAuthProps {
  onAuth: (scientistData: { id: string; name: string; department: string }) => void
  onBack: () => void
}

// Mock scientist database for demonstration
const MOCK_SCIENTISTS = [
  { id: "SCI001", name: "Dr. Sarah Johnson", department: "Molecular Biology", clearanceLevel: "Level 3" },
  { id: "SCI002", name: "Dr. Michael Chen", department: "Data Science", clearanceLevel: "Level 2" },
  { id: "SCI003", name: "Dr. Emily Rodriguez", department: "Biochemistry", clearanceLevel: "Level 3" },
  { id: "SCI004", name: "Dr. James Wilson", department: "Computational Biology", clearanceLevel: "Level 1" },
]

export function ScientistAuth({ onAuth, onBack }: ScientistAuthProps) {
  const [scientistId, setScientistId] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [authStep, setAuthStep] = useState<"credentials" | "verification">("credentials")

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!scientistId.trim() || !password.trim()) {
      setError("Please enter both Scientist ID and password")
      return
    }

    setIsLoading(true)
    setError("")

    // Simulate authentication process
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Check if scientist exists
    const scientist = MOCK_SCIENTISTS.find((s) => s.id.toLowerCase() === scientistId.toLowerCase())

    if (!scientist) {
      setError("Invalid Scientist ID. Please check your credentials.")
      setIsLoading(false)
      return
    }

    // Simulate password verification (in real app, this would be secure)
    if (password !== "secure123") {
      setError("Invalid password. Please try again.")
      setIsLoading(false)
      return
    }

    setAuthStep("verification")

    // Simulate additional verification
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    onAuth({
      id: scientist.id,
      name: scientist.name,
      department: scientist.department,
    })
  }

  if (authStep === "verification") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Verification Complete</CardTitle>
            <CardDescription>Granting access to Scientist Portal...</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="animate-pulse">
              <div className="h-2 bg-green-200 rounded-full mb-4">
                <div className="h-2 bg-green-600 rounded-full animate-pulse" style={{ width: "100%" }}></div>
              </div>
              <p className="text-sm text-gray-600">Initializing secure environment...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Scientist Authentication</CardTitle>
          <CardDescription>Secure access for authorized research personnel only</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="scientistId">Scientist ID</Label>
              <Input
                id="scientistId"
                type="text"
                value={scientistId}
                onChange={(e) => setScientistId(e.target.value)}
                placeholder="Enter your Scientist ID (e.g., SCI001)"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded">
              <strong>Demo Credentials:</strong>
              <br />
              ID: SCI001, SCI002, SCI003, or SCI004
              <br />
              Password: secure123
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
                Back
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1 bg-green-600 hover:bg-green-700">
                {isLoading ? "Authenticating..." : "Authenticate"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
