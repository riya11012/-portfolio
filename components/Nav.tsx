"use client";

import { playSound } from "@/lib/sound";

export default function Nav() {
  function handleClick() {
    playSound("click");
  }

  return (
    <nav>
      <div className="logo">
        <span className="logo-dot"></span> Riya Hule
      </div>
      <div className="nav-links">
        <a href="#desk-section" onClick={handleClick}>
          Work
        </a>
        <a href="#experience" onClick={handleClick}>
          Experience
        </a>
        <a href="#skills" onClick={handleClick}>
          Skills
        </a>
        <a href="#contact" className="btn" onClick={handleClick}>
          Say hi
        </a>
      </div>
    </nav>
  );
}
