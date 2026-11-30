"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { JobPostPreview } from "@/components/page_specific/explore/job-postings/JobPostPreview";
import MatchMeter from "@/components/ledger/MatchMeter";
import { STUDENT_DEMO_JOB, STUDENT_DEMO_PROFILE } from "@/components/ledger/demo-data";
import { scoreMatch } from "@/lib/applicant-matching.utils";
import "./zine.css";
import "./zine-overrides.css";

const skills = ["Figma", "React", "Writing", "Excel", "Research", "Design", "SQL", "Teamwork"];
const matchBreakdown = scoreMatch(
  { ...STUDENT_DEMO_PROFILE, skills: STUDENT_DEMO_PROFILE.skills.join(", ") },
  STUDENT_DEMO_JOB
);
const matchedJob = {
  ...STUDENT_DEMO_JOB,
  skill_match_count: matchBreakdown.matchedSkills.length,
  course_matched: matchBreakdown.courseMatched,
};

export default function CampusZine() {
  const reduce = useReducedMotion();
  return (
    <main className="zine">
      <nav className="z-nav"><a className="z-mark" href="#top">SM<span>✳</span></a><span>QCU · OJT, made personal</span><a href="#how">How matching works ↘</a></nav>
      <section className="z-hero" id="top">
        <div className="z-hero-copy">
          <motion.p className="z-kicker" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease: [.22, 1, .36, 1] }}>THE NEXT CHAPTER STARTS HERE&nbsp; ✳</motion.p>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 28, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .7, delay: .08, ease: [.22, 1, .36, 1] }}>Your skills<br/>have <em>a place.</em></motion.h1>
          <p className="z-intro">Find OJT and internships that fit what you study and what you can do. Then keep every next step in sight.</p>
          <a className="z-cta" href="/signup">Find your match <span>↗</span></a>
          <p className="z-micro">FOR QUEZON CITY UNIVERSITY STUDENTS</p>
        </div>
        <div className="z-art-wrap">
          <span className="z-sticker z-sticker-a">GOOD<br/>THINGS<br/>GROW HERE</span>
          <div className="z-art"><Image src="/redesign/campus-collage.webp" alt="Colorful cut-paper campus illustration with books and plants" fill priority sizes="(max-width: 700px) 90vw, 52vw" /></div>
          <div className="z-job-card"><span className="z-card-cap">A GOOD FIT FOR YOU</span><JobPostPreview job={matchedJob} className="z-job-preview" /><MatchMeter breakdown={matchBreakdown} compact className="z-score-meter" /></div>
          <span className="z-sticker z-sticker-b">LET’S<br/>GO! ↗</span>
        </div>
        <div className="z-bottomline"><span>01 / YOUR NEXT MOVE</span><span>SCROLL TO EXPLORE ↓</span><span>14° 43&apos; N · QC</span></div>
      </section>

      <section className="z-pin-section" id="how">
        <div className="z-pin-stage">
          <div className="z-pin-side"><span className="z-kicker">A MATCH WITH RECEIPTS</span><h2>Not a guess.<br/><em>A good fit.</em></h2><p>Every opening gets a clear score from your course and skills, so you can see why it belongs on your list.</p><span className="z-rule-note">COURSE 40% <b>+</b> SKILLS 60%</span></div>
          <div className="z-scoreboard"><div className="z-sb-head"><span>THE MATCH NOTE · 001</span><span>QCU × EXAMPLE</span></div><JobPostPreview job={matchedJob} className="z-note-preview" /><MatchMeter breakdown={matchBreakdown} className="z-note-meter" /></div>
          <span className="z-pin-sticker">A LITTLE<br/>CLARITY<br/>GOES FAR</span>
        </div>
      </section>

      <section className="z-skills">
        <div className="z-skill-head"><span className="z-kicker">YOUR TOOLKIT, OUT IN THE WORLD</span><h2>Little skills.<br/><em>Big possibilities.</em></h2><p>Browse openings that value what you already know—and help you learn what comes next.</p></div>
        <div className="z-skill-collage">{skills.map((skill, i) => <motion.span key={skill} className={`z-token z-token-${i}`} whileHover={reduce ? undefined : { y: -9, rotate: i % 2 ? 5 : -5, scale: 1.06 }} whileTap={{ scale: .96 }} transition={{ type: "spring", stiffness: 280, damping: 20 }}>{skill}<small>✳</small></motion.span>)}<div className="z-note-card"><span>OPENINGS THAT<br/>GET YOU</span><b>↓</b></div></div>
        <div className="z-endline"><span>MAKE YOUR NEXT MOVE</span><a href="/signup">Create your student profile ↗</a><span>SKILLMATCH · QCU</span></div>
      </section>
    </main>
  );
}
