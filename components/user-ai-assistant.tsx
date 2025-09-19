"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Brain, Send, BarChart3, HelpCircle, Lightbulb, Loader2, TrendingUp, PieChart, Eye } from "lucide-react"

export function UserAIAssistant() {
  const [input, setInput] = useState("")

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/user-chat" }),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    sendMessage({ text: input })
    setInput("")
  }

  const quickQuestions = [
    "What's the best chart for comparing sales data?",
    "How do I show trends over time?",
    "What visualization works for survey results?",
    "How can I make my data more understandable?",
    "What's the difference between bar and line charts?",
    "How do I choose colors for my charts?",
  ]

  const helpTopics = [
    { icon: BarChart3, title: "Chart Types", description: "Learn about different visualization options" },
    { icon: TrendingUp, title: "Trend Analysis", description: "Understand patterns in your data" },
    { icon: PieChart, title: "Data Composition", description: "Show parts of a whole effectively" },
    { icon: Eye, title: "Visual Design", description: "Make your charts clear and appealing" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-600" />
            AI Visualization Assistant
          </CardTitle>
          <CardDescription>
            Your personal AI guide for creating beautiful and effective data visualizations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Help Topics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {helpTopics.map((topic, index) => (
              <Button
                key={index}
                variant="outline"
                className="justify-start h-auto p-3 bg-transparent"
                onClick={() => setInput(`Tell me about ${topic.title.toLowerCase()}`)}
              >
                <topic.icon className="w-4 h-4 mr-2 text-blue-600" />
                <div className="text-left">
                  <div className="font-medium text-sm">{topic.title}</div>
                  <div className="text-xs text-gray-600">{topic.description}</div>
                </div>
              </Button>
            ))}
          </div>

          {/* Chat Interface */}
          <div className="border rounded-lg">
            <ScrollArea className="h-96 p-4">
              <div className="space-y-4">
                {messages.length === 0 && (
                  <div className="text-center text-gray-500 py-8">
                    <Brain className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Hi! I'm your AI visualization assistant.</p>
                      <p className="text-xs">
                        Ask me anything about creating charts, understanding your data, or making better visualizations.
                      </p>
                    </div>
                  </div>
                )}

                {messages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    <div className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        {message.parts.map((part, index) => {
                          if (part.type === "text") {
                            return (
                              <div key={index} className="whitespace-pre-wrap text-sm">
                                {part.text}
                              </div>
                            )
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
                  placeholder="Ask me about visualizations, data analysis, or anything else..."
                  disabled={status === "in_progress"}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={status === "in_progress" || !input.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Quick Questions */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Try asking:
            </p>
            <div className="grid grid-cols-1 gap-2">
              {quickQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => setInput(question)}
                  className="justify-start text-left h-auto p-2 text-xs bg-transparent"
                  disabled={status === "in_progress"}
                >
                  <HelpCircle className="w-3 h-3 mr-2 text-blue-600" />
                  {question}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
