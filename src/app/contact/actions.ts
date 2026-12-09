"use server";

import { CONTACT } from "@/data/company";
import { FIELDS, emptyValues, validate, type FormState, type Values } from "@/lib/contact";

// Sends the message by email through the Resend HTTP API (no extra package).
// Set these environment variables on the host (for example in Vercel):
//   RESEND_API_KEY  – API key from resend.com
//   CONTACT_FROM    – a sender on a domain verified in Resend, e.g. "ADDA website <website@addabuild.ie>"
//   CONTACT_TO      – optional; defaults to the address on ADDA's letterhead
// Until they are set, the form says it cannot send and offers a ready-written
// email instead, so a message is never silently lost.

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = { ...emptyValues } as Values;
  for (const f of FIELDS) values[f] = String(formData.get(f) ?? "");

  // Hidden field only automated form-fillers complete: pretend it worked.
  if (String(formData.get("website") ?? "").trim()) return { status: "success", errors: {}, values: emptyValues };

  const errors = validate(values);
  if (Object.keys(errors).length) return { status: "error", errors, values };

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return { status: "unconfigured", errors: {}, values };

  const text = [
    `Name: ${oneLine(values.name)}`,
    `Email: ${oneLine(values.email)}`,
    `Phone: ${oneLine(values.phone) || "not given"}`,
    `Subject: ${oneLine(values.subject)}`,
    "",
    values.message.trim(),
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO || CONTACT.email],
        reply_to: oneLine(values.email),
        subject: `Website enquiry: ${oneLine(values.subject)}`.slice(0, 200),
        text,
      }),
    });
    if (!res.ok) throw new Error(`Email service replied ${res.status}`);
    return { status: "success", errors: {}, values: emptyValues };
  } catch (error) {
    console.error("[contact form]", error);
    return {
      status: "error",
      errors: {},
      values,
      message: "Sorry, your message could not be sent. Please try again, or email or call us using the details on this page.",
    };
  }
}
