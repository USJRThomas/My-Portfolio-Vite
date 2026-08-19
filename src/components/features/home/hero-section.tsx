import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import profilePhoto from "@/assets/profile-photo.jpg";

function useTypewriter(text: string, speed = 80, startDelay = 300) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return displayed;
}

const PLANETS = [
  { name: "Mercury", color: "#9ca3af", size: 7,  inset: -6,  duration: 6,  delay: 0 },
  { name: "Venus",   color: "#facc15", size: 10,  inset: -10, duration: 8,  delay: 0.5 },
  { name: "Earth",   color: "#3b82f6", size: 12,  inset: -14, duration: 10, delay: 1 },
  { name: "Mars",    color: "#ef4444", size: 9,  inset: -18, duration: 13, delay: 1.5 },
  { name: "Jupiter", color: "#f97316", size: 16, inset: -24, duration: 17, delay: 2 },
  { name: "Saturn",  color: "#eab308", size: 14, inset: -30, duration: 21, delay: 2.5 },
  { name: "Uranus",  color: "#22d3ee", size: 12, inset: -36, duration: 25, delay: 3 },
  { name: "Neptune", color: "#6366f1", size: 12, inset: -42, duration: 29, delay: 3.5 },
  { name: "Pluto",   color: "#a78bfa", size: 6,  inset: -48, duration: 33, delay: 4 },
];



export function HeroSection() {
  const fullName = "Thomas L. Patalinghug";
  const typedName = useTypewriter(fullName, 70, 400);
  const isDone = typedName.length === fullName.length;

  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      {/* Decorative background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-red-600/20 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-red-500/10 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] bg-[size:32px_32px] opacity-[0.15]"
      />

     <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-16 lg:grid lg:grid-cols-2">
        {/* Copy */}
        <div>
          <Badge className="animate-in fade-in slide-in-from-bottom-4 border-red-500/30 bg-red-500/10 text-red-400 duration-700">
            Introduction
          </Badge>

          <h1 className="mt-6 min-h-[1.1em] animate-in fade-in slide-in-from-bottom-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-text-primary)] duration-700 [animation-delay:100ms] sm:text-5xl lg:text-6xl">
            {typedName}
            <span
              className={`ml-1 inline-block h-[0.9em] w-[3px] translate-y-[2px] bg-red-500 ${
                isDone ? "animate-pulse" : "animate-[blink_1s_steps(1)_infinite]"
              }`}
            />
          </h1>

          <p className="mt-6 max-w-lg animate-in fade-in slide-in-from-bottom-4 text-base leading-relaxed text-[var(--color-text-secondary)] duration-700 [animation-delay:200ms]">
            IT student from Cordova, Cebu, Philippines — specializing in
            building simple, beautiful, and intuitive interfaces that users
            actually enjoy.
          </p>

          <p className="mt-4 max-w-lg animate-in fade-in slide-in-from-bottom-4 text-base leading-relaxed text-[var(--color-text-secondary)] duration-700 [animation-delay:300ms]">
            Passionate about frontend development, design systems, and
            crafting experiences that bridge the gap between form and
            function.
          </p>

          <div className="mt-8 flex animate-in fade-in slide-in-from-bottom-4 gap-3 duration-700 [animation-delay:400ms]">
            
           
            
          </div>
        </div>

       {/* RIGHT — Image */}
<div className="relative mx-auto flex w-full items-center justify-center py-16 lg:max-w-none">
  <div className="relative">
    <div
      aria-hidden
      className="absolute -inset-6 -z-10 rounded-full opacity-30 blur-3xl"
      style={{
        background:
          "radial-gradient(circle, var(--color-glow), transparent 70%)",
      }}
    />

    {/* Orbit rings with 9 planets */}
    {PLANETS.map((planet) => (
      <div
        key={planet.name}
        aria-hidden
        className="pointer-events-none absolute -z-10 rounded-full"
        style={{
          inset: planet.inset,
          animation: `orbit-spin ${planet.duration}s linear infinite`,
          animationDelay: `${planet.delay}s`,
        }}
      >
        <div className="relative h-full w-full rounded-full border border-dashed border-white/10">
          <div
            className="absolute -top-1 left-1/2 -translate-x-1/2 rounded-full"
            style={{
              width: planet.size,
              height: planet.size,
              backgroundColor: planet.color,
              boxShadow: `0 0 8px 1px ${planet.color}99`,
            }}
          />
        </div>
      </div>
    ))}

    {/* Photo — fixed regular size */}
    <div className="h-58 w-58 overflow-hidden rounded-full border border-[var(--color-border)] sm:h-76 sm:w-76">
      <img
        src={profilePhoto}
        alt="Portrait of Thomas L. Patalinghug"
        className="h-full w-full object-cover"
      />
    </div>
  </div>
</div>
      </div>
    </section>
  );
}