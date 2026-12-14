import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Message } from "@/components/shared/site-icons";
import { portfolioOpenGraph } from "@/config/site";
import { personalClientConfig } from "@/config/site-client";
import { publicEmailContact, socialsConfig } from "@/config/socials";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Swyam Sharma (Cruzer), a software engineer in Delhi NCR working on voice agents, developer tools, and security research.",
  alternates: { canonical: "/contact" },
  openGraph: { ...portfolioOpenGraph, url: "/contact" },
};

const profiles = socialsConfig
  .filter(({ action, enabled, href }) => action === "external" && enabled !== false && href)
  .sort((a, b) => a.order - b.order);

export default function ContactPage() {
  const { fullName, avatar, location } = personalClientConfig;

  return (
    <main id="main-content" className="min-h-dvh overflow-x-clip border-x bg-background pt-20 pb-12 sm:pt-24">
      <header className="px-6 pb-8 sm:px-8 sm:pb-10">
        <div className="flex items-center gap-4 sm:gap-5">
          <Image
            src={avatar.src}
            alt={avatar.alt}
            width={96}
            height={96}
            className="size-16 shrink-0 rounded-lg border border-border object-cover sm:size-24"
          />
          <div className="min-w-0">
            <h1 className="wrap-anywhere font-serif text-4xl leading-none sm:text-5xl">{fullName}</h1>
            <p className="mt-2 wrap-anywhere text-sm text-muted-foreground sm:text-base">
              Software engineer <span aria-hidden="true">·</span> {location.label}
            </p>
          </div>
        </div>
        <div className="mt-5 max-w-[62ch] space-y-3 wrap-anywhere text-base leading-relaxed text-pretty text-muted-foreground">
          <p>I also go by <strong className="font-medium text-foreground">Cruzer</strong> online. I work on voice agents, developer tools, and security research.</p>
          <p>Recent work includes Kwik 112, a multilingual emergency intake prototype, and Substrate Friction, a benchmark for test selection in coding agents.</p>
        </div>
      </header>

      <section aria-labelledby="contact-email-heading">
        <h2 id="contact-email-heading" className="section-heading max-w-full wrap-anywhere">Get in touch</h2>
        <div className="space-y-4 px-6 pt-5 pb-8 sm:px-8 sm:pb-10">
          <p className="max-w-[62ch] wrap-anywhere text-base leading-relaxed text-pretty text-muted-foreground">
            Email me about software engineering opportunities, applied AI projects, or open-source collaborations.
          </p>
          <a
            href={publicEmailContact.href}
            className="micro-transition inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full border border-ichigo-orange bg-ichigo-orange/10 px-4 py-2 font-medium text-foreground hover:bg-ichigo-orange/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            <Message className="size-5 shrink-0" />
            <span className="wrap-anywhere">{publicEmailContact.handle}</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="contact-profiles-heading">
        <h2 id="contact-profiles-heading" className="section-heading max-w-full wrap-anywhere">Profiles and résumé</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2">
          {profiles.map(({ id, platform, handle, href }) => (
            <li key={id} className="min-w-0 border-b border-border sm:odd:border-r">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="micro-transition flex min-h-14 items-center justify-between gap-3 px-6 py-3.5 hover:bg-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground sm:px-8"
              >
                <span className="min-w-0">
                  <span className="block wrap-anywhere font-medium">{platform}</span>
                  <span className="mt-0.5 block wrap-anywhere font-mono text-xs text-muted-foreground">{handle}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID && (
        <section aria-labelledby="contact-message-heading" className="mt-8">
          <h2 id="contact-message-heading" className="section-heading max-w-full wrap-anywhere">Send a message</h2>
          <div className="px-6 pt-5 sm:px-8">
            <ContactForm />
          </div>
        </section>
      )}
    </main>
  );
}
