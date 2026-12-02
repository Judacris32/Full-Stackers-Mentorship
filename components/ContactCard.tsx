import { ArrowRight, Mail } from "lucide-react";
import { contact } from "@/data/site";

/**
 * Visible contact block. Reads the address from data/site.ts (contact.email),
 * so changing the email in one place updates every page that uses this card.
 */
export function ContactCard({ title = "Still have questions?", body = "Send us a message and a real person from the team will reply." }: { title?: string; body?: string }) {
  return (
    <div className="relative overflow-hidden rounded-[32px] bg-ocean-deep p-8 text-white shadow-card sm:p-10">
      <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(59_167_242/0.35),transparent_70%)]" />
      <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ocean-tertiary/15 text-ocean-tertiary">
          <Mail size={24} />
        </span>
        <div className="flex-1">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-2 text-white/75">{body}</p>
          <p className="mt-3 text-sm text-white/60">Email</p>
          <a href={`mailto:${contact.email}`} className="break-all text-lg font-semibold text-ocean-tertiary hover:text-white">
            {contact.email}
          </a>
        </div>
        <a href={`mailto:${contact.email}`} className="btn bg-ocean-tertiary px-6 py-3 text-ocean-deep hover:-translate-y-0.5 hover:bg-white">
          Email us <ArrowRight size={18} />
        </a>
      </div>
    </div>
  );
}
