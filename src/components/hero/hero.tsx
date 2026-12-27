"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";
import MagneticButton from "@/components/ui/magnetic-button";

export default function Hero() {
  const [displayText, setDisplayText] = useState(personalInfo.roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wordIdx = 0;
    let charIdx = personalInfo.roles[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = personalInfo.roles[wordIdx];
      if (!deleting) {
        charIdx++;
        setDisplayText(word.substring(0, charIdx));
        if (charIdx === word.length) {
          deleting = true;
          timer = setTimeout(tick, 2000);
          return;
        }
        timer = setTimeout(tick, 80);
      } else {
        charIdx--;
        setDisplayText(word.substring(0, Math.max(charIdx, 0)));
        if (charIdx <= 0) {
          deleting = false;
          charIdx = 0;
          wordIdx = (wordIdx + 1) % personalInfo.roles.length;
          timer = setTimeout(tick, 400);
          return;
        }
        timer = setTimeout(tick, 40);
      }
    };
    timer = setTimeout(tick, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden text-center" style={{ padding: "0 clamp(24px, 6vw, 80px)" }}>

      <motion.div className="max-w-[1200px] mx-auto w-full" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.h1 variants={staggerItem} className="font-heading font-normal leading-[1.05] tracking-[-2px] text-text-primary mb-5" style={{ fontSize: "clamp(56px, 8vw, 120px)" }}>
          {personalInfo.name}
        </motion.h1>
        <motion.p variants={staggerItem} className="font-body font-normal text-text-secondary mb-12 min-h-[40px]" style={{ fontSize: "clamp(18px, 2vw, 24px)" }}>
          I&apos;m a{" "}
          <span className="text-accent font-semibold" style={{ borderRight: "2px solid var(--color-accent)", paddingRight: 4, animation: "blink 1s step-end infinite" }}>
            {displayText}
          </span>
        </motion.p>
        <motion.p variants={staggerItem} className="text-text-tertiary text-sm tracking-wide mb-10">
          {personalInfo.headline} · {personalInfo.location}
        </motion.p>
        <motion.div variants={staggerItem} className="flex gap-4 justify-center flex-wrap">
          <MagneticButton className="btn-primary" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>Explore My Work</MagneticButton>
          <MagneticButton className="btn-secondary" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Say Hello</MagneticButton>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-tertiary text-xs tracking-widest animate-bounce">
        <span>Scroll</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
      </div>
    </section>
  );
}
