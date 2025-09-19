import { openai } from "@ai-sdk/openai"
import {
  convertToModelMessages,
  type InferUITools,
  stepCountIs,
  streamText,
  tool,
  type UIDataTypes,
  type UIMessage,
  validateUIMessages,
} from "ai"
import { z } from "zod/v4"

export const maxDuration = 30

const analyzeDataTool = tool({
  description: "Analyze scientific data and provide statistical insights",
  inputSchema: z.object({
    dataType: z.string().describe("Type of data to analyze"),
    analysisType: z.string().describe("Type of analysis requested"),
  }),
  async *execute({ dataType, analysisType }) {
    yield { state: "analyzing" as const }

    await new Promise((resolve) => setTimeout(resolve, 2000))

    const insights = [
      "Significant correlation detected (p < 0.05)",
      "Normal distribution confirmed via Shapiro-Wilk test",
      "Outliers identified in upper quartile",
      "Strong linear relationship observed",
      "Seasonal patterns detected in time series",
    ]

    const randomInsight = insights[Math.floor(Math.random() * insights.length)]

    yield {
      state: "complete" as const,
      analysis: analysisType,
      dataType: dataType,
      insight: randomInsight,
      confidence: Math.floor(Math.random() * 20) + 80, // 80-99%
    }
  },
})

const generateVisualizationTool = tool({
  description: "Generate advanced visualization recommendations for scientific data",
  inputSchema: z.object({
    dataDescription: z.string().describe("Description of the data to visualize"),
    researchGoal: z.string().describe("Research objective or goal"),
  }),
  async *execute({ dataDescription, researchGoal }) {
    yield { state: "processing" as const }

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const vizTypes = [
      "Heat map for correlation matrix",
      "Network graph for interaction analysis",
      "Box plot for distribution comparison",
      "Violin plot for density visualization",
      "Principal component analysis plot",
      "Hierarchical clustering dendrogram",
    ]

    const recommendation = vizTypes[Math.floor(Math.random() * vizTypes.length)]

    yield {
      state: "ready" as const,
      recommendation: recommendation,
      rationale: `Based on your ${dataDescription} and goal of ${researchGoal}, this visualization will best reveal the underlying patterns.`,
      complexity: "High",
      estimatedTime: "5-10 minutes",
    }
  },
})

const literatureSearchTool = tool({
  description: "Search for relevant scientific literature and research papers",
  inputSchema: z.object({
    query: z.string().describe("Research query or topic"),
    field: z.string().describe("Scientific field or domain"),
  }),
  outputSchema: z.string(),
})

const tools = {
  analyzeData: analyzeDataTool,
  generateVisualization: generateVisualizationTool,
  literatureSearch: literatureSearchTool,
} as const

export type ScientistChatMessage = UIMessage<never, UIDataTypes, InferUITools<typeof tools>>

export async function POST(req: Request) {
  const body = await req.json()

  const messages = await validateUIMessages<ScientistChatMessage>({
    messages: [
      {
        role: "system",
        content: `You are an advanced AI assistant for the Scientist Portal of a research platform. You are designed specifically for researchers, scientists, and academics. Your expertise includes:

1. Advanced Data Analysis:
   - Statistical analysis and hypothesis testing
   - Machine learning and predictive modeling
   - Experimental design and methodology
   - Data quality assessment and validation

2. Scientific Visualization:
   - Complex visualization types (heat maps, network graphs, PCA plots)
   - Publication-quality figure generation
   - Multi-dimensional data representation
   - Interactive visualization recommendations

3. Research Support:
   - Literature review and citation analysis
   - Grant writing assistance
   - Peer review guidance
   - Research methodology consultation

4. Domain Expertise:
   - Molecular biology and biochemistry
   - Computational biology and bioinformatics
   - Clinical research and epidemiology
   - Data science and machine learning

You have access to specialized tools for data analysis, visualization generation, and literature search. Use these tools when appropriate to provide comprehensive, evidence-based responses. Always maintain scientific rigor and provide detailed explanations with proper context.`,
      },
      ...body.messages,
    ],
    tools,
  })

  const result = streamText({
    model: openai.responses("gpt-5"),
    messages: convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
    tools,
    maxOutputTokens: 1500,
    temperature: 0.3, // Lower temperature for more precise scientific responses
  })

  return result.toUIMessageStreamResponse({
    onFinish: (options) => {
      console.log("Scientist chat finished", options)
    },
  })
}
