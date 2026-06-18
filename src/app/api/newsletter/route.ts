import { type NextRequest } from "next/server";

// Simple in-memory store for development. In production, replace with a database.
const subscribers = new Set<string>();

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: unknown };
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email) {
      return Response.json({ error: "Email is required." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (subscribers.has(email)) {
      return Response.json({ message: "Already subscribed.", email });
    }

    subscribers.add(email);

    console.log(`[Newsletter] New subscriber: ${email} (total: ${subscribers.size})`);

    return Response.json(
      { message: "Successfully subscribed.", email },
      { status: 201 }
    );
  } catch (err) {
    console.error("[/api/newsletter] Error:", err);
    return Response.json(
      { error: "Subscription failed. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({
    count: subscribers.size,
    message: `${subscribers.size} subscribers registered in this session.`,
  });
}
