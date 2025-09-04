import { DemoOne } from "@/components/ui/demo";
import TimelinePainpoints from "@/components/ui/timeline-painpoints";
import WaitlistForm from "@/components/ui/waitlist-form";

export default function Page() {
  return (
    <main className="relative">
      {/* HERO */}
      <section className="relative flex min-h-[92svh] items-center justify-center px-6 text-center">
        <DemoOne />

        <div className="mx-auto max-w-3xl">
          <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
            CloseRoom
          </h1>
          <p className="mt-4 text-lg text-white/85 md:text-xl">
            The deal room where prospects turn into paying clients in one call.
          </p>
          <p className="mt-3 text-white/70">
            Meet, sign, and get paid in one flow — no tab switching, no friction.
          </p>

          <div className="mx-auto mt-8 flex justify-center">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* PROBLEM → SOLUTION TIMELINE (no photos) */}
      <TimelinePainpoints />

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-5xl px-4 pb-24">
        <h2 className="mb-6 text-3xl font-bold md:text-4xl">How it works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">Meet</h3>
            <p className="mt-2 text-white/80">
              Host the sales call directly inside CloseRoom.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">Sign</h3>
            <p className="mt-2 text-white/80">
              Secure e-signatures in seconds with built-in contracts.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">Pay</h3>
            <p className="mt-2 text-white/80">
              Collect payments seamlessly with Stripe integration.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10 text-center text-white/60">
        © CloseRoom 2025 · All rights reserved.
      </footer>
    </main>
  );
}
