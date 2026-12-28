"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import Keycap from "@/components/site/Keycap";
import { BRAND_MARKS } from "@/components/site/brand-marks";
import ClientOnly from "@/components/site/ClientOnly";
import PillLink from "@/components/site/PillLink";
import { useReducedMotion } from "@/components/site/useMedia";
import { cn } from "@/lib/utils";
import { CANDIDATES, POST, REQUIREMENTS, type Candidate, type ReqKey } from "./data";
import styles from "./rank.module.css";

gsap.registerPlugin(ScrollTrigger);

/* ───────── Timeline layout (timeline seconds; scrubbed) ───────── */
const POST_FLIP = [0.6, 1.2] as const; // the post card moves from the hero into the scene
const ROWS_IN = 1.25; // applicant rows arrive, newest first
const ROW_GAP = 0.15;
const ROW_IN_DUR = 0.5;
const SCORE_FROM = 2.25; // then each applicant is scored in turn
const SCORE_EACH = 0.9;
const KEY_STAGGER = 0.07;
const KEY_TRIP = 0.6; // a key's trip to the requirement and back
const RESORT_DUR = 0.9; // rows FLIP into rank order
const HOLD = 0.6;
const SCROLL_PER_SECOND = 0.4;

const N = CANDIDATES.length;
const scoreStart = (k: number) => SCORE_FROM + k * SCORE_EACH;
const RESORT_FROM = scoreStart(N) + 0.1;
const TOTAL = RESORT_FROM + RESORT_DUR + HOLD;

const ease = gsap.parseEase("power2.inOut");
const outEase = gsap.parseEase("power3.out");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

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

/* ───────── Keys ───────── */

function KeyFace({ req, label }: { req: ReqKey | null; label: string }) {
  if (!req) return <span className={styles.keyText}>{label.slice(0, 3)}</span>;
  if ("brand" in req.face) {
    const mark = BRAND_MARKS[req.face.brand];
    return (
      <span className={styles.keyLabel}>
        <svg viewBox={mark.viewBox} aria-hidden focusable="false">
          {mark.parts.map((p) => (
            <path key={p.d.slice(0, 16)} d={p.d} fill={p.fill} />
          ))}
        </svg>
      </span>
    );
  }
  const Icon = req.face.icon;
  return <Icon className={styles.keyIcon} aria-hidden strokeWidth={2.4} />;
}

