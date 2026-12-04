"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { contact, contactTopics } from "@/data/site";
import { endpoints, openMailto, postForm } from "@/lib/forms";

type Topic = (typeof contactTopics)[number]["value"];
type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const field =
  "w-full rounded-2xl border border-ink/10 bg-surface px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-muted/60 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";

/**
 * Frontend-only contact form that still reaches a real inbox (see lib/forms.ts).
 * With NEXT_PUBLIC_CONTACT_ENDPOINT set it posts to the form service; without it,
 * it opens the visitor's email app with the message already written.
 */
export function ContactForm() {
  const [topic, setTopic] = useState<Topic>("mentee");
  const [status, setStatus] = useState<Status>("idle");

  const topicLabel = contactTopics.find((t) => t.value === topic)?.label ?? "General";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("topic", topicLabel);
    data.set("_subject", `FMP website: ${topicLabel}`);

    if (!endpoints.contact) {
      openMailto(`FMP website: ${topicLabel}`, `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    const ok = await postForm(endpoints.contact, data);
    if (ok) form.reset();
    setStatus(ok ? "sent" : "error");
  }

  if (status === "sent" || status === "mailto") {
    const sent = status === "sent";
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card flex h-full flex-col items-center justify-center p-10 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-500">
          {sent ? <CheckCircle2 size={32} /> : <Mail size={30} />}
        </span>
        <h3 className="mt-6 text-3xl font-semibold">
          {sent ? (
            <>Message sent. <em>Thank you.</em></>
          ) : (
            <>Almost there. <em>Hit send.</em></>
          )}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {sent
            ? "A real person on the team will read it and reply to the email you gave us."
            : "Your email app should have opened with your message ready to go. If it didn't, write to us directly:"}
        </p>
        {!sent && (
          <a href={`mailto:${contact.email}`} className="mt-4 break-all font-semibold text-brand hover:underline">
            {contact.email}
          </a>
        )}
        <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm font-semibold text-muted underline-offset-4 hover:text-brand hover:underline">
          Write another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card h-full p-6 sm:p-10">
      <fieldset>
        <legend className="text-sm font-medium">What&apos;s this about?</legend>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="What's this about?">
          {contactTopics.map((t) => {
            const active = topic === t.value;
            return (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTopic(t.value)}
                className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  active ? "border-transparent" : "border-ink/10 text-muted hover:border-brand/40 hover:text-ink"
                }`}
              >
                {active && <motion.span layoutId="contact-topic" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className={`relative ${active ? "text-brand-ink" : ""}`}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Full name
          <input required name="name" autoComplete="name" placeholder="Your full name" className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email
          <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium sm:col-span-2">
          Your message
          <textarea
            required
            name="message"
            rows={6}
            minLength={10}
            placeholder="Write it the way you'd say it. A few sentences is plenty."
            className={`${field} resize-y`}
          />
        </label>
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
            role="alert"
          >
            Something went wrong on our side and the message didn&apos;t go through. Please try again, or email us at{" "}
            <a href={`mailto:${contact.email}`} className="font-semibold underline">
              {contact.email}
            </a>
            .
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-muted">
          We&apos;ll only use your details to reply to you.{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-brand">
            Privacy policy
          </Link>
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-primary px-7 py-3.5 disabled:cursor-wait disabled:opacity-70">
          {status === "sending" ? (
            <>
              Sending <Loader2 size={16} className="animate-spin" />
            </>
          ) : (
            <>
              Send message <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
