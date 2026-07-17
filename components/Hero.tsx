"use client";

import { useTypewriter } from "@/hooks/useTypewriter";
import { playSound } from "@/lib/sound";
import Mascot from "./Mascot";

const WORDS = [

"arguing with CSS until it listens",
"convincing JavaScript to behave",
"giving bugs a short lifespan",
"deploying with fingers crossed 🤞"

];

export default function Hero() {
  const typed = useTypewriter(WORDS);

  return (
    <header className="hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="pulse"></span> OPEN TO NEW OPPORTUNITIES
        </div>
        <h1 className="hero-title">
          Hi, I&apos;m <span className="hi">Riya</span> —<br />
          I build full-stack applications.
        </h1>
        <div className="typewriter-line mono">
          &gt; <span>{typed}</span>
          <span className="type-cursor"></span>
        </div>
        <p className="hero-sub">
          Full-stack developer based in Mumbai, focused on building secure,
          high-performance web and AI-powered applications that drive
          measurable business impact.
        </p>
        <div className="hero-ctas">
          <a href="#desk-section" className="btn" onClick={() => playSound("click")}>
            See my work
          </a>
          <a href="#contact" className="btn ghost" onClick={() => playSound("click")}>
            Get in touch
          </a>
        </div>
      </div>
      <div className="mascot-wrap">
        <Mascot />
      </div>
    </header>
  );
}
