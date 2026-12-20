import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const honeypot =
    typeof payload.website === "string" ? payload.website.trim() : "";

  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (
    name.length < 2 ||
    name.length > 100 ||
    message.length < 10 ||
    message.length > 5000 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254
  ) {
    return NextResponse.json(
      { error: "Please provide a valid name, email, and message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL ?? "itskhansaehsan@gmail.com";

  if (!apiKey || !senderEmail) {
    return NextResponse.json(
      { error: "Contact service is not configured." },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br>");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      signal: controller.signal,
      cache: "no-store",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: "Khansa Ehsan Portfolio",
          email: senderEmail,
        },
        to: [
          {
            name: "Khansa Ehsan",
            email: receiverEmail,
          },
        ],
        replyTo: {
          name,
          email,
        },
        subject: `Portfolio inquiry from ${name}`,
        textContent: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        htmlContent: `
          <h2>New portfolio inquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Message:</strong><br>${safeMessage}</p>
        `,
      }),
    });

    if (!response.ok) {
      const responseBody = await response.text();
      console.error("Brevo contact request failed.", {
        status: response.status,
        body: responseBody,
      });
      clearTimeout(timeout);
      return NextResponse.json(
        { error: "Your message could not be sent. Please try again." },
        { status: 502 },
      );
    }

    const delivery = (await response.json()) as { messageId?: string };
    clearTimeout(timeout);
    console.info("Brevo contact request accepted.", {
      messageId: delivery.messageId,
      receiverEmail,
    });
    return NextResponse.json({
      ok: true,
      messageId: delivery.messageId,
    });
  } catch (error) {
    clearTimeout(timeout);
    console.error("Brevo contact request threw an error.", error);
    return NextResponse.json(
      { error: "Your message could not be sent. Please try again." },
      { status: 502 },
    );
  }
}
