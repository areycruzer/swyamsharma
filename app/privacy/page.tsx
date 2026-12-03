import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Swyam Sharma’s portfolio handles visits, contact messages, and theme preferences.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy · Swyam Sharma",
    description: "How this portfolio handles visits, contact messages, and theme preferences.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  const hasAnalytics = Boolean(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN);
  const hasContactForm = Boolean(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID);

  return (
    <main id="main-content" className="min-h-dvh space-y-5 border-x bg-background px-4 py-16 sm:px-6">
      <Link href="/" target="_blank" rel="noopener noreferrer" prefetch={false} className="inline-flex min-h-10 items-center gap-2 text-sm font-medium underline underline-offset-4">
        <ArrowLeft size={15} aria-hidden="true" /> Back to the portfolio
      </Link>
      <h1 className="font-serif text-4xl tracking-tight">Privacy</h1>
      <div className="space-y-7 text-base leading-7 text-muted-foreground">
        <section>
          <h2 className="mb-1 text-xl font-semibold tracking-tight text-foreground">Visits and clicks</h2>
          <p>
            {hasAnalytics
              ? "I use PostHog to understand which pages and links people visit. Browser analytics uses in-memory storage. When someone follows a résumé or profile link, the redirect can record the referrer’s domain, device type, and approximate city, region, and country supplied by Vercel."
              : "The published site runs on Vercel. PostHog analytics is disabled in this version of the site."}
          </p>
        </section>
        <section>
          <h2 className="mb-1 text-xl font-semibold tracking-tight text-foreground">Contact</h2>
          <p>
            {hasContactForm
              ? "The contact form sends your name, email address, and message to Formspree, which forwards them to my inbox. I use that information to reply."
              : "The email link opens your mail app. I receive the information you include when you send the email."}
          </p>
        </section>
        <section>
          <h2 className="mb-1 text-xl font-semibold tracking-tight text-foreground">Theme preference</h2>
          <p>Your browser stores your chosen theme so it’s available the next time you visit from the same browser.</p>
        </section>
        <p>For privacy questions, email <a className="font-medium text-foreground underline underline-offset-4" href="mailto:swyam7@gmail.com">swyam7@gmail.com</a>.</p>
      </div>
    </main>
  );
}
