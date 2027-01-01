"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  index: string;
  label: string;
  meta?: string;
  accentColor?: "violet" | "blue" | "crimson";
}

const ACCENT_MAP = {
  violet: "text-[#60A5FA]",
  blue: "text-[#4389D5]",
  crimson: "text-[#E74A43]",
};

export function SectionHeader({
  index,
  label,
  meta,
  accentColor = "violet",
}: SectionHeaderProps) {
  const { reducedMotion } = useSmoothScroll();
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current && wrapRef.current) {
        gsap.from(lineRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }

      if (metaRef.current && wrapRef.current) {
        gsap.from(metaRef.current, {
          y: 12,
          opacity: 0,
          duration: 0.65,
          delay: 0.12,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} className="mb-10 md:mb-14">
      <div
        ref={lineRef}
        className="h-px w-full bg-[#FFFFFF]/15"
        aria-hidden="true"
      />
      <div
        ref={metaRef}
        className="flex flex-wrap items-center justify-between gap-3 pt-5 font-mono text-[11px] tracking-[0.18em] uppercase md:pt-6"
      >
        <div className="flex items-center gap-2.5">
          <span className={ACCENT_MAP[accentColor]}>{index}</span>
          <span className="text-[#B8CCE4]/50">/</span>
          <span className="text-[#FFFFFF]">{label}</span>
        </div>
        {meta ? (
          <span className="text-[10px] tracking-[0.16em] text-[#B8CCE4]">
            {meta}
          </span>
        ) : null}
      </div>
    </div>
  );
}
