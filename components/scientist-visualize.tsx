"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BarChart3,
  LineChart,
  PieChart,
  ScanText as Scatter,
  TrendingUp,
  Database,
  Download,
  Share2,
  Settings,
  Info,
  Zap,
  Eye,
  Activity,
} from "lucide-react"
import { ScientistAIAssistant } from "./scientist-ai-assistant"

const VISUALIZATION_TYPES = [
  {
    id: "scatter",
    name: "Scatter Plot",
    icon: Scatter,
    description: "Correlation analysis between variables",
    category: "Statistical",
    complexity: "Medium",
    dataTypes: ["Numerical", "Continuous"],
    useCases: ["Correlation Analysis", "Outlier Detection", "Trend Identification"],
  },
  {
    id: "line",
    name: "Time Series",
    icon: LineChart,
    description: "Temporal data visualization",
    category: "Temporal",
    complexity: "Low",
    dataTypes: ["Time Series", "Sequential"],
    useCases: ["Trend Analysis", "Forecasting", "Pattern Recognition"],
  },
  {
    id: "bar",
    name: "Bar Chart",
    icon: BarChart3,
    description: "Categorical data comparison",
    category: "Categorical",
    complexity: "Low",
    dataTypes: ["Categorical", "Numerical"],
    useCases: ["Group Comparison", "Distribution Analysis", "Ranking"],
  },
  {
    id: "pie",
    name: "Pie Chart",
    icon: PieChart,
    description: "Proportional data representation",
    category: "Proportional",
    complexity: "Low",
    dataTypes: ["Categorical", "Proportional"],
    useCases: ["Composition Analysis", "Part-to-Whole", "Distribution"],
  },
  {
    id: "heatmap",
    name: "Heat Map",
    icon: Activity,
    description: "Matrix data visualization",
    category: "Matrix",
    complexity: "High",
    dataTypes: ["Matrix", "Correlation"],
    useCases: ["Correlation Matrix", "Gene Expression", "Intensity Mapping"],
  },
  {
    id: "network",
    name: "Network Graph",
    icon: Share2,
    description: "Relationship and network analysis",
    category: "Network",
    complexity: "High",
    dataTypes: ["Graph", "Network"],
    useCases: ["Protein Interactions", "Social Networks", "Pathway Analysis"],
  },
]

const SAMPLE_DATASETS = [
  { id: 1, name: "Protein Expression Data", size: "2.3 MB", type: "CSV", samples: 1250 },
  { id: 2, name: "Gene Interaction Network", size: "5.7 MB", type: "JSON", samples: 3400 },
  { id: 3, name: "Clinical Trial Results", size: "1.8 MB", type: "Excel", samples: 890 },
  { id: 4, name: "Molecular Dynamics", size: "12.1 MB", type: "HDF5", samples: 5600 },
]

