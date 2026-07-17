"use client";

import { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

interface RevealProps {
  children: ReactNode;
  as?: "div";
  className?: string;
}

export default function Reveal({ children, className = "" }: RevealProps) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className} ${inView ? "in-view" : ""}`}>
      {children}
    </div>
  );
}
