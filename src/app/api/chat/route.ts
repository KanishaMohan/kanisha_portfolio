import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import {
  buildRagSystemPrompt,
  generateLocalDemoReply,
} from "@/lib/ai-context";

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

const MAX_HISTORY_MESSAGES = 8;
const MAX_OUTPUT_TOKENS = 450;

function streamTextFallback(
  text: string,
  ragSourcesHeader: string
): Response {
  const encoder = new TextEncoder();
  const words = text.split(/(\s+)/);

  const stream = new ReadableStream({
    async start(controller) {
      for (const chunk of words) {
        controller.enqueue(encoder.encode(chunk));
        await new Promise((r) => setTimeout(r, 8));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-AI-Mode": "demo",
      "X-RAG-Sources": encodeURIComponent(ragSourcesHeader),
    },
  });
}

export async function GET() {
  return Response.json({
    configured: Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY),
    model: "gemini-3.5-flash-lite",
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      messages?: ChatMessageInput[];
      systemInstruction?: string;
      temperature?: number;
    };

    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const trimmedMessages = rawMessages.slice(-MAX_HISTORY_MESSAGES).map((m) => ({
      role: m.role,
      content: m.content.slice(0, 1000),
    }));

    const lastUserMessage =
      [...trimmedMessages].reverse().find((m) => m.role === "user")?.content ??
      "";

    const { system, matchedChunks } = buildRagSystemPrompt(
      lastUserMessage,
      body.systemInstruction
    );

    const ragSourcesHeader = JSON.stringify(
      matchedChunks.map((c) => ({
        title: c.title,
        category: c.category,
      }))
    );

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      const reply = generateLocalDemoReply(lastUserMessage, matchedChunks);
      return streamTextFallback(reply, ragSourcesHeader);
    }

    const temperature =
      typeof body.temperature === "number"
        ? Math.min(1, Math.max(0, body.temperature))
        : 0.35;

    const result = streamText({
      model: google("gemini-3.5-flash-lite"),
      system,
      messages: trimmedMessages,
      temperature,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      abortSignal: AbortSignal.timeout(10000),
    });

    const encoder = new TextEncoder();
    const safeStream = new ReadableStream({
      async start(controller) {
        let emitted = false;
        try {
          for await (const chunk of result.textStream) {
            emitted = true;
            controller.enqueue(encoder.encode(chunk));
          }
          if (!emitted) {
            const fallback = generateLocalDemoReply(
              lastUserMessage,
              matchedChunks
            );
            controller.enqueue(encoder.encode(fallback));
          }
        } catch (err) {
          console.warn("Gemini stream fallback triggered:", err);
          if (!emitted) {
            const fallback = generateLocalDemoReply(
              lastUserMessage,
              matchedChunks
            );
            controller.enqueue(encoder.encode(fallback));
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(safeStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-AI-Mode": "gemini-live",
        "X-RAG-Sources": encodeURIComponent(ragSourcesHeader),
      },
    });
  } catch (error) {
    console.error("AI chat route error:", error);
    return Response.json(
      { error: "Unable to process AI request right now." },
      { status: 500 }
    );
  }
}
