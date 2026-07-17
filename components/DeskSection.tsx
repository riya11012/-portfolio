"use client";

import { useCallback, useRef, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { playSound } from "@/lib/sound";
import StickyNote, { NoteData } from "./StickyNote";

const INITIAL_NOTES: NoteData[] = [
  {
    id: "note-1",
    className: "note-1",
    top: 40,
    left: "5%",
    title: "Budget Balancer",
    meta: "May 2026 · Live Demo",
    description:
      "A full-stack finance platform with transaction management, budgeting, affordability analysis, wishlist tracking, and emergency fund planning — built on the Next.js App Router with Server Actions and a repository-pattern Postgres backend, plus Gemini AI for financial insights.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Gemini AI"],
    linkText: "View project →",
  },
  {
    id: "note-2",
    className: "note-2",
    top: 230,
    left: "28%",
    title: "Personalized Diet Planner Web App ",
    meta: "May 2025 · Live Demo",
    description:
      "Delivered a fully functional, deployed nutrition-planning tool covering the complete workflow from body metrics to macro targets to meal planning — with zero backend infrastructure required",
    tags: ["React", "Javascript","HTML","CSS", "Node.js"],
    linkText: "View project →",
  },
  {
    id: "note-3",
    className: "note-3",
    top: 60,
    left: "55%",
    title: "Digital Wallet App",
    meta: "Sep 2025 · AJM Dynamics Consulting",
    description:
      "Secure digital wallet system automating copay card distribution for clinical trial participants. Fully mobile-responsive dashboards for wallet invites, site coordinators, admins, and users — an 80% reduction in paper-based processes.",
    tags: ["Next.js", "React", "Tailwind", "PostgreSQL"],
    linkText: "View project →",
  },
  {
    id: "note-4",
    className: "note-4",
    top: 320,
    left: "8%",
    title: "Document Segregation & Cloud Migration",
    meta: "Jan 2025 · AJM Dynamics Consulting",
    description:
      "A .NET/C# migration framework moving 100,000+ documents from on-prem SharePoint to AWS S3, without disrupting live Dynamics 365 CRM. Structured storage as Entity → Record → Files for faster retrieval.",
    tags: [".NET / C#", "AWS S3", "SharePoint"],
  },
];

type PositionMap = Record<string, { top: string; left: string }>;

function buildInitialPositions(): PositionMap {
  const positions: PositionMap = {};
  INITIAL_NOTES.forEach((n) => {
    positions[n.id] = { top: `${n.top}px`, left: n.left };
  });
  return positions;
}

export default function DeskSection() {
  const { ref: headRef, inView: headInView } = useReveal<HTMLDivElement>();
  const [positions, setPositions] = useState<PositionMap>(
    buildInitialPositions
  );
  const [zIndexes, setZIndexes] = useState<Record<string, number>>({});
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const zTopRef = useRef(10);
  const dragStateRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    startTop: number;
    startLeft: number;
  } | null>(null);

  const handleDragStart = useCallback(
    (
      id: string,
      clientX: number,
      clientY: number,
      currentTop: number,
      currentLeft: number
    ) => {
      zTopRef.current += 1;
      setZIndexes((prev) => ({ ...prev, [id]: zTopRef.current }));
      setDraggingId(id);
      dragStateRef.current = {
        id,
        startX: clientX,
        startY: clientY,
        startTop: currentTop,
        startLeft: currentLeft,
      };
    },
    []
  );

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    setPositions((prev) => ({
      ...prev,
      [drag.id]: {
        top: `${drag.startTop + dy}px`,
        left: `${drag.startLeft + dx}px`,
      },
    }));
  }, []);

  const endDrag = useCallback(() => {
    if (dragStateRef.current) {
      playSound("sticky");
    }
    dragStateRef.current = null;
    setDraggingId(null);
  }, []);

  function resetDesk() {
    playSound("click");
    setPositions(buildInitialPositions());
    setZIndexes({});
  }

  return (
    <section id="desk-section">
      <div
        ref={headRef}
        className={`section-head reveal ${headInView ? "in-view" : ""}`}
      >
        <div className="tag">// MY DESK</div>
        <h2>A few things I&apos;ve built</h2>
        <div className="desk-hint">
          ◈ drag the notes around — nothing here is fragile
        </div>
        <p>Pull them apart, stack them, make a mess. It&apos;s your desk too.</p>
      </div>
      <div
        id="canvas"
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {INITIAL_NOTES.map((note) => (
          <StickyNote
            key={note.id}
            note={note}
            position={positions[note.id]}
            zIndex={zIndexes[note.id] ?? 10}
            isDragging={draggingId === note.id}
            onDragStart={handleDragStart}
          />
        ))}
        <button className="btn reset-btn" onClick={resetDesk}>
          ↺ Reset desk
        </button>
      </div>
    </section>
  );
}
