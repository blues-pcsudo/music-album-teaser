"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { artistConfig } from "@/config/artist";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      const dismissTimer = window.setTimeout(() => {
        setVisible(false);
      }, 0);
      return () => window.clearTimeout(dismissTimer);
    }

    const safetyTimeout = window.setTimeout(() => {
      setVisible(false);
    }, 2400);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimeout);
          setVisible(false);
        },
      });

      tl.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.55, ease: "power3.inOut" },
      )
        .to(
          textRef.current,
          { opacity: 0, y: -6, duration: 0.28, ease: "power2.in" },
          "+=0.08",
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.65,
            ease: "power4.inOut",
          },
          "-=0.14",
        );
    }, overlayRef);

    return () => {
      window.clearTimeout(safetyTimeout);
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      data-page-loader
      aria-hidden="true"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#071428] px-6"
    >
      <div
        ref={textRef}
        className="flex w-full max-w-xs flex-col items-center gap-5 text-center"
      >
        <Image
          src="/logo.png"
          alt={artistConfig.identity.name}
          width={3120}
          height={1200}
          priority
          className="h-14 w-auto object-contain md:h-16"
        />
        <div className="h-px w-full overflow-hidden bg-[#FFFFFF]/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#FFFFFF]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#B8CCE4]/90 uppercase">
          South Asian Electronic &amp; Pop Music Artist
        </span>
      </div>
    </div>
  );
}
