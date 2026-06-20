import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const RECIPIENT_EMAIL = "mitashaofficial@gmail.com";
const LOCAL_INBOX_PATH = path.join(process.cwd(), ".data", "hire-submissions.jsonl");

type HirePayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as HirePayload;
    const firstName = body.firstName?.trim();
    const lastName = body.lastName?.trim();
    const email = body.email?.trim();
    const message = body.message?.trim();

    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 },
      );
    }

    const smtpUser = process.env.GMAIL_USER;
    const smtpPassword = process.env.GMAIL_APP_PASSWORD;

    const subject = `Hire Me inquiry from ${firstName} ${lastName}`;
    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827">
        <h2 style="margin:0 0 16px">New hire me message</h2>
        <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <div style="padding:16px;border-left:4px solid #0f766e;background:#f8fafc">
          ${escapeHtml(message).replace(/\n/g, "<br />")}
        </div>
      </div>
    `;

    const submission = {
      submittedAt: new Date().toISOString(),
      firstName,
      lastName,
      email,
      message,
    };

    const payload = `${JSON.stringify(submission)}\n`;
    await mkdir(path.dirname(LOCAL_INBOX_PATH), { recursive: true });
    await appendFile(LOCAL_INBOX_PATH, payload, "utf8");

    if (smtpUser && smtpPassword) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: smtpUser,
            pass: smtpPassword,
          },
        });

        await transporter.sendMail({
          from: smtpUser,
          to: RECIPIENT_EMAIL,
          replyTo: email,
          subject,
          text: `Name: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`,
          html,
        });

        return NextResponse.json(
          { message: "Your message was sent successfully." },
          { status: 200 },
        );
      } catch (error) {
        console.error("Hire form mail send failed, saved locally instead:", error);
      }
    }

    return NextResponse.json(
      {
        message:
          "Your message was received. Email delivery is not configured yet, so it has been saved locally for now.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Hire form mail error:", error);

    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 },
    );
  }
}
