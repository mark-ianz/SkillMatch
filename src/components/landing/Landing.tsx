"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ApplicationCard } from "@/components/page_specific/application-tracker/ApplicationCard";
import { statusConfig } from "@/components/page_specific/application-tracker/applicationStatusConfig";
import { NotificationCard } from "@/components/page_specific/notifications/NotificationCard";
import { DEMO_APPLICATIONS, DEMO_NOTIFICATIONS } from "@/components/ledger/demo-fixtures";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/site/useSmoothScroll";
import ClientOnly from "@/components/site/ClientOnly";
import { TRACKER_STAGES } from "./data";
import styles from "./landing.module.css";
import MatchStage from "./MatchStage";
import { Closing, CompanySection, FaqTeaser, FreeSection, LoopSection, StartSection } from "./sections";
import { APPLICATION_STATUS_CONFIG } from "@/const/applicationStatusConfig";

gsap.registerPlugin(ScrollTrigger);

const BONE = "#EFEBE3";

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

export default function Landing() {
  useSmoothScroll();
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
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

  return (
    <div ref={root} className={cn(styles.root, "relative text-[#EFEBE3]")}>
      <div aria-hidden className={styles.grain} />

      <MatchStage />

      <StartSection />

      {/* ───────── AFTER YOU APPLY (stacking cards) ───────── */}
      <section id="after" data-lower data-bg={BONE} className="relative overflow-x-clip pb-[16vh] pt-[14vh] text-[#0C0C0E]" style={{ backgroundColor: BONE }}>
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
                      <span className="font-mono text-sm">{String(i + 1).padStart(2, "0")} / 06</span>
                      <Icon className="size-6 opacity-80" />
                    </div>
                    <h3 className={styles.stageTitle}>{s.label}</h3>
                    <p className="max-w-sm text-lg leading-snug">{STAGE_COPY[s.id]}</p>
                  </div>
                  <div className="flex items-end justify-end">
                    {s.id === 9 && (
                      <div data-theme="light" inert className="w-full max-w-xl rotate-[-1.5deg] rounded-xl bg-[#F8F5EF] text-left text-foreground">
                        <ClientOnly fallback={<div className="h-72" />}>
                          <ApplicationCard application={DEMO_APPLICATIONS[0]} statusConfig={statusConfig["9"]} />
                        </ClientOnly>
                      </div>
                    )}
                    {s.id === 10 && (
                      <div data-theme="light" inert className="w-full max-w-md rotate-[1.5deg] rounded-xl bg-[#F8F5EF] text-left text-foreground">
                        <ClientOnly fallback={<div className="h-28" />}>
                          <NotificationCard notification={{ ...DEMO_NOTIFICATIONS[2], is_read: false }} />
                        </ClientOnly>
                      </div>
                    )}
                    {s.id !== 9 && s.id !== 10 && (
                      <span aria-hidden data-decorative className={styles.stageNumber}>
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
