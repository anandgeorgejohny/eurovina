import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { consultationSchema } from "@/lib/validation";

/**
 * Simple in-memory sliding-window rate limiter per IP (5 requests / 10 minutes).
 * For multi-instance production deployments, replace with Redis/Upstash rate limiting.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Too many enquiries submitted from this address. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot triggered: silently accept without sending notifications
  if (data.companyWebsite && data.companyWebsite.length > 0) {
    return NextResponse.json({
      ok: true,
      referenceId: "EV-RECEIVED",
      message: "Thank you. Your consultation request has been received.",
    });
  }

  const referenceId = `EV-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  let delivered = false;

  // 1. Optional Resend API email dispatch when configured
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL;
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL || "enquiries@eurovianmigration.com";

  if (resendApiKey && toEmail) {
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `[Eurovian Enquiry ${referenceId}] ${data.service} — ${data.destination}`,
          html: `
            <div style="font-family:Inter,Arial,sans-serif;color:#17223B;max-width:600px">
              <h2 style="color:#061747;margin-bottom:4px">New Consultation Request</h2>
              <p style="color:#687386;margin-top:0">Reference: <strong>${referenceId}</strong></p>
              <hr style="border:none;border-top:1px solid #E8EAF0;margin:20px 0" />
              <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
              <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
              <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(data.phone)}</p>
              <p><strong>Current Residence:</strong> ${escapeHtml(data.currentResidence)}</p>
              <p><strong>Service:</strong> ${escapeHtml(data.service)}</p>
              <p><strong>Destination:</strong> ${escapeHtml(data.destination)}</p>
              <p><strong>Message:</strong><br/>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
              <p style="font-size:12px;color:#687386;margin-top:24px">Submitted at ${submittedAt}</p>
            </div>
          `,
        }),
      });
      if (emailRes.ok) delivered = true;
    } catch (err) {
      console.error("[consultation] Email dispatch error:", err);
    }
  }

  // 2. Optional signed HTTPS webhook dispatch when configured
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET || "";
  if (webhookUrl) {
    try {
      const payloadString = JSON.stringify({
        referenceId,
        submittedAt,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        currentResidence: data.currentResidence,
        service: data.service,
        destination: data.destination,
        message: data.message,
      });

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        const signature = crypto
          .createHmac("sha256", webhookSecret)
          .update(payloadString)
          .digest("hex");
        headers["X-Eurovian-Signature"] = signature;
      }

      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: payloadString,
      });
      if (hookRes.ok) delivered = true;
    } catch (err) {
      console.error("[consultation] Webhook dispatch error:", err);
    }
  }

  // Honest handling when no external provider credentials are configured yet
  if (!resendApiKey && !webhookUrl) {
    if (process.env.NODE_ENV === "production") {
      console.warn(
        `[consultation] Received ${referenceId} but ENQUIRY_TO_EMAIL / RESEND_API_KEY / ENQUIRY_WEBHOOK_URL are not configured.`
      );
      return NextResponse.json(
        {
          error:
            "Enquiry delivery is not configured on this server yet. Please configure RESEND_API_KEY and ENQUIRY_TO_EMAIL or ENQUIRY_WEBHOOK_URL in your environment variables.",
        },
        { status: 503 }
      );
    }

    // In local development, log structured validation confirmation without dumping secrets
    console.info("[consultation:dev]", {
      referenceId,
      submittedAt,
      service: data.service,
      destination: data.destination,
    });
    return NextResponse.json({
      ok: true,
      referenceId,
      delivery: "development-preview",
      message:
        "Your enquiry passed server validation (development mode). Configure RESEND_API_KEY or ENQUIRY_WEBHOOK_URL in .env.local to deliver live notifications.",
    });
  }

  if (!delivered) {
    return NextResponse.json(
      {
        error:
          "We could not deliver your request at this moment. Please try again shortly.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    delivery: "dispatched",
    message:
      "Thank you. Your enquiry has been securely transmitted to the Eurovian Migration advisory desk.",
  });
}