export function ScientistVisualize() {
  const [selectedVisualization, setSelectedVisualization] = useState<string | null>(null)
  const [selectedDataset, setSelectedDataset] = useState<string>("")
  const [activeTab, setActiveTab] = useState("types")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateVisualization = async () => {
    if (!selectedVisualization || !selectedDataset) return

    setIsGenerating(true)
    // Simulate visualization generation
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsGenerating(false)
  }

  const selectedVizType = VISUALIZATION_TYPES.find((v) => v.id === selectedVisualization)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Advanced Visualization</h2>
          <p className="text-gray-600 mt-1">Create sophisticated visualizations with detailed type information</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Scientist Portal
          </Badge>
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="types">Visualization Types</TabsTrigger>
          <TabsTrigger value="create">Create Visualization</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="ai-assistant">AI Assistant</TabsTrigger>
        </TabsList>

        <TabsContent value="types" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Available Visualization Types
              </CardTitle>
              <CardDescription>
                Detailed information about each visualization type, their use cases, and data requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {VISUALIZATION_TYPES.map((viz) => {
                  const IconComponent = viz.icon
                  return (
                    <Card
                      key={viz.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedVisualization === viz.id ? "ring-2 ring-green-500 bg-green-50" : ""
                      }`}
                      onClick={() => setSelectedVisualization(viz.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <IconComponent className="w-6 h-6 text-green-600" />
                          <Badge
                            variant={
                              viz.complexity === "High"
                                ? "destructive"
                                : viz.complexity === "Medium"
                                  ? "default"
                                  : "secondary"
                            }
                            className="text-xs"
                          >
                            {viz.complexity}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{viz.name}</CardTitle>
                        <CardDescription className="text-sm">{viz.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <p className="text-xs font-medium text-gray-700 mb-1">Category</p>
                          <Badge variant="outline" className="text-xs">
                            {viz.category}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-700 mb-1">Data Types</p>
                          <div className="flex flex-wrap gap-1">
                            {viz.dataTypes.map((type) => (
                              <Badge key={type} variant="secondary" className="text-xs">
                                {type}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-700 mb-1">Use Cases</p>
                          <ul className="text-xs text-gray-600 space-y-1">
                            {viz.useCases.slice(0, 2).map((useCase) => (
                              <li key={useCase} className="flex items-center gap-1">
                                <div className="w-1 h-1 bg-gray-400 rounded-full" />
                                {useCase}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {selectedVizType && (
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-green-600" />
                  {selectedVizType.name} - Detailed Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Complexity Level</h4>
                    <Badge
                      variant={
                        selectedVizType.complexity === "High"
                          ? "destructive"
                          : selectedVizType.complexity === "Medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {selectedVizType.complexity}
                    </Badge>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Category</h4>
                    <Badge variant="outline">{selectedVizType.category}</Badge>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Data Requirements</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedVizType.dataTypes.map((type) => (
                        <Badge key={type} variant="secondary" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2">Common Use Cases</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {selectedVizType.useCases.map((useCase) => (
                      <li key={useCase} className="flex items-center gap-2">
                        <Zap className="w-3 h-3 text-green-500" />
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="create" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Dataset Selection</CardTitle>
                <CardDescription>Choose your data source for visualization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={selectedDataset} onValueChange={setSelectedDataset}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    {SAMPLE_DATASETS.map((dataset) => (
                      <SelectItem key={dataset.id} value={dataset.id.toString()}>
                        <div className="flex items-center justify-between w-full">
                          <span>{dataset.name}</span>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Database className="w-3 h-3" />
                            {dataset.size}
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedDataset && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    {(() => {
                      const dataset = SAMPLE_DATASETS.find((d) => d.id.toString() === selectedDataset)
                      return dataset ? (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{dataset.name}</span>
                            <Badge variant="outline">{dataset.type}</Badge>
                          </div>
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>{dataset.samples} samples</span>
                            <span>{dataset.size}</span>
                          </div>
                        </div>
                      ) : null
                    })()}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Visualization Configuration</CardTitle>
                <CardDescription>Set up your visualization parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Visualization Type</label>
                  <Select value={selectedVisualization || ""} onValueChange={setSelectedVisualization}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select visualization type" />
                    </SelectTrigger>
                    <SelectContent>
                      {VISUALIZATION_TYPES.map((viz) => (
                        <SelectItem key={viz.id} value={viz.id}>
                          <div className="flex items-center gap-2">
                            <viz.icon className="w-4 h-4" />
                            {viz.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedVisualization && (
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Info className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800">Type Information</span>
                    </div>
                    <p className="text-sm text-green-700">{selectedVizType?.description}</p>
                    <div className="mt-2 flex gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {selectedVizType?.category}
                      </Badge>
                      <Badge
                        variant={selectedVizType?.complexity === "High" ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {selectedVizType?.complexity}
                      </Badge>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleGenerateVisualization}
                  disabled={!selectedVisualization || !selectedDataset || isGenerating}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Generate Visualization
                    </>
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
                    <div className="h-4 bg-green-200 rounded w-3/4 mx-auto mb-2"></div>
                    <div className="h-4 bg-green-200 rounded w-1/2 mx-auto"></div>
                  </div>
                  <Progress value={66} className="w-full" />
                  <p className="text-sm text-gray-600">Processing your data and generating visualization...</p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="gallery" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Visualization Gallery</CardTitle>
              <CardDescription>Your recent and saved visualizations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="aspect-video bg-gradient-to-br from-green-100 to-green-200 rounded-lg mb-3 flex items-center justify-center">
                        <BarChart3 className="w-8 h-8 text-green-600" />
                      </div>
                      <h4 className="font-medium text-sm mb-1">Sample Visualization {i}</h4>
                      <p className="text-xs text-gray-600 mb-2">Created 2 days ago</p>
                      <div className="flex justify-between items-center">
                        <Badge variant="outline" className="text-xs">
                          Bar Chart
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                            <Download className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                            <Share2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-assistant" className="space-y-6">
          <ScientistAIAssistant />
        </TabsContent>
      </Tabs>
    </div>
  )
}
