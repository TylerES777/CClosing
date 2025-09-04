"use client";
import { useEffect, useRef } from "react";
import { CheckCircle, Cube, GitFork, Link2 } from "lucide-react";

type Item = {
  year: string;
  title: string;
  body: string;
  icon: React.ReactNode;
  accent: "pain" | "solution";
};

const items: Item[] = [
  {
    year: "2017",
    title: "The Old Way",
    body:
      "Teams juggle Zoom for calls, DocuSign for contracts, Stripe for payments, and spreadsheets for tracking.",
    icon: <GitFork className="h-5 w-5" />,
    accent: "pain"
  },
  {
    year: "2019",
    title: "Friction Everywhere",
    body:
      "Every context switch adds friction. Momentum drops, clients stall, and deals drag.",
    icon: <Link2 className="h-5 w-5" />,
    accent: "pain"
  },
  {
    year: "2023",
    title: "Complexity Costs",
    body:
      "Closing should be simple, but it often feels like solving a cube blindfolded.",
    icon: <Cube className="h-5 w-5" />,
    accent: "pain"
  },
  {
    year: "2025",
    title: "CloseRoom",
    body:
      "Meet, sign, and get paid in one flow. One room, zero friction.",
    icon: <CheckCircle className="h-5 w-5" />,
    accent: "solution"
  }
];

export default function TimelinePainpoints() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = Array.from(ref.current?.querySelectorAll(".reveal") ?? []);
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add("revealed");
        });
      },
      { threshold: 0.15 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative mx-auto w-full max-w-5xl px-4 py-24">
      <p className="mb-6 text-sm uppercase tracking-wider text-white/60">
        The journey to a better close
      </p>
      <h2 className="mb-12 text-3xl font-bold md:text-4xl">Why CloseRoom</h2>

      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-1/2 h-full w-px -translate-x-1/2 bg-white/10" />

        <ul className="space-y-20">
          {items.map((it, i) => {
            const left = i % 2 === 0;
            const accent =
              it.accent === "pain"
                ? "from-amber-500/30 to-transparent"
                : "from-brand/40 to-transparent";

            return (
              <li
                key={i}
                className="reveal relative grid grid-cols-1 items-center gap-6 md:grid-cols-2"
              >
                {/* node */}
                <div className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white/70 ring-4 ring-white/10" />

                {/* card */}
                <div className={left ? "md:pr-12" : "md:order-2 md:pl-12"}>
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${accent}`}
                    />
                    <div className="relative flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
                        {it.icon}
                      </div>
                      <span className="text-xs uppercase tracking-wide text-white/70">
                        {it.year}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold">{it.title}</h3>
                    <p className="mt-2 text-white/80">{it.body}</p>
                  </div>
                </div>

                {/* spacer column for alternating layout */}
                <div className={left ? "md:order-2" : ""} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
