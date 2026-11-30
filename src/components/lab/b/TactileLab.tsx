"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import { ApplicationCard } from "@/components/page_specific/application-tracker/ApplicationCard";
import { statusConfig } from "@/components/page_specific/application-tracker/applicationStatusConfig";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";
import { NotificationCard } from "@/components/page_specific/notifications/NotificationCard";
import { DEMO_APPLICATIONS, DEMO_NOTIFICATIONS } from "@/components/ledger/demo-fixtures";
import { cn } from "@/lib/utils";
import { RankedApplicantsMockup, InterviewMockup, JobPostMockup } from "@/components/ledger/mockup/CompanyMockups";
import { UpdatesMockup } from "@/components/ledger/mockup/StudentMockups";
import { useSmoothScroll } from "../useSmoothScroll";
import { DEMO_JOB, MATCH_TOKENS, STEP_SCORES, breakdownAfter } from "../shared";
import Keycap, { type KeyTone } from "./Keycap";
import styles from "./tactile.module.css";

gsap.registerPlugin(ScrollTrigger);

const FINAL_SCORE = STEP_SCORES[STEP_SCORES.length - 1];
const TRACKER_STAGES = [8, 13, 14, 9, 10, 11, 12, 3].map((id) => ({
  id,
  ...APPLICATION_STATUS_CONFIG[id],
}));

/** Hero keys: real skill names, scattered on the table. `depth` drives parallax. */
const HERO_KEYS: { label: string; tone: KeyTone; size: "sm" | "md" | "lg" | "wide"; left: string; top: string; rot: number; depth: number; desktopOnly?: boolean }[] = [
  { label: "React", tone: "tomato", size: "lg", left: "6%", top: "16%", rot: -12, depth: 1.4 },
  { label: "SQL", tone: "butter", size: "md", left: "78%", top: "12%", rot: 10, depth: 1 },
  { label: "BSIT", tone: "paper", size: "wide", left: "74%", top: "70%", rot: -6, depth: 1.8 },
  { label: "TypeScript", tone: "mint", size: "wide", left: "3%", top: "78%", rot: 7, depth: 1.2 },
  { label: "Figma", tone: "ink", size: "sm", left: "88%", top: "40%", rot: 16, depth: 0.7, desktopOnly: true },
  { label: "Teamwork", tone: "butter", size: "wide", left: "60%", top: "86%", rot: -3, depth: 0.9, desktopOnly: true },
  { label: "Git", tone: "tomato", size: "sm", left: "30%", top: "6%", rot: 20, depth: 0.6 },
];

const TOKEN_TONE: Record<string, KeyTone> = {
  course: "paper",
  react: "tomato",
  typescript: "mint",
  sql: "butter",
  figma: "ink",
  teamwork: "butter",
};

/** Where each token starts before it drops into its socket. */
const TOKEN_FROM = [
  { x: "-30vw", y: "-60vh", r: -40 },
  { x: "35vw", y: "-55vh", r: 30 },
  { x: "-45vw", y: "-20vh", r: 25 },
  { x: "40vw", y: "-30vh", r: -30 },
  { x: "-20vw", y: "-70vh", r: 45 },
  { x: "25vw", y: "-75vh", r: -20 },
];

const STAGE_TONE: KeyTone[] = ["paper", "butter", "ink", "mint", "tomato", "cobalt", "paper", "tomato"];
const PANEL_BG = ["#F4F1EA", "#FFD23F", "#232B44", "#3DDC97", "#FF4D2E", "#2B3CFF", "#FFD23F", "#F4F1EA"];
const PANEL_FG = ["#141B2D", "#141B2D", "#F4F1EA", "#141B2D", "#141B2D", "#F4F1EA", "#141B2D", "#141B2D"];
const STAGE_COPY: Record<number, string> = {
  8: "Your profile and resume reach the company.",
  13: "You made their shortlist.",
  14: "Paused, not closed.",
  9: "A date, and a Meet link when it's online.",
  10: "Picked. Accept or decline in the tracker.",
  11: "Your OJT is set.",
  12: "You can decline the offer in your tracker.",
  3: "The company can close an application with a rejection.",
};