/** The post with its requirement sockets: what applicants are measured against. */
function PostCard({ motion }: { motion: boolean }) {
  return (
    <div className="rounded-card border-2 border-ink bg-bone p-2.5 text-ink sm:p-3">
      <div data-theme="light" inert className="hidden sm:block">
        <ClientOnly fallback={<div className="h-[9.5rem] rounded-lg bg-background" />}>
          <JobPostPreview job={{ ...POST, course_matched: false, skill_match_count: 0 }} className="hover:scale-100" />
        </ClientOnly>
      </div>
      <div className={cn(styles.postTitle, "px-1 pt-1 sm:hidden")}>
        <p className="type-eyebrow">Example post</p>
        <p className="mt-1 font-semibold">{POST.job_title}</p>
      </div>
      <p className="type-eyebrow mt-3 px-1">Requires</p>
      <ul className={cn(styles.sockets, "mt-2 rounded-xl bg-[#E3DDD1]")} aria-label="Requirements">
        {REQUIREMENTS.map((r) => (
          <li key={r.id} data-socket={motion ? r.id : undefined} className={styles.socket}>
            <Keycap tone={r.tone}>
              <KeyFace req={r} label={r.label} />
            </Keycap>
            <span className={styles.socketLabel}>{r.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ c, final }: { c: Candidate; final: boolean }) {
  return (
    <li data-row className={styles.row}>
      <span aria-hidden className={styles.avatar}>
        {c.initials}
      </span>
      <span className={styles.who}>
        <span className={styles.name}>{c.applicant.user_name}</span>
        <span className={styles.course}>{c.applicant.course}</span>
      </span>
      <ul className={styles.rowKeys} aria-label={`${c.applicant.user_name}'s profile`}>
        {c.keys.map((k) => (
          <li key={k.id} data-key={k.req ? k.req.id : ""} data-hit={k.hit ? "1" : "0"} data-state={final ? (k.hit ? "hit" : "miss") : undefined} className={styles.rowKey}>
            <Keycap tone={k.req?.tone ?? "ink"}>
              <KeyFace req={k.req} label={k.label} />
            </Keycap>
            <span className="sr-only">
              {k.label}
              {final ? (k.hit ? ", on the post" : ", not required") : ""}
            </span>
          </li>
        ))}
      </ul>
      <span className={styles.score}>
        <span data-score>{final ? c.score : "–"}</span>
        <span className="text-[0.45em]">%</span>
      </span>
    </li>
  );
}

function HeroCopy({ motion }: { motion: boolean }) {
  return (
    <div className="@container min-w-0">
      <p data-hero-sub={motion || undefined} className="type-eyebrow text-butter">
        For QCU partner companies
      </p>
      <h1 className={cn(styles.heroType, "mt-4")} aria-label="Meet your next great intern.">
        {["MEET YOUR", "NEXT GREAT", "INTERN."].map((l, i) => (
          <span key={l} className="block overflow-hidden" aria-hidden>
            <span data-hero-line={motion || undefined} className={cn("block", i === 2 && "text-signal")}>
              {l}
            </span>
          </span>
        ))}
      </h1>
      <div data-hero-sub={motion || undefined}>
        <p className="mt-5 max-w-md text-base leading-snug text-bone/85 sm:text-lg">
          Post an OJT opening. Applicants arrive ranked by course and skills.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <PillLink href="/signup?type=company" size="lg" arrow>
            Register your company
          </PillLink>
          <PillLink href="/signin?type=company" variant="outline" size="lg">
            Sign in
          </PillLink>
        </div>
      </div>
    </div>
  );
}

function SceneHead({ motion }: { motion: boolean }) {
  return (
    <h2 className={styles.sceneType}>
      {["BEST FIT,", "AT THE TOP."].map((l) => (
        <span key={l} className="block overflow-hidden">
          <span data-head-line={motion || undefined} className="block">
            {l}
          </span>
        </span>
      ))}
    </h2>
  );
}

export default function RankStage() {
  const reduced = useReducedMotion();
  return reduced ? <StaticRank /> : <MotionRank />;
}

/* ───────── Static (OS reduced motion): ranked, scored, no travel ───────── */

function StaticRank() {
  const ranked = [...CANDIDATES].sort((a, b) => a.rank - b.rank);
  return (
    <>
      <section className={cn(styles.heroStatic, "grid items-center gap-10 bg-ink px-4 py-12 text-bone sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]")}>
        <HeroCopy motion={false} />
        <PostCard motion={false} />
      </section>
      <section id="ranked" className={cn(styles.rankedStatic, "bg-cobalt px-4 py-[10vh] text-bone sm:px-8")}>
        <div className="mx-auto max-w-[1400px]">
          <SceneHead motion={false} />
          <ol className="mt-8 grid gap-3">
            {ranked.map((c) => (
              <Row key={c.applicant.application_id} c={c} final />
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

/* ───────── Motion: one pinned stage, one scrubbed timeline ───────── */

function MotionRank() {
  const stageRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const ctx = gsap.context(() => {
      const post = stage.querySelector<HTMLElement>("[data-post]");
      const heroSlot = stage.querySelector<HTMLElement>("[data-post-hero]");
      const rows = gsap.utils.toArray<HTMLElement>("[data-row]", stage);
      const sockets = new Map(gsap.utils.toArray<HTMLElement>("[data-socket]", stage).map((s) => [s.dataset.socket ?? "", s]));
      if (!post || !heroSlot || rows.length !== N) return;

      type Trip = { el: HTMLElement; dx: number; dy: number; scale: number; start: number; hit: boolean; socket: HTMLElement | null };
      let flip = { dx: 0, dy: 0, s: 1 };
      let trips: Trip[][] = [];
      let resortDy: number[] = [];
      let enterDx = 0;
      let sig = "";

      const signature = () => {
        const p = offsetIn(post, stage);
        const r = offsetIn(rows[N - 1], stage);
        return `${p.x},${p.y},${post.offsetWidth},${r.x},${r.y},${stage.offsetWidth},${stage.offsetHeight}`;
      };

      const measure = () => {
        sig = signature();
        const p = offsetIn(post, stage);
        const h = offsetIn(heroSlot, stage);
        const s = heroSlot.offsetWidth / post.offsetWidth;
        heroSlot.style.height = `${post.offsetHeight * s}px`;
        flip = { dx: h.x - p.x, dy: h.y - p.y, s };
        enterDx = stage.offsetWidth - offsetIn(rows[0], stage).x + 24;
        const tops = rows.map((r) => r.offsetTop);
        resortDy = CANDIDATES.map((c, k) => tops[c.rank] - tops[k]);
        trips = rows.map((row, k) =>
          gsap.utils.toArray<HTMLElement>("[data-key]", row).map((el, j) => {
            const socket = sockets.get(el.dataset.key ?? "") ?? null;
            const hit = el.dataset.hit === "1";
            if (!socket || !hit) return { el, dx: 0, dy: 0, scale: 1, start: Infinity, hit, socket: null };
            const a = offsetIn(el, stage);
            const b = offsetIn(socket, stage);
            const sk = socket.firstElementChild as HTMLElement;
            return {
              el,
              dx: b.x + sk.offsetWidth / 2 - (a.x + el.offsetWidth / 2),
              dy: b.y + sk.offsetHeight / 2 - (a.y + el.offsetHeight / 2),
              scale: sk.offsetWidth / el.offsetWidth,
              start: scoreStart(k) + 0.05 + j * KEY_STAGGER,
              hit,
              socket,
            };
          })
        );
      };

      const scoreEls = rows.map((r) => r.querySelector<HTMLElement>("[data-score]"));

      const render = (t: number) => {
        if (signature() !== sig) measure();
        // post: hero -> scene
        const fp = ease(clamp01((t - POST_FLIP[0]) / (POST_FLIP[1] - POST_FLIP[0])));
        gsap.set(post, { x: flip.dx * (1 - fp), y: flip.dy * (1 - fp), scale: flip.s + (1 - flip.s) * fp, transformOrigin: "0 0" });

        const docked = new Set<HTMLElement>();
        const rp = ease(clamp01((t - RESORT_FROM) / RESORT_DUR));
        rows.forEach((row, k) => {
          // entrance from the right, then the rank re-sort
          const ip = outEase(clamp01((t - (ROWS_IN + k * ROW_GAP)) / ROW_IN_DUR));
          gsap.set(row, { x: enterDx * (1 - ip), opacity: ip, y: resortDy[k] * rp });
          // keys: out to the matching requirement and back
          trips[k].forEach((tr) => {
            const p = clamp01((t - tr.start) / KEY_TRIP);
            const bow = Math.sin(Math.PI * ease(p));
            gsap.set(tr.el, { x: tr.dx * bow, y: tr.dy * bow, scale: 1 + (tr.scale - 1) * bow, zIndex: p > 0 && p < 1 ? 5 : 0 });
            if (tr.socket && p > 0.35 && p < 0.65) docked.add(tr.socket);
            const done = t >= scoreStart(k) + SCORE_EACH;
            const state = tr.hit ? (p >= 1 ? "hit" : "") : done ? "miss" : "";
            if ((tr.el.dataset.state ?? "") !== state) tr.el.dataset.state = state;
          });
          // score counts while this applicant's keys are travelling
          const sp = clamp01((t - (scoreStart(k) + 0.15)) / (SCORE_EACH - 0.25));
          const el = scoreEls[k];
          const txt = t < scoreStart(k) + 0.15 ? "–" : String(Math.round(CANDIDATES[k].score * outEase(sp)));
          if (el && el.textContent !== txt) el.textContent = txt;
        });
        sockets.forEach((s) => {
          const st = docked.has(s) ? "hit" : "";
          if ((s.dataset.state ?? "") !== st) s.dataset.state = st;
        });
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
          end: () => `+=${Math.round(window.innerHeight * TOTAL * SCROLL_PER_SECOND)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      // hero copy is fully gone (0.55) before the post starts to move (0.6)
      tl.to("[data-hero-line]", { xPercent: -115, duration: 0.45, ease: "power2.in", stagger: 0.05 }, 0)
        .to("[data-hero-line]", { autoAlpha: 0, duration: 0.1, stagger: 0.05 }, 0.35)
        .to("[data-hero-sub]", { y: -20, autoAlpha: 0, duration: 0.4, ease: "power1.in" }, 0.05)
        .fromTo("[data-wipe]", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut" }, 0.35)
        .fromTo("[data-head-line]", { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "power3.out", stagger: 0.08, immediateRender: true }, 1.2)
        .to({}, { duration: TOTAL }, 0);
      const scene = stage.querySelector<HTMLElement>("[data-scene]");
      if (scene) scene.style.visibility = "visible";

      // Load choreography: headline lines rise, then the post drops in, then copy.
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from("[data-hero-line]", { yPercent: 108, duration: 1, stagger: 0.08 }, 0)
        .from("[data-post-in]", { y: 40, autoAlpha: 0, duration: 0.9 }, 0.25);

      const onRefresh = () => {
        measure();
        render(tl.time());
      };
      ScrollTrigger.addEventListener("refresh", onRefresh);
      let raf = 0;
      const ro = new ResizeObserver(() => {
        measure();
        render(tl.time());
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      ro.observe(post);
      ro.observe(stage);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => {
        ScrollTrigger.removeEventListener("refresh", onRefresh);
        ro.disconnect();
        cancelAnimationFrame(raf);
      };
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={stageRef} id="ranked" data-stage className={cn(styles.stage, "relative isolate overflow-hidden bg-ink text-bone")}>
      {/* HERO: copy + the slot the post floats in */}
      <div className="absolute inset-0 grid grid-rows-[auto_minmax(0,1fr)] gap-6 px-4 pb-6 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:grid-rows-1 lg:items-center lg:gap-12 lg:py-10">
        <HeroCopy motion />
        <div className="min-w-0 self-start lg:self-center">
          <div data-post-hero />
        </div>
      </div>

      {/* SCENE: cobalt block, post on the left, ranked list on the right */}
      <div data-wipe aria-hidden className="absolute inset-0 bg-cobalt" style={{ clipPath: "inset(100% 0% 0% 0%)" }} />
      <div data-scene style={{ visibility: "hidden" }} className="pointer-events-none absolute inset-0 flex flex-col gap-4 px-4 pb-5 pt-5 sm:px-8 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-10">
        <div className="order-2 min-w-0 lg:order-1">
          <div data-post-in>
            <div data-post className="pointer-events-auto will-change-transform">
              <PostCard motion />
            </div>
          </div>
        </div>
        <div className="order-1 min-w-0 lg:order-2 lg:contents">
          <div className="lg:hidden">
            <SceneHead motion />
          </div>
        </div>
        <div className="order-3 min-w-0 lg:order-2">
          <div className="hidden lg:block">
            <SceneHead motion />
          </div>
          <ol className="mt-3 grid gap-2.5 sm:gap-3 lg:mt-6" aria-label="Applicants, ranked by match">
            {CANDIDATES.map((c) => (
              <Row key={c.applicant.application_id} c={c} final={false} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
