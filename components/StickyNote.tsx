"use client";

import { useRef } from "react";
import { playSound } from "@/lib/sound";

export interface NoteData {
  id: string;
  className: string;
  top: number;
  left: string; // percentage string, e.g. "5%"
  title: string;
  meta: string;
  description: string;
  tags: string[];
  linkText?: string;
}

interface StickyNoteProps {
  note: NoteData;
  position: { top: string; left: string };
  zIndex: number;
  isDragging: boolean;
  onDragStart: (id: string, clientX: number, clientY: number, currentTop: number, currentLeft: number, canvasRect: DOMRect) => void;
}

export default function StickyNote({
  note,
  position,
  zIndex,
  isDragging,
  onDragStart,
}: StickyNoteProps) {
  const noteRef = useRef<HTMLDivElement | null>(null);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = noteRef.current;
    const canvas = el?.closest("#canvas");
    if (!el || !canvas) return;
    const rect = el.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);
    playSound("paper");
    onDragStart(
      note.id,
      e.clientX,
      e.clientY,
      rect.top - canvasRect.top,
      rect.left - canvasRect.left,
      canvasRect
    );
  }

  return (
    <div
      ref={noteRef}
      className={`sticky-note ${note.className} ${isDragging ? "dragging" : ""}`}
      style={{ top: position.top, left: position.left, zIndex }}
      onPointerDown={handlePointerDown}
    >
      <div className="tape"></div>
      <h3>{note.title}</h3>
      <div className="meta">{note.meta}</div>
      <p>{note.description}</p>
      <div className="tags">
        {note.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      {note.linkText && (
        <a className="note-link" href="#">
          {note.linkText}
        </a>
      )}
    </div>
  );
}
