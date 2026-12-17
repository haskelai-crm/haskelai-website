import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions | HaskelAI",
  description: "General terms for using the HaskelAI website.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen px-6 pb-24 pt-32">
      <article className="mx-auto max-w-3xl space-y-8 text-ink-2 leading-relaxed">
        <header>
          <h1 className="display mb-3 text-4xl font-bold text-ink">Terms and Conditions</h1>
          <p className="text-sm text-ink-3">Last updated: 17 December 2026</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Using this website</h2>
          <p>These terms apply to the HaskelAI marketing website at haskelai.in. You may browse it and use its available forms for their intended purposes. Please provide accurate information when submitting a form and do not interfere with the website or attempt unauthorized access to its services.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Products and offers</h2>
          <p>Product descriptions, features, availability, and promotional prices on this website are general information and may change. A product subscription or service is governed by the terms and price shown when you sign up or enter a separate agreement. Joining a waiting list does not itself purchase a subscription.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Partner applications</h2>
          <p>Submitting an institution or industry application does not create an account, guarantee acceptance, or establish a commercial relationship. Any approved work, compensation, or service arrangement requires a separate agreement. You can read more about the forms in the <Link href="/partners/privacy" className="text-accent underline">partner application privacy notice</Link>.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Content and external services</h2>
          <p>HaskelAI owns or has permission to use the text, branding, design, and other material on this website. You may not copy or reuse it in a way that suggests HaskelAI endorses you without permission. Links to separate HaskelAI applications or third-party websites may be subject to their own terms and privacy policies.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Availability and changes</h2>
          <p>We work to keep the website accurate and available, but may change, pause, or remove content and features. Please confirm important product details with HaskelAI before relying on them for a purchase or business decision. We may update these terms; the date at the top shows the current version.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Privacy</h2>
          <p>Our <Link href="/privacy" className="text-accent underline">Privacy Policy</Link> explains how information is handled on this website.</p>
        </section>
      </article>
    </main>
  );
}
