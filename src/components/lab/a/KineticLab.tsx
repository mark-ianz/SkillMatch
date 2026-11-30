"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import { ApplicationCard } from "@/components/page_specific/application-tracker/ApplicationCard";
import { statusConfig } from "@/components/page_specific/application-tracker/applicationStatusConfig";
import { NotificationCard } from "@/components/page_specific/notifications/NotificationCard";
import { DEMO_APPLICATIONS, DEMO_NOTIFICATIONS } from "@/components/ledger/demo-fixtures";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "../useSmoothScroll";
import { DEMO_JOB, MARQUEE_SKILLS, MATCH_TOKENS, STEP_SCORES, TRACKER_STAGES, breakdownAfter } from "../shared";
import styles from "./kinetic.module.css";
import ClientOnly from "../ClientOnly";
import { Closing, CompanySection, FaqTeaser, FreeSection, LoopSection, StartSection } from "./sections";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";

gsap.registerPlugin(ScrollTrigger);

/* Colour blocks: the page background changes as each section takes over. */
const INK = "#0C0C0E";
const SIGNAL = "#FF4F1A";
const BONE = "#EFEBE3";

/** Where each token starts before it flies into the tray (desktop / mobile). */
const TOKEN_FROM = [
  { x: "-38vw", y: "-34vh", r: -18 },
  { x: "26vw", y: "-40vh", r: 14 },
  { x: "-46vw", y: "18vh", r: 9 },
  { x: "34vw", y: "30vh", r: -12 },
  { x: "-20vw", y: "44vh", r: 20 },
  { x: "42vw", y: "-6vh", r: -8 },
];

const FINAL_SCORE = STEP_SCORES[STEP_SCORES.length - 1];

const STAGE_COPY: Record<number, string> = {
  8: "Sent. The company sees your profile, skills and resume.",
  13: "They liked what they saw.",
  14: "Still in the running.",
  9: "A date, and a Google Meet link if it's online.",
  10: "You're picked. Accept or decline from the tracker.",
  11: "Done. Your OJT starts.",
};

const STAGE_TONES = [
  "bg-[#0C0C0E] text-[#EFEBE3]",
  "bg-[#3D3BFF] text-[#EFEBE3]",
  "bg-[#D9D3C7] text-[#0C0C0E]",
  "bg-[#FF4F1A] text-[#0C0C0E]",
  "bg-[#0C0C0E] text-[#EFEBE3]",
  "bg-[#FFD23F] text-[#0C0C0E]",
];

