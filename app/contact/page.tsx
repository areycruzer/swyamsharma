import type { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Swyam Sharma.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-dvh space-y-5 border-x bg-background px-4 py-16 sm:px-6">
      <h1 className="section-heading">Contact</h1>
      <p>For software engineering and applied AI opportunities, email <a className="underline underline-offset-4" href="mailto:swyam7@gmail.com">swyam7@gmail.com</a>.</p>
      {process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID && <ContactForm />}
    </main>
  );
}
