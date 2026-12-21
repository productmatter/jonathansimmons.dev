"use server";

import { contact } from "../content";

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "error"; message: string; values: Record<string, string> };

const TO = "jonathan@productmatter.co";
const FROM = "jonathansimmons.dev <hello@notices.productmatter.co>";

export async function sendNote(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    company: String(formData.get("company") ?? "").trim(),
    help: String(formData.get("help") ?? "").trim(),
    timeline: String(formData.get("timeline") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Hidden field people never see. Bots that fill every input get a quiet success and nothing is sent.
  if (String(formData.get("website") ?? "").length > 0) return { status: "sent" };

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
  if (!values.name || !validEmail || values.message.length < 10) {
    return { status: "error", message: contact.errors.invalid, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set; contact note not sent");
    return { status: "error", message: contact.errors.failed, values };
  }

  const subject = `${values.help || "Note"} from ${values.name}${values.company ? ` (${values.company})` : ""}`;
  const text = [
    `From: ${values.name} <${values.email}>`,
    ...(values.company ? [`Company and role: ${values.company}`] : []),
    ...(values.help ? [`Help wanted: ${values.help}`] : []),
    ...(values.timeline ? [`Timeline: ${values.timeline}`] : []),
    "",
    values.message,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [TO], reply_to: values.email, subject, text }),
  });

  if (!response.ok) {
    console.error("Resend rejected contact note", response.status, await response.text());
    return { status: "error", message: contact.errors.failed, values };
  }

  return { status: "sent" };
}
