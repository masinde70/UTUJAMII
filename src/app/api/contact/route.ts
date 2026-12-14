import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createMessage } from "@/lib/cms/messages";
import { getHomePage } from "@/lib/cms/pages";
import { HOME_FALLBACK } from "@/lib/cms/home-fallback";

export const runtime = "nodejs";

type Body = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  const name = clean(body.name, 200);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 50);
  const message = clean(body.message, 5000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 },
    );
  }
  if (!/.+@.+\..+/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  try {
    await createMessage({
      name,
      email,
      phone: phone || undefined,
      message,
    });
  } catch (err) {
    console.error("[contact] firestore write failed", err);
    return NextResponse.json(
      { ok: false, error: "Could not save your message. Please try again." },
      { status: 500 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const home = await getHomePage();
      const recipient = home?.contactEmail ?? HOME_FALLBACK.contactEmail;
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from:
          process.env.RESEND_FROM_ADDRESS ??
          "UTU JAMII <onboarding@resend.dev>",
        to: [recipient],
        replyTo: email,
        subject: `New contact form message from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          phone ? `Phone: ${phone}` : null,
          "",
          message,
        ]
          .filter((line) => line !== null)
          .join("\n"),
      });
    } catch (err) {
      console.error(
        "[contact] resend email failed (message was saved to Firestore)",
        err,
      );
    }
  } else {
    console.warn(
      "[contact] RESEND_API_KEY not set; skipping email notification",
    );
  }

  return NextResponse.json({ ok: true });
}
