"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport, lastAssistantMessageIsCompleteWithToolCalls } from "ai"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Brain, Send, BarChart3, Search, Zap, CheckCircle, Loader2, FlaskConical, TrendingUp } from "lucide-react"
import type { ScientistChatMessage } from "../app/api/scientist-chat/route"

export function ScientistAIAssistant() {
  const [input, setInput] = useState("")

  const { messages, sendMessage, addToolResult, status } = useChat<ScientistChatMessage>({
    transport: new DefaultChatTransport({ api: "/api/scientist-chat" }),
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,

    async onToolCall({ toolCall }) {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (toolCall.toolName === "literatureSearch") {
        const papers = [
          "Smith et al. (2024) - Advanced Statistical Methods in Biological Research",
          "Johnson & Lee (2023) - Machine Learning Applications in Genomics",
          "Brown et al. (2024) - Visualization Techniques for High-Dimensional Data",
        ]

        addToolResult({
          tool: "literatureSearch",
          toolCallId: toolCall.toolCallId,
          output: `Found ${papers.length} relevant papers: ${papers.join("; ")}`,
        })
      }
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    sendMessage({ text: input })
    setInput("")
  }

  const quickPrompts = [
    "Analyze my protein expression data for significant patterns",
    "Recommend visualization for gene interaction network",
    "Help me design an experiment for drug efficacy testing",
    "Find recent papers on CRISPR applications in cancer research",
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-green-600" />
            Scientist AI Assistant
          </CardTitle>
          <CardDescription>
            Advanced AI assistant with specialized tools for scientific research and data analysis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start h-auto p-3 bg-transparent">
              <BarChart3 className="w-4 h-4 mr-2 text-green-600" />
              <div className="text-left">
                <div className="font-medium text-sm">Data Analysis</div>
                <div className="text-xs text-gray-600">Statistical analysis & insights</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-3 bg-transparent">
              <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
              <div className="text-left">
                <div className="font-medium text-sm">Visualization</div>
                <div className="text-xs text-gray-600">Advanced chart recommendations</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-3 bg-transparent">
              <Search className="w-4 h-4 mr-2 text-purple-600" />
              <div className="text-left">
                <div className="font-medium text-sm">Literature Search</div>
                <div className="text-xs text-gray-600">Find relevant research papers</div>
              </div>
            </Button>
            <Button variant="outline" className="justify-start h-auto p-3 bg-transparent">
              <FlaskConical className="w-4 h-4 mr-2 text-orange-600" />
              <div className="text-left">
                <div className="font-medium text-sm">Research Design</div>
                <div className="text-xs text-gray-600">Experimental methodology</div>
              </div>
            </Button>
          </div>

          {/* Chat Interface */}
          <div className="border rounded-lg">
            <ScrollArea className="h-96 p-4">
              <div className="space-y-4">
                {messages.length === 0 && (
                  <div className="text-center text-gray-500 py-8">
                    <Brain className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-sm">
                      Ask me anything about your research, data analysis, or scientific methodology.
                    </p>
                  </div>
                )}

                {messages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    <div className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === "user" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        {message.parts.map((part, index) => {
                          switch (part.type) {
                            case "text":
                              return (
                                <div key={index} className="whitespace-pre-wrap">
                                  {part.text}
                                </div>
                              )

                            case "tool-analyzeData":
                              switch (part.state) {
                                case "input-available":
                                  return (
                                    <div key={index} className="flex items-center gap-2 text-sm">
                                      <Loader2 className="w-4 h-4 animate-spin" />
                                      Analyzing {part.input.dataType} data...
                                    </div>
                                  )
                                case "output-available":
                                  return (
                                    <div key={index} className="space-y-2">
                                      <div className="flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-green-600" />
                                        <span className="font-medium">Analysis Complete</span>
                                      </div>
                                      <div className="text-sm space-y-1">
                                        <p>
                                          <strong>Data Type:</strong> {part.output.dataType}
                                        </p>
                                        <p>
                                          <strong>Analysis:</strong> {part.output.analysis}
                                        </p>
                                        <p>
                                          <strong>Key Insight:</strong> {part.output.insight}
                                        </p>
                                        <div className="flex items-center gap-2">
                                          <Badge variant="secondary">{part.output.confidence}% Confidence</Badge>
                                        </div>
                                      </div>
                                    </div>
                                  )
                              }
                              break

                            case "tool-generateVisualization":
                              switch (part.state) {
                                case "input-available":
                                  return (
                                    <div key={index} className="flex items-center gap-2 text-sm">
                                      <Loader2 className="w-4 h-4 animate-spin" />
                                      Generating visualization recommendations...
                                    </div>
                                  )
                                case "output-available":
                                  return (
                                    <div key={index} className="space-y-2">
                                      <div className="flex items-center gap-2">
                                        <BarChart3 className="w-4 h-4 text-blue-600" />
                                        <span className="font-medium">Visualization Recommendation</span>
                                      </div>
                                      <div className="text-sm space-y-1">
                                        <p>
                                          <strong>Recommended:</strong> {part.output.recommendation}
                                        </p>
                                        <p>
                                          <strong>Rationale:</strong> {part.output.rationale}
                                        </p>
                                        <div className="flex items-center gap-2">
                                          <Badge
                                            variant={part.output.complexity === "High" ? "destructive" : "secondary"}
                                          >
                                            {part.output.complexity} Complexity
                                          </Badge>
                                          <Badge variant="outline">{part.output.estimatedTime}</Badge>
                                        </div>
                                      </div>
                                    </div>
                                  )
                              }
                              break

                            case "tool-literatureSearch":
                              switch (part.state) {
                                case "input-available":
                                  return (
                                    <div key={index} className="flex items-center gap-2 text-sm">
                                      <Search className="w-4 h-4 text-purple-600" />
                                      Searching literature for: {part.input.query}
                                    </div>
                                  )
                                case "output-available":
                                  return (
                                    <div key={index} className="space-y-2">
                                      <div className="flex items-center gap-2">
                                        <Search className="w-4 h-4 text-purple-600" />
                                        <span className="font-medium">Literature Search Results</span>
                                      </div>
                                      <div className="text-sm">
                                        <p>{part.output}</p>
                                      </div>
                                    </div>
                                  )
                              }
                              break
                          }
                        })}
                      </div>
                    </div>
                  </div>
                ))}

                {status === "in_progress" && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">AI is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="border-t p-4">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about data analysis, visualizations, research methodology..."
                  disabled={status === "in_progress"}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={status === "in_progress" || !input.trim()}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Quick Prompts:</p>
            <div className="grid grid-cols-1 gap-2">
              {quickPrompts.map((prompt, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => setInput(prompt)}
                  className="justify-start text-left h-auto p-2 text-xs bg-transparent"
                  disabled={status === "in_progress"}
                >
                  <Zap className="w-3 h-3 mr-2 text-green-600" />
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
