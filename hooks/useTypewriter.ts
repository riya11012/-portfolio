"use client";

import { useEffect, useRef, useState } from "react";
import { playSound } from "@/lib/sound";

interface TypewriterOptions {
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
}

export function useTypewriter(words: string[], opts: TypewriterOptions = {}) {
  const { typeSpeed = 65, deleteSpeed = 35, pause = 1400 } = opts;
  const [text, setText] = useState("");
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    reduceMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotionRef.current) {
      setText(words[0] ?? "");
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    function tick() {
      const current = words[wordIndex];
      if (!deleting) {
        charIndex++;
        setText(current.slice(0, charIndex));
        if (charIndex % 2 === 0) playSound("typing");
        if (charIndex === current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, pause);
          return;
        }
        timeoutId = setTimeout(tick, typeSpeed);
      } else {
        charIndex--;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timeoutId = setTimeout(tick, 300);
          return;
        }
        timeoutId = setTimeout(tick, deleteSpeed);
      }
    }

    tick();
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return text;
}
