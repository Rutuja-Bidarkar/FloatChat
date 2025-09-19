import { openai } from "@ai-sdk/openai"
import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const prompt = convertToModelMessages([
    {
      role: "system",
      content: `You are a helpful AI assistant for the User Portal of a research platform. You specialize in:

1. Data Visualization Guidance:
   - Recommend the best visualization types for different data
   - Explain when to use bar charts, line charts, pie charts, etc.
   - Help users understand their data patterns
   - Suggest improvements for existing visualizations

2. Data Analysis Support:
   - Help interpret data trends and patterns
   - Explain statistical concepts in simple terms
   - Guide users through data exploration
   - Answer questions about data quality and preparation

3. General Research Assistance:
   - Answer questions about research methodologies
   - Explain scientific concepts in accessible language
   - Help with data collection strategies
   - Provide guidance on presenting findings

You should be friendly, approachable, and explain complex concepts in simple terms that any user can understand. Always provide practical, actionable advice.`,
    },
    ...messages,
  ])

  const result = streamText({
    model: openai.responses("gpt-5"),
    prompt,
    abortSignal: req.signal,
    maxOutputTokens: 1000,
    temperature: 0.7,
  })

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }) => {
      if (isAborted) {
        console.log("User chat aborted")
      }
    },
    consumeSseStream: consumeStream,
  })
}
