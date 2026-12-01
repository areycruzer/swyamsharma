"use client";

import { useState, useRef, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

type Status = "idle" | "submitting" | "success" | "error";

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!FORMSPREE_ID) return;
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        formRef.current?.reset();
        // Capture event with no PII
        try {
          const posthog = (await import("posthog-js")).default;
          posthog.capture("contact_form_submitted");
        } catch {
          // PostHog not loaded
        }
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(
          (data as Record<string, string>).error ||
            `Something went wrong (${res.status})`
        );
        setStatus("error");
        try {
          const posthog = (await import("posthog-js")).default;
          posthog.capture("contact_form_error", { status: res.status });
        } catch {
          // PostHog not loaded
        }
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="relative z-10 flex flex-col gap-4 w-full max-w-md mx-auto"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
      <input type="hidden" name="_subject" value="Portfolio message" />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          disabled={status === "submitting"}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          disabled={status === "submitting"}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={2000}
          rows={4}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring resize-none"
          disabled={status === "submitting"}
        />
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4 mr-2" />
            Send message
          </>
        )}
      </Button>

      <div aria-live="polite" className="text-sm text-center">
        {status === "success" && (
          <p className="text-green-600 dark:text-green-400 flex items-center justify-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" />
            Thanks, I&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 dark:text-red-400 flex items-center justify-center gap-1.5 flex-wrap">
            <AlertCircle className="h-4 w-4" />
            {errorMsg} Or{" "}
            <a
              href="mailto:swyam7@gmail.com"
              className="underline underline-offset-4"
            >
              email me directly
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

export default function ContactSection() {
  return (
    <div className="contact-block">
      <div>
        <h2>Get in touch<span>.</span></h2>
        <p>I’m open to software engineering and applied AI roles in India or remotely.</p>
        <a className="contact-email" href="mailto:swyam7@gmail.com">swyam7@gmail.com <ArrowUpRight size={19} /></a>
        <div className="contact-socials"><a href="/go/linkedin?src=contact" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="/go/github?src=contact" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a></div>
      </div>
      {FORMSPREE_ID && <ContactForm />}
    </div>
  );
}
