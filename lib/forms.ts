import { contact } from "@/data/site";

/**
 * Form sending without a backend.
 *
 * Set a Formspree-style form URL in .env.local and in Vercel's environment variables:
 *   NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx   (contact form)
 *   NEXT_PUBLIC_APPLY_ENDPOINT=https://formspree.io/f/yyyyyyy     (optional — apply form;
 *                                                                  falls back to the contact one)
 *
 * When no endpoint is set, forms fall back to opening the visitor's email app with the
 * message already written to contact.email, so nothing is ever silently lost.
 */
export const endpoints = {
  contact: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
  apply: process.env.NEXT_PUBLIC_APPLY_ENDPOINT || process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
};

/** Posts the form to the endpoint. Resolves true when the service accepted it. */
export async function postForm(endpoint: string, data: FormData): Promise<boolean> {
  try {
    const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
    return res.ok;
  } catch {
    return false;
  }
}

/** Opens the visitor's email app with a pre-written message to contact.email. */
export function openMailto(subject: string, body: string) {
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Turns FormData into readable "Label: value" lines for a mailto body. */
export function formToText(data: FormData, labels: Record<string, string>) {
  return Object.entries(labels)
    .map(([key, label]) => {
      const value = String(data.get(key) ?? "").trim();
      return value ? `${label}: ${value}` : "";
    })
    .filter(Boolean)
    .join("\n\n");
}
