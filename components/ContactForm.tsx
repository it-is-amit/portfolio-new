"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { GlassButton } from "@/components/ui/glass-button";
import { Magnetic } from "@/components/ui/magnetic";
import { copy, profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "mail-app" | "error";

const fieldClass = "block w-full min-w-0 rounded-2xl border border-[rgba(95,37,158,0.16)] bg-white/85 px-4 py-3 text-base text-[var(--midnight-ink)] shadow-[inset_0_1px_2px_rgba(17,24,39,0.04)] outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[var(--slate)] hover:border-[rgba(95,37,158,0.3)] focus:border-[var(--voltage-violet)] focus:bg-white focus:ring-4 focus:ring-[rgba(134,47,231,0.12)] motion-reduce:transition-none sm:text-[15px]";
const labelClass = "mb-1.5 block text-[12px] font-semibold tracking-[0.01em] text-[var(--graphite)]";

function mailtoHref(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}${email ? ` <${email}>` : ""}`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

/**
 * Contact form. Messages are sent by /api/contact (Resend) when the site has an API key; without
 * one, or if sending fails, the visitor's own email app opens with the message already written.
 */
export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState({ name: "", href: "" });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const href = mailtoHref(name, email, message);
    setSentTo({ name, href });
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company: data.get("company") ?? "" }),
      });
      if (response.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      if (response.status === 503) {
        // Sending isn't configured on this deployment: hand over to the visitor's email app.
        window.location.href = href;
        setStatus("mail-app");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent" || status === "mail-app") {
    const sent = status === "sent";
    return (
      <div className="flex flex-col items-center gap-3 rounded-[28px] border border-white/80 bg-white/70 px-6 py-10 text-center shadow-[0_24px_60px_rgba(95,37,158,0.1),inset_0_1px_0_rgba(255,255,255,0.9)]" role="status">
        <CheckCircle2 className="size-10 text-[#059669]" strokeWidth={1.6} aria-hidden="true" />
        <p className="m-0 text-xl font-semibold tracking-[-0.04em] text-[var(--midnight-ink)]">
          {sent ? `Thanks, ${sentTo.name}. Your message is in my inbox.` : "Your email app should open with the message ready to send."}
        </p>
        {!sent ? (
          <a className="text-sm font-semibold text-[var(--ultra-violet)] underline-offset-4 hover:underline" href={sentTo.href}>
            Didn’t open? Try again
          </a>
        ) : null}
        <button
          type="button"
          className="mt-1 min-h-11 rounded-full px-4 text-sm font-semibold text-[var(--graphite)] transition-colors hover:text-[var(--ultra-violet)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--voltage-violet)]"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      className="relative rounded-[28px] border border-white/80 bg-white/65 p-5 text-left shadow-[0_24px_60px_rgba(95,37,158,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-7"
      onSubmit={handleSubmit}
      aria-labelledby={`${id}-title`}
      aria-busy={sending}
    >
      <div className="mb-5 flex flex-col gap-1">
        <h3 className="m-0 text-xl font-semibold tracking-[-0.045em] text-[var(--midnight-ink)] sm:text-2xl" id={`${id}-title`}>{copy.contactFormTitle}</h3>
        <p className="m-0 text-sm leading-relaxed text-[var(--graphite)]">{copy.contactFormIntro}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${id}-name`}>Name</label>
          <input className={fieldClass} id={`${id}-name`} name="name" type="text" autoComplete="name" required maxLength={80} placeholder="Your name" />
        </div>
        <div>
          <label className={labelClass} htmlFor={`${id}-email`}>Email</label>
          <input className={fieldClass} id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@company.com" />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`${id}-message`}>Message</label>
          <textarea className={`${fieldClass} min-h-[132px] resize-y`} id={`${id}-message`} name="message" required minLength={10} maxLength={3000} rows={5} placeholder="The role, the product, the timeline…" />
        </div>
        {/* Honeypot for bots: hidden from people and assistive tech. */}
        <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${id}-company`}>Company</label>
          <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-5 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 min-h-5 text-[13px] leading-snug text-[var(--graphite)]" role="status" aria-live="polite">
          {status === "error" ? (
            <>
              Couldn’t send just now.{" "}
              <a className="font-semibold text-[var(--ultra-violet)] underline underline-offset-4" href={sentTo.href}>
                Send it from your email app
              </a>
              <ArrowUpRight className="ml-0.5 inline size-3.5 align-[-2px] text-[var(--ultra-violet)]" aria-hidden="true" />
            </>
          ) : sending ? "Sending…" : null}
        </p>
        <Magnetic className="w-full sm:w-auto" strength={0.25}>
          <GlassButton type="submit" variant="primary" className="w-full min-h-11 sm:w-auto" disabled={sending}>
            {sending ? "Sending" : "Send message"}
            {sending
              ? <LoaderCircle className="motion-safe:animate-spin" size={15} aria-hidden="true" />
              : <Send size={15} aria-hidden="true" />}
          </GlassButton>
        </Magnetic>
      </div>
    </form>
  );
}
