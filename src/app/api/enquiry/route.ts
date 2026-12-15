import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";

const SUBMISSIONS_DIR = path.join(process.cwd(), "data", "submissions");

async function notifyWebhook(payload: Record<string, unknown>) {
  const url = process.env.LEAD_NOTIFICATION_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Non-blocking notification failure
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid form input",
        },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ ok: true, id: "ignored" });
    }

    const record = {
      id: crypto.randomUUID(),
      type: "enquiry",
      name: parsed.data.name,
      phone: parsed.data.phone,
      interest: parsed.data.interest,
      preferredVisitDate: parsed.data.preferredVisitDate,
      notes: parsed.data.notes,
      locale: parsed.data.locale,
      createdAt: new Date().toISOString(),
    };

    try {
      await fs.mkdir(SUBMISSIONS_DIR, { recursive: true });
      await fs.appendFile(
        path.join(SUBMISSIONS_DIR, "enquiries.jsonl"),
        `${JSON.stringify(record)}\n`,
        "utf-8"
      );
    } catch {
      // Read-only filesystem fallback in serverless preview
    }

    await notifyWebhook(record);

    return NextResponse.json({ ok: true, id: record.id });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request" },
      { status: 500 }
    );
  }
}
