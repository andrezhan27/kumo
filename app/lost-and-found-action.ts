"use server";

import { createHmac } from "node:crypto";
import { restaurantInfo } from "@/lib/content";
import { reportLimits, type ReportField } from "@/lib/lost-and-found";

export type ReportState = {
  attempt?: number;
  outcome?: "sent" | "invalid" | "unavailable";
  invalidFields?: ReportField[];
  missingContact?: boolean;
  values?: Partial<Record<ReportField, string>>;
};

const fields = Object.keys(reportLimits) as ReportField[];
const belgianDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Brussels", dateStyle: "short" });
const emailAddress = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+$/i;

export async function submitLostItem(previous: ReportState, formData: FormData): Promise<ReportState> {
  if (formData.get("website")) return { outcome: "sent" };

  const attempt = (previous.attempt ?? 0) + 1;
  const values: Partial<Record<ReportField, string>> = {};
  const invalidFields = new Set<ReportField>();
  for (const field of fields) {
    const raw = formData.get(field);
    if (field === "name" && raw === null) continue;
    if (typeof raw !== "string") {
      invalidFields.add(field);
      continue;
    }

    const value = raw.trim();
    if (value.length > reportLimits[field]) invalidFields.add(field);
    values[field] = value.slice(0, reportLimits[field]);
  }

  const { date = "", service, name, item, description, email, phone } = values;
  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith("0000") ||
    Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date ||
    date > belgianDate.format(new Date())) invalidFields.add("date");
  if (service !== "lunch" && service !== "dinner") invalidFields.add("service");
  if (name && /[\r\n]/.test(name)) invalidFields.add("name");
  if (!item || /[\r\n]/.test(item)) invalidFields.add("item");
  if (!description) invalidFields.add("description");
  if (email && !emailAddress.test(email)) invalidFields.add("email");
  if (phone && (!/^\+?[\d ().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 6)) invalidFields.add("phone");

  const missingContact = !email && !phone;
  if (invalidFields.size || missingContact) {
    return { attempt, outcome: "invalid", invalidFields: [...invalidFields], missingContact, values };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.LOST_AND_FOUND_FROM?.trim();
  const unavailable = { attempt, outcome: "unavailable", values } as const;
  if (!apiKey || !from) {
    console.error("KUMO Lost & Found email is missing its API key or sender.");
    return unavailable;
  }

  const body = JSON.stringify({
    from,
    to: [process.env.LOST_AND_FOUND_TO?.trim() || restaurantInfo.email],
    ...(email && { reply_to: email }),
    subject: "[KUMO] Nouvelle demande — objet perdu",
    text: [
      `Date de la visite : ${date}`,
      `Service : ${service === "lunch" ? "Déjeuner" : "Dîner"}`,
      `Nom de la réservation : ${name || "—"}`,
      `Objet : ${item}`,
      `E-mail : ${email || "—"}`,
      `Téléphone : ${phone || "—"}`,
      "",
      "Description :",
      description,
    ].join("\n"),
  });
  const idempotencyKey = createHmac("sha256", apiKey).update(body).digest("hex");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `lost-and-found/${idempotencyKey}`,
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return { outcome: "sent" };
    console.error("KUMO Lost & Found email provider returned status", response.status);
  } catch {
    console.error("KUMO Lost & Found email provider could not be reached.");
  }

  return unavailable;
}
