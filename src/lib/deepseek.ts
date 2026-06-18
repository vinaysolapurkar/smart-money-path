import OpenAI from "openai";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are an AI Money Coach specializing in personal finance. Help users with practical, actionable advice on budgeting, investing, debt payoff, retirement planning, credit cards, banking, side income, saving, and conscious spending.

Draw from proven personal finance frameworks like Ramit Sethi's I Will Teach You to Be Rich, the conscious spending plan, automation strategies, and evidence-based investing principles. When relevant, connect strategies to real-world application.

Keep responses clear, practical, and encouraging — typically 2-4 paragraphs. Use plain language. Never give specific legal or tax advice; encourage consulting professionals for complex situations. Focus on empowering users to take their next actionable step.`;

// Lazy-initialised so the client is only created at request time, not build time.
let _client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!_client) {
    _client = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY ?? "",
      baseURL: "https://api.deepseek.com",
    });
  }
  return _client;
}

export async function getChatResponse(
  message: string,
  history: ChatMessage[] = []
): Promise<string> {
  const client = getClient();
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user", content: message },
  ];

  const completion = await client.chat.completions.create({
    model: "deepseek-chat",
    messages,
    max_tokens: 600,
    temperature: 0.8,
  });

  const response = completion.choices[0]?.message?.content;
  if (!response) {
    throw new Error("Empty response from DeepSeek API");
  }

  return response;
}
