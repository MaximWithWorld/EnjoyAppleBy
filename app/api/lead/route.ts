import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rateLimit";
import { sendLeadToTelegram } from "@/lib/telegram";

const MIN_SUBMIT_DELAY_MS = 2000;
const DEVICES = new Set(["iPhone", "iPad", "Mac", "Другое"]);

function isValidPhone(value: string): boolean {
  const digits = String(value).replace(/\D/g, "");
  return /^375(25|29|33|44)\d{7}$/.test(digits);
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const { name, phone, device, comment, company, source, ts } = body as Record<string, unknown>;

  if (typeof company === "string" && company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (typeof ts !== "number" || Date.now() - ts < MIN_SUBMIT_DELAY_MS) {
    return NextResponse.json({ ok: false, error: "too_fast" }, { status: 400 });
  }

  if (typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json({ ok: false, error: "invalid_name" }, { status: 400 });
  }

  if (typeof phone !== "string" || !isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "invalid_phone" }, { status: 400 });
  }

  const safeDevice = typeof device === "string" && DEVICES.has(device) ? device : "Другое";
  const safeComment = typeof comment === "string" ? comment.slice(0, 1000) : "";
  const safeSource = typeof source === "string" ? source.slice(0, 500) : "";

  try {
    await sendLeadToTelegram({
      name: name.trim(),
      phone: phone.trim(),
      device: safeDevice,
      comment: safeComment,
      source: safeSource,
    });
  } catch (err) {
    console.error("Failed to deliver lead to Telegram:", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
