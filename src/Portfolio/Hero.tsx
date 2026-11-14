"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { ease } from "@/components/motion";
import { Sunflower } from "@/components/sunflower";
import { DappledLight } from "@/components/dappled-light";
import { Lightning } from "@/components/lightning";
import { profile, projects } from "@/data/portfolio";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

const facts = [
  { label: "Now", value: profile.current.replace(" @ ", " at ") },
  { label: "Before", value: "Freelancing — CRMs, landing pages and an LMS for real clients" },
  { label: "Shipped", value: `${projects.length} projects, one of them a patent` },
  { label: "Open to", value: "Full-time roles and freelance work" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden px-5 pb-28 pt-8 sm:px-10 md:pb-32 md:pt-10"
    >
      <DappledLight />
      <Lightning />

      <motion.header
        className="relative z-10 flex items-baseline justify-between gap-4 text-sm"
        {...rise(0.2)}
      >
        <span className="font-medium">{profile.name}</span>
        <Clock />
      </motion.header>

      <div className="relative z-10 mt-auto grid items-end gap-6 pt-16 lg:grid-cols-12 lg:gap-10">
        <div className="order-2 lg:order-1 lg:col-span-8">
          <motion.h1
            className="max-w-[22ch] text-[clamp(2rem,4.4vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.03em]"
            {...rise(0.35)}
          >
            Hey, I&apos;m{" "}
            <span className="relative inline-block">
              Animish.
              <Scribble />
            </span>
            <br />
            I build websites and web&nbsp;apps
            <span className="text-muted">
              {" "}— the part you click, the part that answers, and the database behind&nbsp;it.
            </span>
          </motion.h1>
        </div>

        <div className="relative order-1 flex justify-end lg:order-2 lg:col-span-4">
          <MarginNote />
          <Sunflower delay={0.8} className="h-[clamp(9rem,24vw,22rem)]" />
        </div>
      </div>

      <motion.div
        className="relative z-10 mt-12 grid gap-10 border-t border-foreground/15 pt-6 lg:grid-cols-12"
        {...rise(1)}
      >
        <dl className="grid gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-[5.5rem_1fr] lg:col-span-8">
          {facts.map((f) => (
            <div key={f.label} className="contents">
              <dt className="text-muted">{f.label}</dt>
              <dd className="-mt-2 mb-1 sm:m-0">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:justify-end">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform active:scale-[0.97]"
          >
            Look at the work
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-sm text-muted underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent"
          >
            or just email me — {profile.email}
          </a>
        </div>
      </motion.div>
    </section>
  );
}

/** A quick pen underline, drawn in two uneven passes like a real one. */
function Scribble() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-[0.12em] left-[-2%] h-[0.28em] w-[104%] overflow-visible text-accent"
    >
      {[
        { d: "M4 15 C 70 7, 170 5, 296 10", delay: 1.1 },
        { d: "M28 19 C 110 13, 210 12, 272 15", delay: 1.45 },
      ].map((p) => (
        <motion.path
          key={p.d}
          d={p.d}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </svg>
  );
}

/** Handwritten aside pointing at the sunflower, which drops suns you can click. */
function MarginNote() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute right-[clamp(8rem,21vw,19rem)] top-[18%] hidden -rotate-6 font-hand text-2xl leading-6 text-muted md:block"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 3 }}
    >
      yes, that&apos;s the sunflower
      <br />
      from Plants vs. Zombies
      <svg viewBox="0 0 90 50" className="absolute -right-20 top-3 w-20 overflow-visible">
        <motion.path
          d="M2 10 C 30 0, 60 8, 78 34 M66 30 L79 36 L80 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 3.3, ease: "easeOut" }}
        />
      </svg>
    </motion.div>
  );
}

function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="text-muted">
      Pune, India · <span className="tabular-nums text-foreground">{time ?? "--:--"}</span> IST
    </span>
  );
}
