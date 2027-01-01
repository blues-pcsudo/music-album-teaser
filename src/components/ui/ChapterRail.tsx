"use client";

import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const CHAPTERS = [
  { id: "hero", index: "01", label: "Intro" },
  { id: "release", index: "02", label: "Oduvil." },
  { id: "connect", index: "03", label: "Connect" },
];

export function ChapterRail() {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.05, 0.2, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Chapter scroll index"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollTo(`#${chapter.id}`, -12)}
            aria-label={`Jump to ${chapter.label}`}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
          >
            <span
              className={`font-mono text-[9px] tracking-[0.18em] uppercase transition-all duration-300 ${
                isActive
                  ? "translate-x-0 text-[#FFFFFF] opacity-100"
                  : "translate-x-1 text-[#B8CCE4] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`block h-px transition-all duration-300 ${
                isActive
                  ? "w-6 bg-[#60A5FA]"
                  : "w-2.5 bg-[#FFFFFF]/25 group-hover:w-4 group-hover:bg-[#FFFFFF]/60"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