export default function TactileLab() {
  useSmoothScroll();
  const root = useRef<HTMLDivElement>(null);
  const scoreEl = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(MATCH_TOKENS.length);

  const job = useMemo(() => {
    const b = breakdownAfter(step);
    return { ...DEMO_JOB, skill_match_count: b.matchedSkills.length, course_matched: b.courseMatched };
  }, [step]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* Load: headline rises (lead), keys drop onto the table with a little bounce
           — they're thrown objects, so overshoot is earned — support fades last. */
        const intro = gsap.timeline();
        intro
          .from("[data-word]", { yPercent: 115, duration: 1, ease: "expo.out", stagger: 0.07 }, 0)
          .from(
            "[data-hero-key]",
            {
              y: () => -window.innerHeight * 1.1,
              rotate: (i) => (i % 2 ? 50 : -50),
              duration: 1.1,
              ease: "back.out(1.25)",
              stagger: { each: 0.06, from: "random" },
            },
            0.15
          )
          .from("[data-hero-sub]", { y: 14, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.08 }, 0.55);

        /* Pointer parallax on fine pointers only (decorative), springy follow via quickTo. */
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        let onMove: ((e: PointerEvent) => void) | null = null;
        if (fine) {
          const keys = gsap.utils.toArray<HTMLElement>("[data-hero-key]");
          const movers = keys.map((k) => ({
            depth: Number(k.dataset.depth ?? 1),
            x: gsap.quickTo(k.querySelector("[data-float]"), "x", { duration: 0.9, ease: "power3.out" }),
            y: gsap.quickTo(k.querySelector("[data-float]"), "y", { duration: 0.9, ease: "power3.out" }),
          }));
          onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            movers.forEach((m) => {
              m.x(nx * 36 * m.depth);
              m.y(ny * 28 * m.depth);
            });
          };
          window.addEventListener("pointermove", onMove);
        }

        /* Hero keys scatter upward as you leave the hero (scrub). */
        gsap.utils.toArray<HTMLElement>("[data-hero-key]").forEach((k) => {
          gsap.to(k, {
            y: () => -window.innerHeight * 0.35 * Number(k.dataset.depth ?? 1),
            ease: "none",
            scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: 0.5 },
          });
        });

        /* Pinned assembly: keys drop into sockets, score counts with the real rule. */
        setStep(0);
        const counter = { v: 0 };
        const writeScore = () => {
          if (scoreEl.current) scoreEl.current.textContent = String(Math.round(counter.v));
        };
        writeScore();
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: "+=240%",
            pin: true,
            scrub: 0.7,
            onUpdate: (self) => {
              const n = Math.min(MATCH_TOKENS.length, Math.floor(self.progress * (MATCH_TOKENS.length + 0.6)));
              setStep((prev) => (prev === n ? prev : n));
            },
          },
        });
        tl.from("[data-board]", { yPercent: 12, rotateX: 18, opacity: 0, duration: 0.6, ease: "power3.out" }, 0);
        gsap.utils.toArray<HTMLElement>("[data-token]").forEach((tok, i) => {
          const f = TOKEN_FROM[i % TOKEN_FROM.length];
          const at = 0.4 + i * 0.72;
          tl.from(tok, { x: f.x, y: f.y, rotate: f.r, scale: 1.25, duration: 0.6, ease: "power2.in" }, at);
          // the "click": a short squash as it seats
          tl.fromTo(tok.querySelector("[data-seat]"), { scaleY: 0.86, scaleX: 1.08 }, { scaleY: 1, scaleX: 1, duration: 0.18, ease: "power2.out" }, at + 0.6);
          tl.to(counter, { v: STEP_SCORES[i], duration: 0.4, ease: "power2.out", onUpdate: writeScore }, at + 0.55);
        });
        tl.to({}, { duration: 0.5 });

        /* Horizontal tracker: the track slides left while pinned. */
        const track = document.querySelector<HTMLElement>("[data-track]");
        if (track) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
              trigger: "[data-hscroll]",
              start: "top top",
              end: () => "+=" + (track.scrollWidth - window.innerWidth),
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
          gsap.utils.toArray<HTMLElement>("[data-panel-key]").forEach((k) => {
            gsap.fromTo(
              k,
              { rotate: -14, y: 30 },
              { rotate: 8, y: -30, ease: "none", scrollTrigger: { trigger: "[data-hscroll]", start: "top top", end: () => "+=" + (track.scrollWidth - window.innerWidth), scrub: true } }
            );
          });
        }

        gsap.fromTo("[data-closing-copy]", { y: 24, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-closing]", start: "top 72%", once: true },
        });

        return () => {
          if (onMove) window.removeEventListener("pointermove", onMove);
          setStep(MATCH_TOKENS.length);
        };
      });
      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, []);

  const breakdown = breakdownAfter(step);

  return (
    <div ref={root} className={styles.root}>
      <div aria-hidden className={styles.grain} />

      {/* ───────── HERO ───────── */}
      <section data-hero className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#2B3CFF] text-[#F4F1EA]">
        <header className="relative z-10 flex items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
          <span className={cn(styles.brand, "text-lg")}>skillmatch</span>
          <Link href="/signin?type=applicant" className={styles.textLink}>
            sign in
          </Link>
        </header>

        <div aria-hidden className={styles.table}>
          {HERO_KEYS.map((k) => (
            <div
              key={k.label}
              data-hero-key
              data-depth={String(k.depth)}
              className={cn("absolute", k.desktopOnly && "hidden md:block")}
              style={{ left: k.left, top: k.top, rotate: `${k.rot}deg` }}
            >
              <div data-float>
                <div className={styles.bob} style={{ animationDelay: `${k.depth * -1.3}s` }}>
                  <Keycap tone={k.tone} size={k.size}>
                    {k.label}
                  </Keycap>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 m-auto max-w-[min(92vw,1100px)] px-4 py-24 text-center">
          <h1 className={styles.headline} aria-label="Your skills are the pieces.">
            {["your", "skills", "are", "the", "pieces."].map((w) => (
              <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
                <span data-word className="inline-block">
                  {w}&nbsp;
                </span>
              </span>
            ))}
          </h1>
          <p data-hero-sub className="mx-auto mt-6 max-w-md text-lg leading-snug text-[#F4F1EA]/80">
            SkillMatch matches your skills to OJT posts from companies approved by a SkillMatch admin.
          </p>
          <div data-hero-sub className="mt-8 flex justify-center">
            <Link href="/signup?type=applicant" className={styles.keyButton}>
              <span aria-hidden className={styles.keyButtonSide} />
              <span className={styles.keyButtonTop}>Make your profile</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── ASSEMBLY (pinned) ───────── */}
      <section data-pin className="relative h-[100svh] overflow-hidden bg-[#F4F1EA] text-[#141B2D]">
        <div className="mx-auto flex h-full max-w-[1200px] flex-col justify-center gap-6 px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={styles.h2}>
              slot them <em className={styles.em}>in.</em>
            </h2>
            <div className={styles.lcd} aria-live="polite">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] opacity-70">match</span>
              <span className={styles.lcdNum}>
                <span ref={scoreEl}>{FINAL_SCORE}</span>%
              </span>
            </div>
          </div>

          <div data-board className={styles.board}>
            <div inert className="mb-5 max-w-xl">
              <JobPostPreview job={job} isSelected={breakdown.score >= 70} className="hover:scale-100" />
            </div>
            <ol className={styles.tray} aria-label="Your skills, slotted in">
              {MATCH_TOKENS.map((t, i) => {
                const seated = i < step;
                return (
                  <li key={t.id} className={styles.socket} data-state={seated ? (t.counts ? "hit" : "miss") : "empty"}>
                    <div data-token className="relative">
                      <div data-seat>
                        <Keycap tone={TOKEN_TONE[t.id] ?? "paper"} size="sm">
                          {t.label}
                        </Keycap>
                      </div>
                    </div>
                    <span className={styles.socketLabel}>
                      {t.kind === "course" ? "course +40" : t.counts ? "required" : "not listed"}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-xs text-[#141B2D]/60">Example student and post, scored with SkillMatch&apos;s real rule.</p>
          </div>
        </div>
      </section>

      {/* ───────── TRACKER (horizontal) ───────── */}
      <section data-hscroll data-lower className="relative overflow-hidden bg-[#141B2D] text-[#F4F1EA]">
        <div className="px-4 pb-6 pt-16 sm:px-8 motion-safe:absolute motion-safe:left-0 motion-safe:top-0 motion-safe:z-10 motion-safe:pt-8">
          <h2 className={styles.h2}>then it moves.</h2>
        </div>
        <div data-track className={styles.track}>
          {TRACKER_STAGES.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.id}
                className={styles.panel}
                style={{ backgroundColor: PANEL_BG[i], color: PANEL_FG[i] }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-sm opacity-70">{String(i + 1).padStart(2, "0")}</span>
                  <div data-panel-key>
                    <Keycap tone={STAGE_TONE[(i + 3) % STAGE_TONE.length]} size="md">
                      <Icon className="size-8" />
                    </Keycap>
                  </div>
                </div>
                <div>
                  <h3 className={styles.panelTitle}>{s.label.toLowerCase()}</h3>
                  <p className="mt-3 max-w-xs text-lg leading-snug opacity-80">{STAGE_COPY[s.id]}</p>
                </div>
                {s.id === 9 && (
                  <div inert className="max-w-lg -rotate-2 text-left text-foreground">
                    <ApplicationCard application={DEMO_APPLICATIONS[0]} statusConfig={statusConfig["9"]} />
                  </div>
                )}
                {s.id === 10 && (
                  <div inert className="max-w-md rotate-2 text-left text-foreground">
                    <NotificationCard notification={{ ...DEMO_NOTIFICATIONS[2], is_read: false }} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#FFD23F] px-4 py-20 text-[#141B2D] sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div><p className="mb-4 font-mono text-xs uppercase tracking-[0.18em]">Your first four pieces</p><h2 className={styles.h2}>start with<br/>what you have.</h2></div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["QCU email", "Course", "Skills", "Resume"].map((item, i) => <div key={item} className={styles.startPiece}><span className="font-mono text-xs opacity-60">0{i + 1}</span><strong>{item}</strong><span className="text-xs opacity-65">{["On QCU student records", "Your academic details", "Technical + soft skills", "PDF, JPG or PNG · up to 5 MB"][i]}</span></div>)}
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-sm opacity-70">Onboarding also collects your personal details, address and password.</p>
      </section>

      <section className="bg-[#F4F1EA] px-4 py-20 text-[#141B2D] sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 font-mono text-xs uppercase tracking-[0.18em]">A view from the other side</p><h2 className={styles.h2}>good fits,<br/>seen clearly.</h2></div><Link href="/company" className={styles.textLink}>Explore the company side ↗</Link></div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] opacity-60">Example applicants · ranked by match</p>
          <div className="overflow-hidden rounded-3xl border border-[#141B2D]/10 bg-white p-3 sm:p-6"><RankedApplicantsMockup visualTone="tactile" /></div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2"><div><h3 className="mb-3 text-2xl font-bold">Post an opening</h3><p className="mb-4 max-w-md text-sm opacity-70">Approved companies can create OJT posts with course, skill and work arrangement details.</p><div className="overflow-hidden rounded-3xl border border-[#141B2D]/10 bg-white p-3"><JobPostMockup /></div></div><div><h3 className="mb-3 text-2xl font-bold">Set up an interview</h3><p className="mb-4 max-w-md text-sm opacity-70">Schedule a date and type. Online interviews can include a Google Meet link.</p><div className="overflow-hidden rounded-3xl border border-[#141B2D]/10 bg-white p-3"><InterviewMockup /></div></div></div>
        </div>
      </section>

      <section className="bg-[#3DDC97] px-4 py-20 text-[#141B2D] sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl"><div className="mb-10 max-w-xl"><p className="mb-3 font-mono text-xs uppercase tracking-[0.18em]">Keep the signal</p><h2 className={styles.h2}>saved, seen,<br/>in the loop.</h2><p className="mt-5 max-w-md text-lg">Bookmark jobs and companies, follow application updates, and see company posts with reactions in your feed.</p></div><div className="overflow-hidden rounded-3xl border border-[#141B2D]/10 bg-[#F4F1EA] p-3 sm:p-6"><UpdatesMockup /></div><p className="mt-3 text-xs opacity-65">Example notifications and company post.</p></div>
      </section>

      <section className="bg-[#141B2D] px-4 py-20 text-[#F4F1EA] sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr]"><div><p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#3DDC97]">Quick answers</p><h2 className={styles.h2}>before you<br/>jump in.</h2><Link href="/faqs" className="mt-7 inline-block underline underline-offset-4">All FAQs ↗</Link></div><div className="divide-y divide-white/20">{[["Who can sign up?", "QCU students whose email is on QCU’s student records."], ["Does it cost anything?", "No. SkillMatch is free for students and companies."], ["How does the match score work?", "Course match adds 40 points; required skills make up the remaining 60."], ["Can I save a post?", "Yes. Bookmark a job or company and find it under Saved."]].map(([q, a], i) => <article key={q} className="grid gap-2 py-5 sm:grid-cols-[2rem_1fr]"><span className="font-mono text-xs text-[#3DDC97]">0{i + 1}</span><div><h3 className="text-xl font-semibold">{q}</h3><p className="mt-2 max-w-lg text-sm leading-relaxed text-white/65">{a}</p></div></article>)}</div></div>
      </section>

      <section data-closing className="relative overflow-hidden bg-[#2B3CFF] px-4 py-24 text-center text-[#F4F1EA] sm:px-8 md:py-36">
        <div aria-hidden className={styles.closingKeys}><div data-closing-copy><Keycap tone="butter" size="lg">QCU</Keycap></div><div data-closing-copy><Keycap tone="tomato" size="md">OJT</Keycap></div><div data-closing-copy><Keycap tone="mint" size="wide">your next step</Keycap></div></div>
        <p data-closing-copy className="relative mb-5 font-mono text-xs uppercase tracking-[0.18em]">No fees. Just your next move.</p><h2 data-closing-copy className={`${styles.closingTitle} relative mx-auto max-w-5xl`}>Free for QCU students.</h2><p data-closing-copy className="relative mx-auto mt-6 max-w-md text-lg text-white/75">Build your profile, see your match and follow every application.</p><Link data-closing-copy href="/signup?type=applicant" className={`${styles.keyButton} relative mt-9 inline-block`}><span aria-hidden className={styles.keyButtonSide} /><span className={styles.keyButtonTop}>Create your account</span></Link>
      </section>

      <footer className="bg-[#F4F1EA] px-4 py-12 text-[#141B2D] sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4"><div><span className={`${styles.brand} text-2xl`}>skillmatch</span><p className="mt-4 max-w-xs text-sm leading-relaxed opacity-65">The OJT board for Quezon City University students and the companies that host them.</p><p className="mt-6 text-xs opacity-50">© {new Date().getFullYear()} SkillMatch · A student project for QCU.</p></div><nav aria-label="Product"><p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] opacity-55">Product</p><ul className="space-y-3 text-sm">{[["For students", "/"], ["For companies", "/company"], ["About", "/about"], ["FAQs", "/faqs"], ["Contact", "/contact"]].map(([label, href]) => <li key={href}><Link className={styles.footerLink} href={href}>{label}</Link></li>)}</ul></nav><nav aria-label="Legal"><p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] opacity-55">Legal</p><ul className="space-y-3 text-sm"><li><Link className={styles.footerLink} href="/privacy-policy">Privacy Policy</Link></li><li><Link className={styles.footerLink} href="/terms-of-service">Terms of Service</Link></li></ul></nav><div><p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] opacity-55">Contact</p><a className={`${styles.footerLink} break-all text-sm`} href="mailto:skillmatch.qcu@gmail.com">skillmatch.qcu@gmail.com</a><p className="mt-4 text-sm leading-relaxed opacity-65">Quezon City University<br/>673 Quirino Highway, San Bartolome,<br/>Novaliches, Quezon City</p><a className={`${styles.footerLink} mt-3 inline-block text-sm`} href="https://qcu.edu.ph/contact-us/" target="_blank" rel="noopener noreferrer">QCU contact directory ↗</a></div></div>
      </footer>
    </div>
  );
}
