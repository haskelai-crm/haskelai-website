import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | HaskelAI",
  description: "How the HaskelAI website handles information you provide and technical data from your visit.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 pb-24 pt-32">
      <article className="mx-auto max-w-3xl space-y-8 text-ink-2 leading-relaxed">
        <header>
          <h1 className="display mb-3 text-4xl font-bold text-ink">Privacy Policy</h1>
          <p className="text-sm text-ink-3">Last updated: 17 December 2026</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">About this policy</h2>
          <p>This policy describes the HaskelAI marketing website at haskelai.in. A HaskelAI product or a separate application may have additional privacy information for its own accounts and services.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Information we receive</h2>
          <p>If you submit an institution or industry partner application, we receive the details you enter, such as contact information, organization or professional background, and your responses. Industry applicants may also upload a resume. If you check an application status, the registration service uses your email address and a verification code to confirm access.</p>
          <p>The contact form on this website is currently a preview. Its success message appears in your browser, but the form does not send your message to HaskelAI.</p>
          <p>Our hosting and service providers may process technical information needed to serve the website and protect it, such as your IP address, browser information, and request logs.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">How we use information</h2>
          <p>We use partner application information to review applications, contact applicants, verify professional details where the applicant agrees, and provide application status. Technical information is used to operate, secure, and troubleshoot the website and related services.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Storage and sharing</h2>
          <p>Partner applications are sent from your browser to the HaskelAI registration service. Providers that host the website, run the application service, store uploaded files, or deliver email may process information for those functions.</p>
          <p>The industry application keeps draft text in your browser&apos;s session storage so you can continue the form. It does not save your resume file in browser storage. You can clear the draft by closing the tab or clearing this site&apos;s browser data.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Retention and your choices</h2>
          <p>Application information is kept as needed to review and administer applications, respond to requests, and meet applicable requirements. If you submitted an application, you can reply to the email you received from HaskelAI to ask about, correct, or request deletion of your information, subject to applicable requirements.</p>
          <p>See the <Link href="/partners/privacy" className="text-accent underline">partner application privacy notice</Link> for more detail about those forms.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-ink">Changes</h2>
          <p>We may update this policy as the website and services change. The date at the top shows when this version was last updated.</p>
        </section>
      </article>
    </main>
  );
}
