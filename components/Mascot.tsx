"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playSound } from "@/lib/sound";

const RELEASE_AT = 50; // px scrolled before the bug leaves the hero and starts roaming
const HOP_DISTANCE = 240; // px of scroll between each "hop" to a new spot
const TIP_VISIBLE_MS = 4800;
const CAUGHT_RESET_MS = 900;

const TIPS = [
  "Comment your code like the next person to read it is a very tired you.",
  "console.log is a debugger too — no shame in it.",
  "Small commits now save big headaches later.",
  "Name things for what they mean, not what they are.",
  "Read the error message. All of it. Twice.",
  "A test you never run is just a wish.",
  "Ctrl+Z is faster than rewriting from memory.",
  "Refactor when it hurts to read, not before.",
  "The bug is almost always in the last place you looked... because you stop looking after that.",
  "Ship it small, ship it often.",
];

interface Point {
  x: number; // vw %
  y: number; // vh %
}

function pickWaypoint(seedValue: number): Point {
  const a = Math.sin(seedValue * 0.0173) * 0.5 + 0.5;
  const b = Math.sin(seedValue * 0.0091 + 1.7) * 0.5 + 0.5;
  return {
    x: 8 + a * 80,
    y: 14 + b * 68,
  };
}

export default function Mascot() {
  const [released, setReleased] = useState(false);
  const [pos, setPos] = useState<Point>({ x: 80, y: 40 });
  const [hiding, setHiding] = useState(false);
  const [caught, setCaught] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [tipVisible, setTipVisible] = useState(false);
  const [tipText, setTipText] = useState("");

  const releasedRef = useRef(false);
  const lastHopScrollY = useRef(0);
  const lastTipIndex = useRef(-1);
  const caughtTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tickingRef = useRef(false);
  const reduceMotionRef = useRef(false);

  const hop = useCallback((scrollY: number) => {
    const waypoint = pickWaypoint(scrollY);

    // Look for sticky notes currently on screen to maybe hide behind one.
    const notes = Array.from(
      document.querySelectorAll<HTMLElement>(".sticky-note")
    ).filter((note) => {
      const rect = note.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    });

    if (notes.length > 0 && Math.sin(scrollY * 0.021) > 0.15) {
      const index = Math.floor(
        (Math.sin(scrollY * 0.037) * 0.5 + 0.5) * notes.length
      ) % notes.length;
      const rect = notes[index].getBoundingClientRect();
      const targetX = ((rect.left + rect.width * 0.78) / window.innerWidth) * 100;
      const targetY = ((rect.top + rect.height * 0.55) / window.innerHeight) * 100;

      setFacingLeft(targetX < pos.x);
      setPos({ x: targetX, y: targetY });
      setHiding(true);
      return;
    }

    setFacingLeft(waypoint.x < pos.x);
    setPos(waypoint);
    setHiding(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos.x]);



  function handleMouseEnter() {
    if (reduceMotionRef.current) return;
    if (caughtTimeout.current) clearTimeout(caughtTimeout.current);
    setCaught(true);
    setHiding(false);
  }

  function handleMouseLeave() {
    caughtTimeout.current = setTimeout(() => setCaught(false), CAUGHT_RESET_MS);
  }

  function showTip() {
    let index = Math.floor(Math.random() * TIPS.length);
    if (index === lastTipIndex.current) {
      index = (index + 1) % TIPS.length;
    }
    lastTipIndex.current = index;

    setTipText(TIPS[index]);
    setTipVisible(true);
    playSound("click");

    if (tipTimeout.current) clearTimeout(tipTimeout.current);
    tipTimeout.current = setTimeout(() => setTipVisible(false), TIP_VISIBLE_MS);
  }

  function handleClick() {
    showTip();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      showTip();
    }
  }

  useEffect(() => {
    return () => {
      if (caughtTimeout.current) clearTimeout(caughtTimeout.current);
      if (tipTimeout.current) clearTimeout(tipTimeout.current);
    };
  }, []);

  const classNames = [
    "bug-mascot",
    released ? "bug-fixed" : "bug-inline",
    hiding ? "bug-hiding" : "",
    caught ? "bug-caught" : "",
    facingLeft ? "bug-face-left" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      id="mascot"
      className={classNames}
      style={released ? { left: `${pos.x}vw`, top: `${pos.y}vh` } : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Portfolio bug mascot. Click for a coding tip."
    >
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="100" rx="26" ry="6" fill="rgba(22,36,29,0.12)" />

        <g className="bug-leg bug-leg-1">
          <path d="M34 66 C18 62 10 68 6 78" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <g className="bug-leg bug-leg-2">
          <path d="M30 78 C14 78 6 86 4 96" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <g className="bug-leg bug-leg-3">
          <path d="M34 90 C20 94 12 102 10 112" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <g className="bug-leg bug-leg-4">
          <path d="M86 66 C102 62 110 68 114 78" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <g className="bug-leg bug-leg-5">
          <path d="M90 78 C106 78 114 86 116 96" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <g className="bug-leg bug-leg-6">
          <path d="M86 90 C100 94 108 102 110 112" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>

        <ellipse cx="60" cy="72" rx="36" ry="32" fill="#FF6B4A" stroke="#16241D" strokeWidth="5" />
        <line x1="60" y1="42" x2="60" y2="102" stroke="#16241D" strokeWidth="4" />
        <circle cx="44" cy="60" r="6" fill="#16241D" />
        <circle cx="72" cy="66" r="5" fill="#16241D" />
        <circle cx="48" cy="86" r="5" fill="#16241D" />
        <circle cx="76" cy="90" r="6" fill="#16241D" />

        <g className="bug-antenna bug-antenna-left">
          <path d="M50 32 C44 20 36 14 28 12" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="28" cy="12" r="5" fill="#FFC93C" stroke="#16241D" strokeWidth="3" />
        </g>
        <g className="bug-antenna bug-antenna-right">
          <path d="M70 32 C76 20 84 14 92 12" stroke="#16241D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="92" cy="12" r="5" fill="#FFC93C" stroke="#16241D" strokeWidth="3" />
        </g>

        <circle cx="60" cy="34" r="20" fill="#16241D" />
        <circle className="bug-eye" cx="52" cy="32" r="7" fill="#fff" />
        <circle cx="52" cy="32" r="3" fill="#16241D" />
        <circle className="bug-eye" cx="68" cy="32" r="7" fill="#fff" />
        <circle cx="68" cy="32" r="3" fill="#16241D" />
        <path d="M52 42 Q60 47 68 42" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>

      {tipVisible && (
        <div className="bug-tip-bubble" role="status">
          <span className="bug-tip-label">// tip</span>
          <p>{tipText}</p>
        </div>
      )}
    </div>
  );
}
