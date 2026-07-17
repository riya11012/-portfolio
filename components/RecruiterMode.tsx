"use client";

import { useEffect, useState } from "react";
import { playSound } from "@/lib/sound";

type SectionId = "experience" | "desk-section" | "skills" | "contact";

const RECRUITER_TIME = 60;

export default function RecruiterMode() {
  const [isOpen, setIsOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RECRUITER_TIME);

  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(RECRUITER_TIME);
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((currentSeconds) => {
        if (currentSeconds <= 1) {
          window.clearInterval(timer);
          return 0;
        }

        return currentSeconds - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isOpen]);

  function toggleRecruiterMode() {
    playSound(isOpen ? "sticky" : "paper");
    setIsOpen((currentValue) => !currentValue);
  }

  function scrollToSection(sectionId: SectionId) {
    playSound("click");

    const section = document.getElementById(sectionId);

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setIsOpen(false);
  }

  function openResume() {
    playSound("paper");
  }

  const timerProgress = (secondsLeft / RECRUITER_TIME) * 100;

  return (
    <div className="recruiter-mode">
      {isOpen && (
        <div
          id="recruiter-panel"
          className="recruiter-panel"
          role="dialog"
          aria-label="Recruiter mode navigation"
        >
          <div className="recruiter-panel-header">
            <div>
              <span className="recruiter-eyebrow">QUICK TOUR</span>
              <h2>Recruiter Mode</h2>
            </div>

            <button
              type="button"
              className="recruiter-close"
              onClick={toggleRecruiterMode}
              aria-label="Close recruiter mode"
            >
              ×
            </button>
          </div>

          <div className="recruiter-timer">
            <div className="recruiter-timer-text">
              <span>60-second portfolio scan</span>
              <strong>{secondsLeft}s</strong>
            </div>

            <div className="recruiter-progress-track">
              <div
                className="recruiter-progress-bar"
                style={{ width: `${timerProgress}%` }}
              />
            </div>
          </div>

          <nav className="recruiter-links" aria-label="Recruiter shortcuts">
            <button
              type="button"
              onClick={() => scrollToSection("experience")}
            >
              <span className="recruiter-link-number">01</span>
              <span>
                <strong>Experience</strong>
                <small>Production work and impact</small>
              </span>
              <span className="recruiter-arrow">→</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("desk-section")}
            >
              <span className="recruiter-link-number">02</span>
              <span>
                <strong>Projects</strong>
                <small>Selected full-stack builds</small>
              </span>
              <span className="recruiter-arrow">→</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("skills")}
            >
              <span className="recruiter-link-number">03</span>
              <span>
                <strong>Skills</strong>
                <small>Technologies and tools</small>
              </span>
              <span className="recruiter-arrow">→</span>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={openResume}
            >
              <span className="recruiter-link-number">04</span>
              <span>
                <strong>Resume</strong>
                <small>Open resume in a new tab</small>
              </span>
              <span className="recruiter-arrow">↗</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
            >
              <span className="recruiter-link-number">05</span>
              <span>
                <strong>Contact</strong>
                <small>Email, phone and profiles</small>
              </span>
              <span className="recruiter-arrow">→</span>
            </button>
          </nav>

          <div className="recruiter-panel-footer">
            <span>Only the essentials. No searching required.</span>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`recruiter-floating-button ${
          isOpen ? "recruiter-floating-button-open" : ""
        }`}
        onClick={toggleRecruiterMode}
        aria-expanded={isOpen}
        aria-controls="recruiter-panel"
      >
        <span className="recruiter-lightning">⚡</span>
        <span>
          <strong>Recruiter Mode</strong>
          <small>60 sec</small>
        </span>
      </button>
    </div>
  );
}
