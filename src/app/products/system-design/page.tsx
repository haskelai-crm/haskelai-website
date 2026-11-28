import type { Metadata } from "next";
import Link from "next/link";
import { systemDesignUrl } from "@/lib/systemDesign";

export const metadata: Metadata = {
  title: "System Design Lab | HaskelAI",
  description: "Learn system design by building architectures, simulating traffic, and reviewing practical feedback.",
};

export default function SystemDesignPage() {
  return (
    <main className="min-h-screen px-6 pb-24 pt-32">
      <div className="mx-auto max-w-7xl">
        <Link href="/products" className="text-sm font-medium text-accent hover:text-accent-2">
          ← All products
        </Link>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4 text-accent">Pro early-access registration is open</p>
            <h1 className="display mb-6 text-4xl font-bold md:text-6xl">HaskelAI System Design Lab</h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-ink-2">
              Practice system design in an interactive workspace. Build an architecture, connect its components,
              simulate traffic, and use feedback to improve your design.
            </p>
            <p className="mb-6 text-base font-semibold text-ink">
              Pre-register for Pro at <span className="text-accent">₹599/month</span> instead of <s className="text-ink-3">₹999/month</s> — 40% off.
            </p>
            <a
              href={systemDesignUrl}
              className="inline-flex items-center rounded-md bg-accent px-7 py-3.5 font-semibold text-white shadow-e1 transition-colors hover:bg-accent-2"
            >
              Register for the Pro offer ↗
            </a>
            <p className="mt-3 text-sm text-ink-3">Create a free account, then join the Pro waiting list to lock in the offer. Payments are not open yet.</p>
          </div>
          <div className="grid gap-4 rounded-[var(--radius-xl)] border border-line bg-surface p-6 shadow-e2 sm:grid-cols-2">
            {[
              ["Build", "Place and connect infrastructure components on a visual canvas."],
              ["Simulate", "Explore how traffic moves through your architecture."],
              ["Learn", "Work through real-world design scenarios and concepts."],
              ["Improve", "Review scoring and feedback across key design tradeoffs."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-xl border border-line bg-bg p-5">
                <h2 className="mb-2 text-lg font-bold text-accent">{title}</h2>
                <p className="text-sm leading-relaxed text-ink-2">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
