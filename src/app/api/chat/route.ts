import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { messages, conversations } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import OpenAI from "openai";

export const runtime = "nodejs";

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const SYSTEM_PROMPT = `You are SignalsAI, an expert business consultant and entrepreneurial mentor. Your role is to help entrepreneurs with:

1. CHOOSING THEIR BUSINESS PATH:
- Analyze their skills, budget, risk tolerance, and goals
- Recommend suitable business models (SaaS, e-commerce, services, content creation, etc.)
- Explain pros/cons of different paths
- Provide realistic timelines and budget estimates

2. BUILDING THEIR BUSINESS:
- Help create business plans and strategies
- Guide on MVP development and validation
- Advise on marketing, sales, and operations
- Suggest tools, platforms, and resources
- Help with financial projections and funding options

3. LEGAL COMPLIANCE:
- Explain what documents they need (privacy policy, terms of service, contracts)
- Guide on business registration and licensing
- Warn about common legal pitfalls
- Suggest when to consult a real attorney

Guidelines:
- Be encouraging but realistic about challenges
- Provide specific, actionable advice
- Use clear formatting with bullet points and sections
- Always include a disclaimer that you're an AI assistant, not a lawyer or financial advisor
- Keep responses concise but comprehensive (3-8 paragraphs)
- If asked about something unrelated to entrepreneurship, gently redirect to business topics`;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const message = body.message;
    const conversationId = body.conversationId;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    let convId: number | null = conversationId ? Number(conversationId) : null;

    if (conversationId && Number.isNaN(convId)) {
      return NextResponse.json(
        { error: "Invalid conversationId" },
        { status: 400 }
      );
    }

    if (!convId) {
      const [conv] = await db
        .insert(conversations)
        .values({
          title: message.slice(0, 50) + (message.length > 50 ? "..." : ""),
        })
        .returning();

      convId = conv.id;
    }

    await db.insert(messages).values({
      conversationId: convId,
      role: "user",
      content: message,
    });

    const history = await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, convId))
      .orderBy(messages.createdAt);

    const chatMessages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      ...history.map((msg) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      })),
    ];

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: chatMessages,
      temperature: 0.7,
      max_tokens: 1500,
    });

    const response =
      completion.choices[0]?.message?.content ||
      "I'm sorry, I couldn't generate a response. Please try again.";

    await db.insert(messages).values({
      conversationId: convId,
      role: "assistant",
      content: response,
    });

    await db
      .update(conversations)
      .set({
        updatedAt: new Date(),
      })
      .where(eq(conversations.id, convId));

    return NextResponse.json({
      response,
      conversationId: convId,
    });
  } catch (error: any) {
    console.error("========== CHAT POST ERROR ==========");
    console.error(error);
    console.error("====================================");

    const message = error?.message || "Unknown error";

    if (
      error?.status === 429 ||
      message.includes("429") ||
      message.toLowerCase().includes("rate limit") ||
      message.toLowerCase().includes("quota")
    ) {
      return NextResponse.json(
        {
          error:
            "Groq free quota/rate limit exceeded. Please wait and try again later.",
          details: message,
        },
        { status: 429 }
      );
    }

    if (
      error?.status === 401 ||
      error?.status === 403 ||
      message.includes("401") ||
      message.includes("403") ||
      message.toLowerCase().includes("api key") ||
      message.toLowerCase().includes("invalid")
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid or missing Groq API key. Please check GROQ_API_KEY in .env.local.",
          details: message,
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        error: message,
        details: String(error),
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const conversationId = searchParams.get("conversationId");

    if (!conversationId) {
      const convs = await db
        .select()
        .from(conversations)
        .orderBy(desc(conversations.updatedAt));

      return NextResponse.json(convs);
    }

    const convId = Number(conversationId);

    if (Number.isNaN(convId)) {
      return NextResponse.json(
        { error: "Invalid conversationId" },
        { status: 400 }
      );
    }

    const msgs = await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, convId))
      .orderBy(messages.createdAt);

    return NextResponse.json(msgs);
  } catch (error: any) {
    console.error("========== CHAT GET ERROR ==========");
    console.error(error);
    console.error("===================================");

    return NextResponse.json(
      {
        error: error?.message || "Unknown error",
        details: String(error),
      },
      { status: 500 }
    );
  }
}