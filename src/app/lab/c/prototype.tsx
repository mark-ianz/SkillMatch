"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./zine.css";

const skills = ["Figma", "React", "Writing", "Excel", "Research", "Design", "SQL", "Teamwork"];

export default function CampusZine() {
  const reduce = useReducedMotion();
  const [score, setScore] = useState(0);
  const [pinScore, setPinScore] = useState(0);
  const pinRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setPinScore(reduce ? 82 : Math.round(40 + Math.min(1, progress * 2.1) * 42));
  });
  useEffect(() => {
    const timer = window.setTimeout(() => setScore(82), reduce ? 0 : 500);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <main className="zine">
      <nav className="z-nav"><a className="z-mark" href="#top">SM<span>âœ³</span></a><span>QCU Â· OJT, made personal</span><a href="#how">How matching works â†˜</a></nav>
      <section className="z-hero" id="top">
        <div className="z-hero-copy">
          <motion.p className="z-kicker" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease: [.22, 1, .36, 1] }}>THE NEXT CHAPTER STARTS HERE&nbsp; âœ³</motion.p>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 28, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .7, delay: .08, ease: [.22, 1, .36, 1] }}>Your skills<br/>have <em>a place.</em></motion.h1>
          <p className="z-intro">Find OJT and internships that fit what you study and what you can do. Then keep every next step in sight.</p>
          <a className="z-cta" href="/signup">Find your match <span>â†—</span></a>
          <p className="z-micro">FOR QUEZON CITY UNIVERSITY STUDENTS</p>
        </div>
        <div className="z-art-wrap">
          <span className="z-sticker z-sticker-a">GOOD<br/>THINGS<br/>GROW HERE</span>
          <div className="z-art"><Image src="/redesign/campus-collage.webp" alt="Colorful cut-paper campus illustration with books and plants" fill priority sizes="(max-width: 700px) 90vw, 52vw" /></div>
          <div className="z-job-card"><span className="z-card-cap">A GOOD FIT FOR YOU</span><b>Junior UI Designer</b><span>Northstar Studio Â· Quezon City</span><div className="z-card-tags"><i>Figma</i><i>Design</i><i>Research</i></div><div className="z-match"><strong>{score}%</strong><span>skill match</span><span className="z-match-dot">âœ³</span></div></div>
          <span className="z-sticker z-sticker-b">LETâ€™S<br/>GO! â†—</span>
        </div>
        <div className="z-bottomline"><span>01 / YOUR NEXT MOVE</span><span>SCROLL TO EXPLORE â†“</span><span>14Â° 43&apos; N Â· QC</span></div>
      </section>

      <section className="z-pin-section" id="how" ref={pinRef}>
        <div className="z-pin-stage">
          <div className="z-pin-side"><span className="z-kicker">A MATCH WITH RECEIPTS</span><h2>Not a guess.<br/><em>A good fit.</em></h2><p>Every opening gets a clear score from your course and skills, so you can see why it belongs on your list.</p><span className="z-rule-note">COURSE 40% <b>+</b> SKILLS 60%</span></div>
          <div className="z-scoreboard"><div className="z-sb-head"><span>THE MATCH NOTE Â· 001</span><span>QCU Ã— NORTHSTAR</span></div><div className="z-sb-title">Junior UI Designer</div><div className="z-sb-meta">Internship Â· Quezon City Â· 480 hours</div><div className="z-meter-row"><span>Course fit <small>Information Technology</small></span><b>40<span>%</span></b></div><div className="z-meter"><i style={{ width: "100%" }} /></div><div className="z-meter-row"><span>Skills found <small>4 of 5 skills</small></span><b>42<span>%</span></b></div><div className="z-meter"><i style={{ width: "70%" }} /></div><div className="z-score-total"><span>YOUR MATCH</span><strong>{pinScore}<small>%</small></strong><span className="z-score-stamp">LOOKS<br/>PROMISING âœ³</span></div><div className="z-skill-list"><span>FIGMA</span><span>PROTOTYPING</span><span>RESEARCH</span><span>TEAMWORK</span></div></div>
          <span className="z-pin-sticker">A LITTLE<br/>CLARITY<br/>GOES FAR</span>
        </div>
      </section>

      <section className="z-skills">
        <div className="z-skill-head"><span className="z-kicker">YOUR TOOLKIT, OUT IN THE WORLD</span><h2>Little skills.<br/><em>Big possibilities.</em></h2><p>Browse openings that value what you already know—and help you learn what comes next.</p></div>
        <div className="z-skill-collage">{skills.map((skill, i) => <motion.span key={skill} className={`z-token z-token-${i}`} whileHover={reduce ? undefined : { y: -9, rotate: i % 2 ? 5 : -5, scale: 1.06 }} whileTap={{ scale: .96 }} transition={{ type: "spring", stiffness: 280, damping: 20 }}>{skill}<small>âœ³</small></motion.span>)}<div className="z-note-card"><span>OPENINGS THAT<br/>GET YOU</span><b>â†“</b></div></div>
        <div className="z-endline"><span>MAKE YOUR NEXT MOVE</span><a href="/signup">Create your student profile â†—</a><span>SKILLMATCH Â· QCU</span></div>
      </section>
    </main>
  );
}
