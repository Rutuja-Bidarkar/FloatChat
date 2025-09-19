"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, LineChart, PieChart, TrendingUp, Eye, Sparkles, Play, Info, Brain } from "lucide-react"
import { UserAIAssistant } from "./user-ai-assistant"

const USER_VISUALIZATION_TYPES = [
  {
    id: "bar",
    name: "Bar Chart",
    icon: BarChart3,
    description: "Compare different categories",
    difficulty: "Easy",
    example: "Sales by region, survey responses",
  },
  {
    id: "line",
    name: "Line Chart",
    icon: LineChart,
    description: "Show trends over time",
    difficulty: "Easy",
    example: "Stock prices, temperature changes",
  },
  {
    id: "pie",
    name: "Pie Chart",
    icon: PieChart,
    description: "Show parts of a whole",
    difficulty: "Easy",
    example: "Budget breakdown, market share",
  },
  {
    id: "trend",
    name: "Trend Analysis",
    icon: TrendingUp,
    description: "Analyze patterns and trends",
    difficulty: "Medium",
    example: "Growth patterns, seasonal trends",
  },
]

const SAMPLE_DATA_SOURCES = [
  { id: "sales", name: "Sales Data", description: "Monthly sales figures", records: 120 },
  { id: "survey", name: "Survey Results", description: "Customer satisfaction survey", records: 450 },
  { id: "website", name: "Website Analytics", description: "Traffic and engagement data", records: 890 },
  { id: "social", name: "Social Media", description: "Engagement metrics", records: 230 },
]

export function UserVisualize() {
  const [selectedVisualization, setSelectedVisualization] = useState<string>("")
  const [selectedDataSource, setSelectedDataSource] = useState<string>("")
  const [activeTab, setActiveTab] = useState("explore")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateVisualization = async () => {
    if (!selectedVisualization || !selectedDataSource) return

    setIsGenerating(true)
    await new Promise((resolve) => setTimeout(resolve, 2500))
    setIsGenerating(false)
  }

  const selectedVizType = USER_VISUALIZATION_TYPES.find((v) => v.id === selectedVisualization)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Data Visualization</h2>
          <p className="text-gray-600 mt-1">Create beautiful visualizations with AI assistance</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            User Portal
          </Badge>
          <Button variant="outline" size="sm">
            <Brain className="w-4 h-4 mr-2" />
            AI Help
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explore">Explore Types</TabsTrigger>
          <TabsTrigger value="create">Create Visualization</TabsTrigger>
          <TabsTrigger value="ai-assistant">AI Assistant</TabsTrigger>
        </TabsList>

        <TabsContent value="explore" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Visualization Types
              </CardTitle>
              <CardDescription>
                Discover what types of visualizations you can create and when to use them
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {USER_VISUALIZATION_TYPES.map((viz) => {
                  const IconComponent = viz.icon
                  return (
                    <Card
                      key={viz.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedVisualization === viz.id ? "ring-2 ring-blue-500 bg-blue-50" : ""
                      }`}
                      onClick={() => setSelectedVisualization(viz.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <IconComponent className="w-8 h-8 text-blue-600" />
                          <Badge variant={viz.difficulty === "Medium" ? "default" : "secondary"} className="text-xs">
                            {viz.difficulty}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl">{viz.name}</CardTitle>
                        <CardDescription>{viz.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-1">Best for:</p>
                            <p className="text-sm text-gray-600">{viz.example}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {selectedVizType && (
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-600" />
                  About {selectedVizType.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Difficulty Level</h4>
                    <Badge variant={selectedVizType.difficulty === "Medium" ? "default" : "secondary"}>
                      {selectedVizType.difficulty}
                    </Badge>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Perfect For</h4>
                    <p className="text-sm text-gray-700">{selectedVizType.example}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2">What it shows</h4>
                  <p className="text-sm text-gray-700">{selectedVizType.description}</p>
                </div>
                <Button onClick={() => setActiveTab("create")} className="bg-blue-600 hover:bg-blue-700">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Create This Visualization
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="create" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Choose Your Data</CardTitle>
                <CardDescription>Select what data you want to visualize</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={selectedDataSource} onValueChange={setSelectedDataSource}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your data source" />
                  </SelectTrigger>
                  <SelectContent>
                    {SAMPLE_DATA_SOURCES.map((source) => (
                      <SelectItem key={source.id} value={source.id}>
                        <div className="flex flex-col items-start">
                          <span className="font-medium">{source.name}</span>
                          <span className="text-xs text-gray-500">{source.description}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedDataSource && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    {(() => {
                      const source = SAMPLE_DATA_SOURCES.find((s) => s.id === selectedDataSource)
                      return source ? (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-sm">{source.name}</span>
                            <Badge variant="outline">{source.records} records</Badge>
                          </div>
                          <p className="text-xs text-gray-600">{source.description}</p>
                        </div>
                      ) : null
                    })()}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Choose Visualization Type</CardTitle>
                <CardDescription>Pick the best way to show your data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={selectedVisualization} onValueChange={setSelectedVisualization}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select visualization type" />
                  </SelectTrigger>
                  <SelectContent>
                    {USER_VISUALIZATION_TYPES.map((viz) => (
                      <SelectItem key={viz.id} value={viz.id}>
                        <div className="flex items-center gap-2">
                          <viz.icon className="w-4 h-4" />
                          <span>{viz.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedVisualization && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">What you'll see</span>
                    </div>
                    <p className="text-sm text-blue-700 mb-2">{selectedVizType?.description}</p>
                    <Badge variant="secondary" className="text-xs">
                      {selectedVizType?.difficulty} to create
                    </Badge>
                  </div>
                )}

                <Button
                  onClick={handleGenerateVisualization}
                  disabled={!selectedVisualization || !selectedDataSource || isGenerating}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {isGenerating ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Creating...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Play className="w-4 h-4 mr-2" />
                      Create Visualization
                    </div>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {isGenerating && (
            <Card>
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="animate-pulse">
                    <div className="h-4 bg-blue-200 rounded w-3/4 mx-auto mb-2"></div>
                    <div className="h-4 bg-blue-200 rounded w-1/2 mx-auto"></div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: "70%" }}></div>
                  </div>
                  <p className="text-sm text-gray-600">Creating your visualization...</p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="ai-assistant" className="space-y-6">
          <UserAIAssistant />
        </TabsContent>
      </Tabs>
    </div>
  )
}
