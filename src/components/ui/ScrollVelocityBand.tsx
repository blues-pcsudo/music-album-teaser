"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE = [
  "KEVIN SHAJI",
  "KOCHI, KERALA",
  "ODUVIL.",
  "DAY ONE · SONY MUSIC",
  "PINA COLADA BLUES",
  "ELECTRONIC & INDIE-POP",
];

const ROW_TWO = [
  "ROLLING STONE INDIA",
  "BBC ASIAN NETWORK",
  "VH1 INDIA",
  "ONCE UPON A BLUE MOON",
  "TERA NISHAAN",
  "FOR MEDUSA",
];

export function ScrollVelocityBand() {
  const { reducedMotion } = useSmoothScroll();
  const wrapRef = useRef<HTMLDivElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (rowOneRef.current && wrapRef.current) {
        gsap.fromTo(
          rowOneRef.current,
          { xPercent: 0 },
          {
            xPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      }

      if (rowTwoRef.current && wrapRef.current) {
        gsap.fromTo(
          rowTwoRef.current,
          { xPercent: -18 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[#FFFFFF]/12 bg-[#0A1A33] py-6 select-none md:py-8"
    >
      <div
        ref={rowOneRef}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={`r1-${dup}`} className="flex shrink-0 items-center">
            {ROW_ONE.map((item, idx) => (
              <div
                key={`r1-${dup}-${idx}`}
                className="flex items-center whitespace-nowrap"
              >
                <span className="px-6 font-serif text-3xl tracking-[-0.02em] text-[#FFFFFF]/90 md:px-9 md:text-5xl">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div
        ref={rowTwoRef}
        className="mt-3 flex w-max items-center will-change-transform md:mt-4"
      >
        {[0, 1].map((dup) => (
          <div key={`r2-${dup}`} className="flex shrink-0 items-center">
            {ROW_TWO.map((item, idx) => (
              <div
                key={`r2-${dup}-${idx}`}
                className="flex items-center whitespace-nowrap"
              >
                <span className="px-6 font-mono text-[11px] tracking-[0.26em] text-[#B8CCE4] uppercase md:px-9 md:text-xs">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#4389D5]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
