"use client";

import { forwardRef, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import SkillBlock from "@/components/site/SkillBlock";
import ClientOnly from "@/components/site/ClientOnly";
import { useMedia, useReducedMotion } from "@/components/site/useMedia";
import { cn } from "@/lib/utils";
import { LANDING_JOB, breakdownAfter, profileBlocks, stepScores, type ProfileBlock } from "./data";
import styles from "./landing.module.css";

gsap.registerPlugin(ScrollTrigger);

/* ───────── Timeline layout (timeline seconds; scrubbed, so these are scroll distances) ───────── */
const LIFT_END = 1.0; // every block starts moving with the first scroll, a third of the way...
const LIFT_SHARE = 0.32; // ...of its path by the time the hero has gone
const FLY_FROM = 0.6; // then they finish their trips one by one into the card (first starts mid-lift)
const GAP = 0.5; // between block departures
const FLIGHT = 0.8; // one block's travel
const COUNT = 0.3; // the score counts over the last part of each flight
const HOLD = 0.7; // rest on the finished card
const SCROLL_PER_SECOND = 0.42; // viewport heights of scroll per timeline second

const start = (i: number) => FLY_FROM + i * GAP;
const land = (i: number) => start(i) + FLIGHT;
const total = (n: number) => land(n - 1) + HOLD;
const flightEase = gsap.parseEase("power2.inOut");
const liftEase = gsap.parseEase("none");
const countEase = gsap.parseEase("power2.out");

/** Where each block floats in the hero: centre as a fraction of the block field, tilt, size, parallax depth. */
type Anchor = { x: number; y: number; rot: number; scale: number; depth: number };
const ANCHORS_WIDE: Record<string, Anchor> = {
  bsit: { x: 0.24, y: 0.1, rot: -8, scale: 1.2, depth: 1.2 },
  react: { x: 0.76, y: 0.12, rot: 10, scale: 1.1, depth: 0.8 },
  teamwork: { x: 0.3, y: 0.31, rot: 6, scale: 1, depth: 0.6 },
  typescript: { x: 0.8, y: 0.33, rot: -12, scale: 1.05, depth: 1.1 },
  mysql: { x: 0.18, y: 0.52, rot: 12, scale: 1.1, depth: 0.9 },
  communication: { x: 0.66, y: 0.53, rot: -5, scale: 1, depth: 0.7 },
  git: { x: 0.4, y: 0.72, rot: -10, scale: 1, depth: 1.3 },
  python: { x: 0.84, y: 0.73, rot: 8, scale: 1.1, depth: 0.8 },
  excel: { x: 0.26, y: 0.91, rot: -4, scale: 1, depth: 1 },
  figma: { x: 0.74, y: 0.91, rot: 14, scale: 1.05, depth: 0.6 },
};
const ANCHORS_COMPACT: Record<string, Anchor> = {
  bsit: { x: 0.17, y: 0.3, rot: -8, scale: 1.12, depth: 0 },
  react: { x: 0.5, y: 0.24, rot: 8, scale: 1.08, depth: 0 },
  typescript: { x: 0.83, y: 0.32, rot: -10, scale: 1.08, depth: 0 },
  mysql: { x: 0.15, y: 0.74, rot: 10, scale: 1.05, depth: 0 },
  communication: { x: 0.5, y: 0.76, rot: -4, scale: 1, depth: 0 },
  git: { x: 0.85, y: 0.72, rot: 6, scale: 1.05, depth: 0 },
};

/** Layout offset of `el` inside `stage` (ignores transforms, so it's the resting position). */
function offsetIn(el: HTMLElement, stage: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== stage) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export default function MatchStage() {
  const compact = useMedia("(max-width: 1023px)");
  const reduced = useReducedMotion();
  const blocks = useMemo(() => profileBlocks(compact), [compact]);
  if (reduced) return <StaticMatch blocks={blocks} />;
  // Remount on breakpoint change: a different block set needs a fresh timeline.
  return <MotionMatch key={compact ? "compact" : "wide"} blocks={blocks} compact={compact} />;
}

/* ───────── Motion version: one pinned stage, one scrubbed timeline ───────── */

function MotionMatch({ blocks, compact }: { blocks: ProfileBlock[]; compact: boolean }) {
  const stageRef = useRef<HTMLElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const [landed, setLanded] = useState(0);
  const n = blocks.length;
  const scores = useMemo(() => stepScores(blocks), [blocks]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const anchors = compact ? ANCHORS_COMPACT : ANCHORS_WIDE;

    const ctx = gsap.context(() => {
      const field = stage.querySelector<HTMLElement>("[data-field]");
      const layer = stage.querySelector<HTMLElement>("[data-blocks]");
      const blockEls = gsap.utils.toArray<HTMLElement>("[data-block]", stage);
      const slotEls = gsap.utils.toArray<HTMLElement>("[data-socket]", stage);
      const parEls = gsap.utils.toArray<HTMLElement>("[data-par]", stage);
      if (!field || !layer || blockEls.length !== n || slotEls.length !== n) return;

      /* Per-block flight: from its hero anchor (dx, dy, tilt, size) to rest in its slot. */
      const flights = blocks.map(() => ({ dx: 0, dy: 0, rot: 0, scale: 1, arcX: 0, arcY: 0 }));
      const setters = blockEls.map((el) => ({
        x: gsap.quickSetter(el, "x", "px"),
        y: gsap.quickSetter(el, "y", "px"),
        r: gsap.quickSetter(el, "rotate", "deg"),
        s: gsap.quickSetter(el, "scale"),
      }));

      // Layout signature: first/last slot and the field. If the card re-centres or
      // the tray reflows (client-only content, fonts) without a resize, re-measure.
      const signature = () => {
        const a = offsetIn(slotEls[0], stage);
        const z = offsetIn(slotEls[n - 1], stage);
        return `${a.x},${a.y},${z.x},${z.y},${field.offsetWidth},${field.offsetHeight},${stage.offsetWidth}`;
      };
      let measuredSig = "";
      const measure = () => {
        measuredSig = signature();
        const f = offsetIn(field, stage);
        const fw = field.offsetWidth;
        const fh = field.offsetHeight;
        const pad = compact ? 6 : 30; // room for bob + pointer parallax
        blocks.forEach((b, i) => {
          const slot = slotEls[i];
          const el = blockEls[i];
          const s = offsetIn(slot, stage);
          const w = slot.offsetWidth;
          const h = slot.offsetHeight;
          el.style.left = `${s.x}px`;
          el.style.top = `${s.y}px`;
          el.style.width = `${w}px`;
          el.style.height = `${h}px`;
          const a = anchors[b.id];
          const rad = (Math.abs(a.rot) * Math.PI) / 180;
          // half-extent of the tilted, scaled block, so it stays inside the field
          const hw = ((w * Math.cos(rad) + h * Math.sin(rad)) * a.scale) / 2 + pad;
          const hh = ((w * Math.sin(rad) + h * Math.cos(rad)) * a.scale) / 2 + pad;
          const place = (origin: number, size: number, frac: number, half: number) =>
            size <= half * 2 ? origin + size / 2 : Math.min(origin + size - half, Math.max(origin + half, origin + frac * size));
          const cx = place(f.x, fw, a.x, hw);
          const cy = place(f.y, fh, a.y, hh);
          // Curved path: a bow perpendicular to the trip, on the side away from
          // the headline and score (right on wide screens, where they sit in the
          // left column; up on phones, where they sit below the card). Capped so
          // the block stays inside the stage.
          const dx = cx - (s.x + w / 2);
          const dy = cy - (s.y + h / 2);
          const dist = Math.hypot(dx, dy) || 1;
          let nx = dy / dist;
          let ny = -dx / dist;
          if (compact ? ny > 0 : nx < 0) {
            nx = -nx;
            ny = -ny;
          }
          const room = compact
            ? (Math.min(cy - hh + pad, s.y) - 8) / Math.max(-ny, 0.05)
            : (stage.offsetWidth - 8 - Math.max(cx + hw - pad, s.x + w)) / Math.max(nx, 0.05);
          const bowLen = Math.max(0, Math.min(compact ? 36 : 80, dist * 0.18, room));
          const arcX = nx * bowLen;
          const arcY = ny * bowLen;
          flights[i] = { dx, dy, rot: a.rot, scale: a.scale, arcX, arcY };
        });
        layer.style.visibility = "visible";
      };
      const panel = stage.querySelector<HTMLElement>("[data-panel]");

      let lastLanded = -1;
      const render = (t: number) => {
        if (signature() !== measuredSig) measure();
        let count = 0;
        let score = 0;
        blocks.forEach((b, i) => {
          // one continuous progress: lift (all together, from the first scroll) then the block's own trip
          const p =
            LIFT_SHARE * liftEase(clamp01(t / LIFT_END)) + (1 - LIFT_SHARE) * flightEase(clamp01((t - start(i)) / FLIGHT));
          const bow = Math.sin(Math.PI * p);
          const fl = flights[i];
          const st = setters[i];
          st.x(fl.dx * (1 - p) + fl.arcX * bow);
          st.y(fl.dy * (1 - p) + fl.arcY * bow);
          st.r(fl.rot * (1 - p));
          st.s(fl.scale + (1 - fl.scale) * p);
          const isIn = t >= land(i);
          const state = isIn ? (b.counts ? "hit" : "miss") : "";
          if (blockEls[i].dataset.state !== state) blockEls[i].dataset.state = state;
          if (isIn) count = i + 1;
          // score: settled value of every landed block, counting toward the next as it arrives
          const prev = i === 0 ? 0 : scores[i - 1];
          if (isIn) score = scores[i];
          else if (t > land(i) - COUNT && (i === 0 || t >= land(i - 1))) {
            score = prev + (scores[i] - prev) * countEase((t - (land(i) - COUNT)) / COUNT);
          }
        });
        if (scoreRef.current) scoreRef.current.textContent = String(Math.round(score));
        if (count !== lastLanded) {
          lastLanded = count;
          setLanded(count);
        }
        stage.dataset.phase = t < 0.02 ? "hero" : "travel";
      };

      measure();
      render(0);

      const headerH = () => document.querySelector<HTMLElement>("[data-site-header]")?.offsetHeight ?? 0;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => render(tl.time()),
        scrollTrigger: {
          trigger: stage,
          start: () => `top top+=${headerH()}`,
          end: () => `+=${Math.round(window.innerHeight * total(n) * SCROLL_PER_SECOND)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /* Hero exits sideways (lines slide off left, staggered), so nothing is left under the flight paths. */
      tl.to("[data-hero-line]", { xPercent: -115, duration: 0.9, ease: "power2.in", stagger: 0.08 }, 0)
        .to("[data-hero-line]", { autoAlpha: 0, duration: 0.2, stagger: 0.08 }, 0.75)
        .to("[data-hero-sub]", { y: -24, autoAlpha: 0, duration: 0.5, ease: "power1.in" }, 0.05)
        /* Signal block wipes up from the bottom: the next section arriving. */
        .fromTo("[data-panel-bg]", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power2.inOut" }, 0.45)
        .fromTo("[data-head-line]", { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power3.out", stagger: 0.08, immediateRender: true }, 1.05)
        .fromTo("[data-head-rest]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.08, immediateRender: true }, 1.2)
        .fromTo("[data-card]", { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", immediateRender: true }, 1.1)
        .to({}, { duration: total(n) }, 0);
      // Section-2 copy now has its from-states; reveal the layer.
      if (panel) panel.style.visibility = "visible";

      /* Page-load choreography. Lead: headline lines. Then the blocks drop in (thrown, so a little overshoot). Then copy. */
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from("[data-hero-rise]", { yPercent: 108, duration: 1.1, stagger: { each: 0.09, ease: "power1.in" } }, 0)
        .from("[data-intro]", { autoAlpha: 0, y: -60, scale: 0.6, duration: 0.9, ease: "back.out(1.5)", stagger: { each: 0.06, from: "random" } }, 0.2)
        .from("[data-hero-sub-in]", { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.07 }, 0.45);

      /* Pointer-spring parallax, fine pointers only, hero phase only. */
      let onMove: ((e: PointerEvent) => void) | null = null;
      if (!compact && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const movers = parEls.map((el, i) => ({
          depth: anchors[blocks[i].id].depth,
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
        }));
        onMove = (e: PointerEvent) => {
          const live = stage.dataset.phase === "hero";
          const nx = live ? e.clientX / window.innerWidth - 0.5 : 0;
          const ny = live ? e.clientY / window.innerHeight - 0.5 : 0;
          movers.forEach((m) => {
            m.x(nx * 36 * m.depth);
            m.y(ny * 28 * m.depth);
          });
        };
        window.addEventListener("pointermove", onMove);
        const settle = () => movers.forEach((m) => (m.x(0), m.y(0)));
        tl.eventCallback("onUpdate", () => {
          render(tl.time());
          if (tl.time() >= 0.02) settle();
        });
      }

      const onRefresh = () => {
        measure();
        render(tl.time());
      };
      ScrollTrigger.addEventListener("refresh", onRefresh);

      // Late fonts and the client-only card change layout after the first measure.
      let raf = 0;
      const ro = new ResizeObserver(() => {
        // re-seat the blocks now (cheap), then let ScrollTrigger re-measure the pin
        measure();
        render(tl.time());
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      stage.querySelectorAll<HTMLElement>("[data-field], [data-tray], [data-head], [data-card]").forEach((el) => ro.observe(el));
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        ScrollTrigger.removeEventListener("refresh", onRefresh);
        if (onMove) window.removeEventListener("pointermove", onMove);
        ro.disconnect();
        cancelAnimationFrame(raf);
      };
    }, stage);
    return () => ctx.revert();
  }, [blocks, compact, n, scores]);

  const breakdown = breakdownAfter(blocks, landed);

  return (
    <section
      ref={stageRef}
      id="match"
      data-stage
      data-phase="hero"
      className={cn(styles.stage, "relative isolate overflow-hidden bg-ink text-bone")}
    >
      {/* HERO */}
      <div className="absolute inset-0 grid grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)] lg:grid-rows-1">
        <div data-field className="relative row-start-1 mx-4 mt-4 min-h-0 sm:mx-8 lg:col-start-2 lg:my-8 lg:ml-6" />
        <div className="row-start-2 flex min-w-0 flex-col justify-end px-3 pb-6 sm:px-6 sm:pb-8 lg:col-start-1 lg:row-start-1">
          <HeroCopy motion />
        </div>
      </div>

      {/* SECTION 2: the signal block that wipes in */}
      <div data-panel-bg aria-hidden className="absolute inset-0 bg-signal" style={{ clipPath: "inset(100% 0% 0% 0%)" }} />
      <div data-panel style={{ visibility: "hidden" }} className="absolute inset-0 flex flex-col gap-4 px-4 pb-5 pt-4 text-ink sm:px-8 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-8">
        <div data-card className="order-1 my-auto min-w-0 lg:order-2 lg:my-0">
          <ProfileCard blocks={blocks} landed={landed} job={{ ...LANDING_JOB, skill_match_count: breakdown.matchedSkills.length, course_matched: breakdown.courseMatched }} isSelected={breakdown.score >= 70} />
        </div>
        <div className="order-2 min-w-0 lg:order-1">
          <MatchHead ref={scoreRef} initialScore={0} motion />
        </div>
      </div>

      {/* The blocks: one set, flown by the timeline from hero anchors into the card's slots. */}
      <div data-blocks aria-hidden className="pointer-events-none absolute inset-0 z-10" style={{ visibility: "hidden" }}>
        {blocks.map((b) => (
          <div key={b.id} data-block className="pointer-events-auto absolute left-0 top-0 will-change-transform">
            <div data-intro>
              <div data-par>
                <div data-bob className={styles.bob} style={{ animationDelay: `${(b.id.length % 5) * -1.1}s` }}>
                  <SkillBlock block={b} interactive />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Static version (OS reduced motion): blocks already in their slots, final score ───────── */

function StaticMatch({ blocks }: { blocks: ProfileBlock[] }) {
  const done = breakdownAfter(blocks, blocks.length);
  return (
    <>
      <section className={cn(styles.heroStatic, "flex flex-col justify-end bg-ink px-3 pb-8 pt-16 text-bone sm:px-6")}>
        <HeroCopy />
      </section>
      <section id="match" className="bg-signal px-4 py-[12vh] text-ink sm:px-8">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <MatchHead initialScore={done.score} />
          <ProfileCard
            blocks={blocks}
            landed={blocks.length}
            job={{ ...LANDING_JOB, skill_match_count: done.matchedSkills.length, course_matched: done.courseMatched }}
            isSelected={done.score >= 70}
            inSlots
          />
        </div>
      </section>
    </>
  );
}

/* ───────── Shared pieces ───────── */

function HeroCopy({ motion = false }: { motion?: boolean }) {
  return (
    <>
      <h1 className={styles.heroType} aria-label="Your skills, matched.">
        {["YOUR", "SKILLS,", "MATCHED."].map((word, i) => (
          <span key={word} className="block overflow-hidden" aria-hidden>
            <span data-hero-line={motion || undefined} className="block">
              <span data-hero-rise={motion || undefined} className={cn("block", i === 2 && "text-signal")}>
                {word}
              </span>
            </span>
          </span>
        ))}
      </h1>
      <div data-hero-sub={motion || undefined} className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-1 pt-5 sm:px-2">
        <p data-hero-sub-in={motion || undefined} className="max-w-xs text-base leading-snug text-bone/80 sm:text-lg">
          The OJT board for QCU students. Every post shows how it fits your course and skills.
        </p>
        <Link data-hero-sub-in={motion || undefined} href="/signup?type=applicant" className={cn(styles.pill, styles.pillLarge, "bg-signal text-ink")}>
          Start with your profile <ArrowUpRight className="size-5" aria-hidden />
        </Link>
      </div>
    </>
  );
}

const MatchHead = forwardRef<HTMLSpanElement, { initialScore: number; motion?: boolean }>(function MatchHead(
  { initialScore, motion = false },
  scoreRef
) {
  return (
    <div data-head className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 lg:block">
      <div className="min-w-0">
        <h2 className={styles.matchType}>
          {["COURSE 40.", "SKILLS 60."].map((l) => (
            <span key={l} className="block overflow-hidden">
              <span data-head-line={motion || undefined} className="block">
                {l}
              </span>
            </span>
          ))}
        </h2>
        <p data-head-rest={motion || undefined} className="mt-3 hidden max-w-sm text-base sm:block">
          One example student, one example post, scored with SkillMatch&apos;s rule.
        </p>
      </div>
      <div data-head-rest={motion || undefined} data-score-box className="shrink-0 lg:mt-10">
        <p className="type-eyebrow font-semibold">Match</p>
        <p className={styles.score}>
          <span ref={scoreRef}>{initialScore}</span>
          <span className="align-top text-[0.35em]">%</span>
        </p>
      </div>
    </div>
  );
});

function ProfileCard({
  blocks,
  landed,
  job,
  isSelected,
  inSlots = false,
}: {
  blocks: ProfileBlock[];
  landed: number;
  job: typeof LANDING_JOB;
  isSelected: boolean;
  inSlots?: boolean;
}) {
  return (
    <div className="rounded-card border-2 border-ink bg-bone p-2.5 sm:p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1 pb-2">
        <p className="type-eyebrow font-semibold">Your profile</p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="inline-flex items-center gap-1">
            <span aria-hidden className="grid size-4 place-items-center rounded-full border-2 border-ink bg-signal">
              <Check className="size-2.5" strokeWidth={4} />
            </span>
            On this post
          </span>
          {blocks.some((b) => !b.counts) && (
            <span className="inline-flex items-center gap-1">
              <span aria-hidden className="grid size-4 place-items-center rounded-full border-2 border-ink bg-bone">
                <Minus className="size-2.5" strokeWidth={4} />
              </span>
              Not required
            </span>
          )}
        </p>
      </div>
      <ol data-tray className={cn(styles.tray, "rounded-xl bg-[#E3DDD1]")} aria-label="Profile on this application">
        {blocks.map((b, i) => (
          <li
            key={b.id}
            data-socket
            data-state={i < landed ? (b.counts ? "hit" : "miss") : "empty"}
            className={cn(styles.slot, b.wide && styles.slotWide)}
          >
            <span className="sr-only">
              {b.label}
              {i < landed ? (b.counts ? ", counts" : ", not on this post") : ""}
            </span>
            {inSlots && <SkillBlock block={b} />}
          </li>
        ))}
      </ol>
      <div data-theme="light" inert className="mt-2.5 [&_[class*=gap-1]]:flex-wrap [&>div]:min-h-[12.75rem] sm:[&>div]:min-h-0">
        <ClientOnly fallback={<div className="h-[9.5rem] rounded-lg bg-background" />}>
          <JobPostPreview job={job} isSelected={isSelected} className="hover:scale-100" />
        </ClientOnly>
      </div>
    </div>
  );
}