export default function KineticLab() {
  useSmoothScroll();
  const root = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const scoreEl = useRef<HTMLSpanElement>(null);
  // Static/final state by default (reduced motion, no JS); motion rewinds it.
  const [step, setStep] = useState(MATCH_TOKENS.length);

  const job = useMemo(() => {
    const b = breakdownAfter(step);
    return { ...DEMO_JOB, skill_match_count: b.matchedSkills.length, course_matched: b.courseMatched };
  }, [step]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* 1. Page-load choreography. Lead: headline lines. Support: sub + CTA. Decoration: chrome, marquee. */
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from("[data-line]", { yPercent: 108, duration: 1.15, stagger: { each: 0.09, ease: "power1.in" } }, 0)
          .from("[data-chrome]", { opacity: 0, duration: 0.6, ease: "power2.out" }, 0.15)
          .from("[data-sub]", { y: 18, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.45)
          .from("[data-marquee]", { opacity: 0, duration: 0.8, ease: "power2.out" }, 0.6);

        /* 2. Headline lines drift apart as the hero scrolls away. */
        const drift = [-9, 11, -6];
        gsap.utils.toArray<HTMLElement>("[data-line]").forEach((line, i) => {
          gsap.to(line, {
            xPercent: drift[i] ?? 0,
            ease: "none",
            scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: 0.6 },
          });
        });

        /* 3. Marquee speed follows scroll velocity (WAAPI playbackRate, stays on the compositor). */
        const anims = gsap.utils
          .toArray<HTMLElement>("[data-marquee-track]")
          .flatMap((el) => el.getAnimations());
        let settle: gsap.core.Tween | null = null;
        const rate = { v: 1 };
        ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = 1 + Math.min(4, Math.abs(self.getVelocity()) / 600);
            rate.v = boost;
            anims.forEach((a) => (a.playbackRate = boost));
            settle?.kill();
            settle = gsap.to(rate, {
              v: 1,
              duration: 0.8,
              ease: "power2.out",
              onUpdate: () => anims.forEach((a) => (a.playbackRate = rate.v)),
            });
          },
        });

        /* 4. Pinned match scene: tokens fly into the tray, score counts with the real rule. */
        setStep(0);
        const counter = { v: 0 };
        const writeScore = () => {
          if (scoreEl.current) scoreEl.current.textContent = String(Math.round(counter.v));
        };
        writeScore();
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: "[data-match]",
            start: "top top",
            end: "+=260%",
            pin: true,
            scrub: 0.8,
            onUpdate: (self) => {
              const n = Math.min(MATCH_TOKENS.length, Math.floor(self.progress * (MATCH_TOKENS.length + 0.6)));
              setStep((prev) => (prev === n ? prev : n));
            },
          },
        });
        tl.from("[data-match-title] > *", { yPercent: 40, opacity: 0, stagger: 0.12, duration: 0.6 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-token]").forEach((tok, i) => {
          const from = TOKEN_FROM[i % TOKEN_FROM.length];
          const at = 0.4 + i * 0.75;
          tl.from(tok, { x: from.x, y: from.y, rotate: from.r, scale: 1.35, duration: 0.7 }, at);
          tl.to(counter, { v: STEP_SCORES[i], duration: 0.5, ease: "power2.out", onUpdate: writeScore }, at + 0.45);
        });
        tl.to({}, { duration: 0.6 });

        /* 5. Sticky stacking cards: the card underneath settles back as the next lands on it. */
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.querySelector("[data-stack-inner]"), {
            scale: 0.92,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 12%", scrub: true },
          });
          gsap.to(card.querySelector("[data-stack-dim]"), {
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 12%", scrub: true },
          });
        });

        /* 7. Start: rows wipe in left-to-right (one beat), the onboarding panel drifts. */
        gsap.from("[data-need]", {
          clipPath: "inset(0 100% 0 0)",
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-need]", start: "top 80%" },
        });
        gsap.fromTo("[data-start-panel]", { y: 60 }, { y: -40, ease: "none", scrollTrigger: { trigger: "[data-start-panel]", start: "top bottom", end: "bottom top", scrub: true } });

        /* 8. Loop: three columns at three speeds. */
        if (window.matchMedia("(min-width: 768px)").matches) gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((col) => {
          const speed = Number(col.dataset.parallax ?? 0);
          gsap.fromTo(col, { y: -speed * 14 }, { y: speed * 14, ease: "none", scrollTrigger: { trigger: col, start: "top bottom", end: "bottom top", scrub: true } });
        });

        /* 9. Companies: ranked cards slide in (lead first), scores count up with them. */
        gsap.from("[data-rank]", {
          x: 90,
          opacity: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-rank]", start: "top 80%" },
        });
        gsap.utils.toArray<HTMLElement>("[data-rank-score]").forEach((el, i) => {
          const target = Number(el.dataset.rankScore ?? 0);
          const c = { v: 0 };
          gsap.to(c, {
            v: target,
            duration: 1.1,
            delay: 0.15 + i * 0.1,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = String(Math.round(c.v));
            },
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });

        /* 10. ₱0 grows into place across the section. */
        gsap.fromTo(
          "[data-zero]",
          { scale: 0.55, rotate: -8 },
          { scale: 1, rotate: 0, ease: "none", transformOrigin: "0% 100%", scrollTrigger: { trigger: "[data-free]", start: "top bottom", end: "center center", scrub: 0.6 } }
        );

        /* 11. Closing: letters rise from the centre out, then the CTAs; wordmark lifts at the end. */
        const close = gsap.timeline({ scrollTrigger: { trigger: "[data-closing]", start: "top 70%" } });
        close
          .from("[data-char]", { yPercent: 110, duration: 1, ease: "expo.out", stagger: { each: 0.03, from: "center" } })
          .from("[data-closing-cta] > *", { y: 20, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.08 }, 0.45);
        gsap.fromTo("[data-wordmark]", { yPercent: 60 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "[data-closing]", start: "bottom bottom+=500", end: "bottom bottom", scrub: true } });

        return () => setStep(MATCH_TOKENS.length);
      });

      // Colour blocks — created after the pin so positions include its spacer.
      // A colour change, kept (instant) under reduced motion.
      gsap.utils.toArray<HTMLElement>("[data-bg]").forEach((section) => {
        const color = section.dataset.bg ?? INK;
        ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive)
              gsap.to(backdrop.current, { backgroundColor: color, duration: reduce ? 0 : 0.7, ease: "power2.out", overwrite: true });
          },
        });
      });

      ScrollTrigger.refresh();
    }, root);
    // Client-only demo content and late fonts change the page height after the
    // triggers are measured; re-measure (debounced) whenever it does.
    let raf = 0;
    let lastH = 0;
    const ro = new ResizeObserver(() => {
      const h = root.current?.offsetHeight ?? 0;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    if (root.current) ro.observe(root.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  const breakdown = breakdownAfter(step);

  return (
    <div ref={root} className={cn(styles.root, "relative text-[#EFEBE3]")}>
      <div ref={backdrop} aria-hidden className="fixed inset-0 -z-10" style={{ backgroundColor: INK }} />
      <div aria-hidden className={styles.grain} />

      {/* ───────── HERO ───────── */}
      <section data-hero data-bg={INK} className="relative flex min-h-[100svh] flex-col overflow-x-clip">
        <header data-chrome className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-8 sm:pt-6">
          <span className="text-sm font-semibold tracking-[-0.01em]">SkillMatch</span>
          <nav className="hidden gap-6 text-sm text-[#EFEBE3]/70 sm:flex">
            <a className={styles.navLink} href="#match">How it matches</a>
            <a className={styles.navLink} href="#after">After you apply</a>
          </nav>
          <Link href="/signup?type=applicant" className={cn(styles.pill, "bg-[#EFEBE3] text-[#0C0C0E]")}>
            Create account
          </Link>
        </header>

        <h1 className={cn(styles.display, "mt-auto px-3 pt-16 sm:px-6")} aria-label="Your skills, matched.">
          {["YOUR", "SKILLS,", "MATCHED."].map((word, i) => (
            <span key={word} className="block overflow-hidden" aria-hidden>
              <span data-line className={cn("block will-change-transform", i === 2 && "text-[#FF4F1A]")}>
                {word}
              </span>
            </span>
          ))}
        </h1>

        <div className="flex flex-wrap items-end justify-between gap-6 px-4 pb-8 pt-6 sm:px-8">
          <p data-sub className="max-w-xs text-base leading-snug text-[#EFEBE3]/75 sm:text-lg">
            The OJT board for QCU students. Every post shows how it fits your course and skills.
          </p>
          <Link data-sub href="/signup?type=applicant" className={cn(styles.pill, styles.pillLarge, "bg-[#FF4F1A] text-[#0C0C0E]")}>
            Start with your profile <ArrowUpRight className="size-5" aria-hidden />
          </Link>
        </div>

        <div data-marquee className="border-y border-[#EFEBE3]/15 bg-[#FF4F1A] py-3 text-[#0C0C0E]">
          <Marquee />
          <Marquee reverse />
        </div>
      </section>

      {/* ───────── MATCH (pinned) ───────── */}
      <section id="match" data-match data-pin data-bg={SIGNAL} className="relative h-[100svh] overflow-hidden text-[#0C0C0E]">
        <div className="mx-auto grid h-full max-w-[1400px] grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr] gap-4 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:items-center lg:gap-10">
          <div data-match-title className={styles.displayMd}>
            <span className="block">COURSE&nbsp;40.</span>
            <span className="block">SKILLS&nbsp;60.</span>
            <span className="mt-3 block font-sans text-sm font-medium normal-case tracking-normal opacity-70 sm:text-base">
              Example: one student, one post, the app&apos;s real rule.
            </span>
          </div>

          <div className="flex min-h-0 min-w-0 flex-col items-stretch justify-center gap-4">
            <div className="flex items-end justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em]">Match</p>
              <p className={styles.score} aria-live="polite">
                {/* Constant child: React never rewrites it; GSAP writes the count. */}
                <span ref={scoreEl}>{FINAL_SCORE}</span>
                <span className="text-[0.35em] align-top">%</span>
              </p>
            </div>
            <div className="min-w-0 origin-top overflow-hidden rounded-xl bg-[#EFEBE3] p-1 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] [&_[class*=gap-1]]:flex-wrap">
              <div inert className="min-h-[9.5rem]">
                <ClientOnly>
                  <JobPostPreview job={job} isSelected={breakdown.score >= 70} className="hover:scale-100" />
                </ClientOnly>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Your skills">
              {MATCH_TOKENS.map((t, i) => {
                const landed = i < step;
                return (
                  <li
                    key={t.id}
                    data-token
                    className={cn(
                      styles.token,
                      landed && t.counts && "bg-[#0C0C0E] text-[#EFEBE3]",
                      landed && !t.counts && "bg-transparent text-[#0C0C0E]/50 line-through decoration-2",
                      !landed && "bg-[#0C0C0E] text-[#EFEBE3]"
                    )}
                  >
                    {t.label}
                    {t.kind === "course" && <span className="ml-1.5 text-[0.65em] opacity-60">+40</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <StartSection />

      {/* ───────── AFTER YOU APPLY (stacking cards) ───────── */}
      <section id="after" data-lower data-bg={BONE} className="relative overflow-x-clip pb-[16vh] pt-[14vh] text-[#0C0C0E]">
        <h2 className={cn(styles.displayMd, "px-4 sm:px-8")}>
          AFTER YOU APPLY →
        </h2>
        <div className="mx-auto mt-10 max-w-[1200px] px-3 sm:px-6">
          {TRACKER_STAGES.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.id}
                data-stack-card
                className="sticky mb-[8vh]"
                style={{ top: `calc(9vh + ${i * 12}px)` }}
              >
                <div
                  data-stack-inner
                  className={cn(
                    "relative grid min-h-[68vh] origin-top gap-6 overflow-hidden rounded-[28px] p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]",
                    STAGE_TONES[i]
                  )}
                >
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm opacity-70">{String(i + 1).padStart(2, "0")} / 06</span>
                      <Icon className="size-6 opacity-80" />
                    </div>
                    <h3 className={styles.stageTitle}>{s.label}</h3>
                    <p className="max-w-sm text-lg leading-snug opacity-80">{STAGE_COPY[s.id]}</p>
                  </div>
                  <div className="flex items-end justify-end">
                    {s.id === 9 && (
                      <div inert className="w-full max-w-xl rotate-[-1.5deg] text-left text-foreground">
                        <ClientOnly fallback={<div className="h-72" />}>
                          <ApplicationCard application={DEMO_APPLICATIONS[0]} statusConfig={statusConfig["9"]} />
                        </ClientOnly>
                      </div>
                    )}
                    {s.id === 10 && (
                      <div inert className="w-full max-w-md rotate-[1.5deg] text-left text-foreground">
                        <ClientOnly fallback={<div className="h-28" />}>
                          <NotificationCard notification={{ ...DEMO_NOTIFICATIONS[2], is_read: false }} />
                        </ClientOnly>
                      </div>
                    )}
                    {s.id !== 9 && s.id !== 10 && (
                      <span aria-hidden className={styles.stageNumber}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  <div data-stack-dim aria-hidden className="pointer-events-none absolute inset-0 bg-black opacity-0" />
                </div>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-[4vh] max-w-[1200px] px-4 text-sm opacity-70 sm:px-8">
          A company can also mark an application {APPLICATION_STATUS_CONFIG[3].label}, and you can choose{" "}
          {APPLICATION_STATUS_CONFIG[12].label.toLowerCase()}.
        </p>
      </section>

      <LoopSection />
      <CompanySection />
      <FreeSection />
      <FaqTeaser />
      <Closing />
    </div>
  );
}

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...MARQUEE_SKILLS].reverse() : MARQUEE_SKILLS;
  return (
    <div className="flex overflow-hidden" aria-hidden>
      <div data-marquee-track className={cn(styles.marqueeTrack, reverse && styles.marqueeReverse)}>
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {items.map((s) => (
              <span key={s} className={styles.marqueeItem}>
                {s}
                <span className="mx-5 inline-block text-[0.6em] align-middle">✳</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
