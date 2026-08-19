import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

const focusAreas = [
  {
    title: "Frontend Development",
    description: "Building responsive interfaces with React, TypeScript, and Tailwind CSS.",
    illustration: (
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <rect x="30" y="40" width="140" height="100" rx="8" className="fill-none stroke-red-400/60" strokeWidth="2" />
        <circle cx="45" cy="55" r="3" className="fill-red-400/60" />
        <circle cx="55" cy="55" r="3" className="fill-red-400/40" />
        <circle cx="65" cy="55" r="3" className="fill-red-400/30" />
        <line x1="30" y1="65" x2="170" y2="65" className="stroke-red-400/30" strokeWidth="1.5" />
        <path d="M60 95 L45 105 L60 115" className="fill-none stroke-red-400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M140 95 L155 105 L140 115" className="fill-none stroke-red-400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="105" y1="90" x2="95" y2="120" className="stroke-red-400/70" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Design Systems",
    description: "Structuring reusable components so products stay consistent as they grow.",
    illustration: (
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <rect x="35" y="45" width="45" height="45" rx="6" className="fill-red-400/20 stroke-red-400" strokeWidth="2" />
        <rect x="95" y="45" width="45" height="45" rx="6" className="fill-none stroke-red-400/50" strokeWidth="2" />
        <rect x="35" y="105" width="45" height="45" rx="6" className="fill-none stroke-red-400/50" strokeWidth="2" />
        <rect x="95" y="105" width="45" height="45" rx="6" className="fill-red-400/20 stroke-red-400" strokeWidth="2" />
        <line x1="80" y1="67" x2="95" y2="67" className="stroke-red-400/40" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="57" y1="90" x2="57" y2="105" className="stroke-red-400/40" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    title: "UI / UX",
    description: "Sweating the small details — spacing, motion, and clarity — so things feel effortless.",
    illustration: (
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <rect x="55" y="35" width="90" height="130" rx="14" className="fill-none stroke-red-400/60" strokeWidth="2" />
        <line x1="80" y1="45" x2="120" y2="45" className="stroke-red-400/50" strokeWidth="2" strokeLinecap="round" />
        <circle cx="100" cy="150" r="4" className="fill-red-400/50" />
        <path d="M95 75 L118 98 L104 100 L112 118 L104 122 L96 104 L88 112 Z" className="fill-red-400 stroke-red-400" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function FocusCard({
  title,
  description,
  illustration,
}: (typeof focusAreas)[number]) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    // Only auto-reveal on devices that don't support hover (phones/tablets).
    // Desktop keeps the hover-driven animation instead.
    const supportsHover = window.matchMedia("(hover: hover)").matches;
    if (supportsHover) return;

    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect(); // reveal once, don't re-trigger on scroll up/down
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Card
      ref={cardRef}
      data-state={revealed ? "revealed" : "hidden"}
      className="group relative h-56 overflow-hidden border-[var(--color-border)] bg-[var(--color-surface)] p-0 transition-colors hover:border-red-500/40"
    >
      {/* Image layer — slides up and out on hover (desktop) or on scroll-into-view (mobile) */}
      <div
        className="absolute inset-0 z-10 flex items-center justify-center bg-red-500/5 p-8 transition-transform duration-500 ease-out
          [@media(hover:hover)]:group-hover:-translate-y-full
          data-[state=revealed]:-translate-y-full"
      >
        {illustration}
      </div>

      {/* Text layer — revealed underneath */}
      <div
        className="absolute inset-0 flex flex-col justify-center p-6 opacity-0 transition-opacity delay-150 duration-300
          [@media(hover:hover)]:group-hover:opacity-100
          data-[state=revealed]:opacity-100"
      >
        <h3 className="font-semibold text-[var(--color-text-primary)]">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      </div>
    </Card>
  );
}

export function AboutFocusSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
          What I focus on
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {focusAreas.map((item) => (
            <FocusCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}