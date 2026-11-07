"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { z } from "zod";

import { countries, enquiryTypes, inboxes } from "@/lib/contact";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "country" | "enquiryType" | "reference" | "message", string>>;
  values?: Record<string, string>;
  /** Changes on every response so the form can remount with the returned values. */
  attempt?: number;
};

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "That name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  country: z.enum(countries, "Please choose your country."),
  enquiryType: z.enum(
    enquiryTypes.map((type) => type.value) as [string, ...string[]],
    "Please choose what your enquiry is about.",
  ),
  reference: z
    .string()
    .trim()
    .max(50, "That reference looks too long.")
    .regex(/^[A-Za-z0-9 #\-/]*$/, "Use letters, numbers and dashes only."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail.")
    .max(5000, "Please keep it under 5,000 characters."),
});

// Namecheap Private Email. Enquiries are sent from this mailbox, with replies going to the visitor.
const SMTP_HOST = "mail.privateemail.com";
const SMTP_USER = inboxes.info.address;

// Best-effort, per-instance throttle: 5 submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

// Strip characters that could break or inject into email headers.
const headerSafe = (value: string) => value.replace(/[\r\n]+/g, " ").slice(0, 150);

export async function sendEnquiry(previous: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = (previous.attempt ?? 0) + 1;
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    country: String(formData.get("country") ?? ""),
    enquiryType: String(formData.get("enquiryType") ?? ""),
    reference: String(formData.get("reference") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // Honeypot: bots fill it, but so can a phone's autofill, so flag the enquiry instead of dropping it.
  const suspicious = Boolean(formData.get("hp_field"));

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      errors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", errors, values: raw, attempt };
  }

  const data = parsed.data;
  const type = enquiryTypes.find((item) => item.value === data.enquiryType)!;
  const inbox = inboxes[type.inbox];

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return {
      status: "error",
      message: `Too many messages in a short time. Please try again later or email ${inbox.address}.`,
      values: raw,
      attempt,
    };
  }

  const password = process.env.SMTP_PASSWORD;
  if (!password) {
    console.error("Contact form is not configured: set SMTP_PASSWORD.");
    return {
      status: "error",
      message: `Our contact form is temporarily unavailable. Please email ${inbox.address} and include your country and booking reference.`,
      values: raw,
      attempt,
    };
  }

  const subject = headerSafe(
    `${suspicious ? "[Possible spam] " : ""}[${data.country}] ${type.label}${data.reference ? ` – Ref ${data.reference}` : ""} – ${data.name}`,
  );
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Country: ${data.country}`,
    `Enquiry type: ${type.label}`,
    `Booking / reference number: ${data.reference || "Not provided"}`,
    "",
    data.message,
    "",
    "Sent from the contact form on traveloservices.com",
  ].join("\n");

  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port: 465,
        secure: true,
        auth: { user: SMTP_USER, pass: password },
        connectionTimeout: 10_000,
        socketTimeout: 10_000,
      })
      .sendMail({
        from: `"Travelo Website" <${SMTP_USER}>`,
        to: inbox.address,
        replyTo: data.email,
        subject,
        text,
      });
  } catch (error) {
    console.error("Contact form delivery failed", error);
    return {
      status: "error",
      message: `Sorry, your message could not be sent. Please email ${inbox.address} directly.`,
      values: raw,
      attempt,
    };
  }

  console.info(`Contact enquiry delivered to ${inbox.address}`);

  return {
    status: "success",
    message: `Thanks, ${data.name.split(" ")[0]}. Your message has been sent to our ${inbox.label.toLowerCase()} team and we'll reply to ${data.email}.`,
  };
}
