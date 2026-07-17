"use client";

import { useEffect, useRef, useState } from "react";

const BOOT_LINES = [
  "booting portfolio.exe",
  "loading projects & puns...",
  "warming up the mascot...",
  "ready.",
];

const BAR_WIDTHS = ["30%", "65%", "90%", "100%"];

export default function Preloader() {
  const [bootText, setBootText] = useState("");
  const [barWidth, setBarWidth] = useState("0%");
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const finishedRef = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setHidden(true);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;
    let intervalId: ReturnType<typeof setInterval>;

    function finish() {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setDone(true);
      setTimeout(() => setHidden(true), 900);
    }

    function typeBootLine(index: number) {
      if (index >= BOOT_LINES.length) {
        setTimeout(finish, 300);
        return;
      }
      const line = BOOT_LINES[index];
      let i = 0;
      setBootText("");
      setBarWidth(BAR_WIDTHS[index]);
      intervalId = setInterval(() => {
        i++;
        setBootText(line.slice(0, i));
        if (i >= line.length) {
          clearInterval(intervalId);
          timeoutId = setTimeout(() => typeBootLine(index + 1), 350);
        }
      }, 28);
    }

    typeBootLine(0);

    const failSafe = setTimeout(finish, 6000);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
      clearTimeout(failSafe);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      id="preloader"
      className={done ? "done" : ""}
      onTransitionEnd={() => {
        if (done) setHidden(true);
      }}
    >
      <div className="boot-line mono">
        {bootText}
        <span className="boot-cursor"></span>
      </div>
      <div className="boot-bar-track">
        <div className="boot-bar-fill" style={{ width: barWidth }}></div>
      </div>
    </div>
  );
}
