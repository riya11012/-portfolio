"use client";

import { useTypewriter } from "@/hooks/useTypewriter";

export default function Contact() {
  const email = useTypewriter(["riyahule11@gmail.com"], {
    typeSpeed: 90,
    pause: 999999,
  });

  return (
    <section id="contact">
      <div className="section-head">
        <div className="tag">// GET IN TOUCH</div>
        <h2>Let&apos;s build something together</h2>
        <p>
          Open to full-time roles, freelance work, or just talking shop over
          the internet.
        </p>
      </div>
      <div className="contact-email mono">
        <span>{email}</span>
        <span className="type-cursor"></span>
      </div>
      <div className="contact-meta">+91-7977513913 · Mumbai, Maharashtra</div>
      <div className="social-row">
        <a className="btn" href="#">
          GitHub
        </a>
        <a className="btn" href="#">
          LinkedIn
        </a>
        <a
          className="btn ghost"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{ borderColor: "var(--paper)", color: "var(--paper)" }}
        >
          Resume
        </a>
      </div>
    </section>
  );
}
