import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

// Process-level in-memory store. Resets on server restart. Replace with a real
// database when wiring up a CRM. Keeps the route handler free of platform
// coupling (no fs/db imports) so it stays portable.
type Lead = {
  email: string;
  name?: string;
  subject?: string;
  message?: string;
  source: "newsletter" | "contact";
  receivedAt: string;
};
const leads: Lead[] = [];

const Newsletter = z.object({
  email: z.string().email(),
  source: z.literal("newsletter"),
});

const Contact = z.object({
  email: z.string().email(),
  source: z.literal("contact"),
  name: z.string().min(1).max(120),
  subject: z.string().min(1).max(120),
  message: z.string().min(1).max(5000),
});

const LeadSchema = z.discriminatedUnion("source", [Newsletter, Contact]);

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const parsed = LeadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid input.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const lead = { ...parsed.data, receivedAt: new Date().toISOString() };
  leads.push(lead);
  // Keep memory bounded — this is dev-only anyway.
  if (leads.length > 1000) leads.shift();

  return NextResponse.json({ ok: true, id: leads.length });
}

export async function GET() {
  // Lightweight introspection. Disable or guard before any real deploy.
  return NextResponse.json({ ok: true, count: leads.length, leads });
}
