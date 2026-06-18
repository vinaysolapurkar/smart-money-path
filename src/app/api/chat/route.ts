import { type NextRequest } from "next/server";
import { getChatResponse, type ChatMessage } from "@/lib/deepseek";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      message?: unknown;
      history?: unknown;
    };

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) {
      return Response.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // Validate and sanitize history
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const history: ChatMessage[] = rawHistory
      .filter(
        (m): m is { role: string; content: string } =>
          m !== null &&
          typeof m === "object" &&
          typeof (m as Record<string, unknown>).role === "string" &&
          typeof (m as Record<string, unknown>).content === "string"
      )
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role as "user" | "assistant", content: m.content }))
      .slice(-20);

    const response = await getChatResponse(message, history);

    return Response.json({ response });
  } catch (err) {
    console.error("[/api/chat] Error:", err);

    const isApiKeyMissing = !process.env.DEEPSEEK_API_KEY;
    if (isApiKeyMissing) {
      return Response.json(
        { error: "API key not configured. Set DEEPSEEK_API_KEY in your environment." },
        { status: 503 }
      );
    }

    return Response.json(
      { error: "Failed to get AI response. Please try again." },
      { status: 500 }
    );
  }
}
