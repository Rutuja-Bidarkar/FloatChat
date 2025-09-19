"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, TrendingUp, Eye, Brain, Activity, Users, FileText, Sparkles, Clock, Star } from "lucide-react"

export function UserDashboard() {
  const [recentActivity] = useState([
    { id: 1, action: "Created bar chart visualization", time: "2 hours ago", type: "success" },
    { id: 2, action: "Asked AI about trend analysis", time: "5 hours ago", type: "info" },
    { id: 3, action: "Shared visualization with team", time: "1 day ago", type: "success" },
    { id: 4, action: "Uploaded new dataset", time: "2 days ago", type: "info" },
  ])

  const [quickStats] = useState({
    visualizations: 12,
    aiQueries: 28,
    datasetsUsed: 5,
    timesSaved: "4.2 hours",
  })

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Welcome to Your Dashboard</h2>
            <p className="text-blue-100 mt-1">Create beautiful visualizations and get AI-powered insights</p>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              AI Powered
            </Badge>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Visualizations</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quickStats.visualizations}</div>
            <p className="text-xs text-muted-foreground">+3 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Queries</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quickStats.aiQueries}</div>
            <p className="text-xs text-muted-foreground">+8 today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Datasets Used</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quickStats.datasetsUsed}</div>
            <p className="text-xs text-muted-foreground">2 new sources</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quickStats.timesSaved}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start bg-blue-600 hover:bg-blue-700">
              <BarChart3 className="w-4 h-4 mr-2" />
              Create New Visualization
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Brain className="w-4 h-4 mr-2" />
              Ask AI Assistant
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <FileText className="w-4 h-4 mr-2" />
              Upload Data
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Eye className="w-4 h-4 mr-2" />
              Browse Gallery
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>Your latest actions and achievements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === "success" ? "bg-green-500" : "bg-blue-500"
                  }`}
                />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Popular Visualizations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5" />
            Popular Visualizations
          </CardTitle>
          <CardDescription>Most used visualization types this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-sm">Bar Charts</p>
                  <p className="text-xs text-gray-600">Great for comparisons</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={85} className="w-20 h-2" />
                <span className="text-sm text-gray-600">85%</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-sm">Line Charts</p>
                  <p className="text-xs text-gray-600">Perfect for trends</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={65} className="w-20 h-2" />
                <span className="text-sm text-gray-600">65%</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium text-sm">Pie Charts</p>
                  <p className="text-xs text-gray-600">Show proportions</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={45} className="w-20 h-2" />
                <span className="text-sm text-gray-600">45%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
