import { NextResponse } from "next/server";
import { Resend } from "resend";

// TODO: swap to client email before launch
const RECIPIENT = "daynetrosclair@icloud.com";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const { name, email, message, website } = body as {
    name?: string;
    email?: string;
    message?: string;
    website?: string;
    company?: string;
    phone?: string;
  };

  // Honeypot check — bots fill the hidden website field
  if (website) {
    // Silently return 200 so bots do not learn they were caught
    return NextResponse.json({ ok: true });
  }

  // Required field validation
  if (!name || typeof name !== "string" || name.trim() === "") {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json(
      { error: "A valid email address is required." },
      { status: 400 }
    );
  }
  if (!message || typeof message !== "string" || message.trim() === "") {
    return NextResponse.json(
      { error: "Message is required." },
      { status: 400 }
    );
  }

  const company = typeof body.company === "string" ? body.company : "";
  const phone = typeof body.phone === "string" ? body.phone : "";

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: "Obsidian Shield Contact <onboarding@resend.dev>",
      to: [RECIPIENT],
      replyTo: email.trim(),
      subject: `New dealer inquiry from ${name.trim()}`,
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        company ? `Company: ${company.trim()}` : null,
        phone ? `Phone: ${phone.trim()}` : null,
        "",
        "Message:",
        message.trim(),
      ]
        .filter((line) => line !== null)
        .join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact route] Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
