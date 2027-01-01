"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Disc3 } from "lucide-react";
import { artistConfig } from "@/config/artist";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function ReleaseSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const sleeveRingRef = useRef<SVGSVGElement>(null);

  const { release } = artistConfig;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const items =
        sectionRef.current?.querySelectorAll("[data-release-reveal]") ?? [];

      if (items.length > 0) {
        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      }

      const trackRows =
        sectionRef.current?.querySelectorAll("[data-track-row]") ?? [];
      if (trackRows.length > 0) {
        gsap.from(trackRows, {
          x: -20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: trackRows[0],
            start: "top 85%",
            once: true,
          },
        });
      }

      if (sleeveRingRef.current && sectionRef.current) {
        gsap.to(sleeveRingRef.current, {
          rotation: 120,
          transformOrigin: "50% 50%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="release"
      ref={sectionRef}
      aria-labelledby="release-heading"
      className="relative overflow-hidden bg-[#0C1E3A] py-24 md:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-[440px] w-[440px] rounded-full bg-[#60A5FA]/[0.08] blur-[130px] animate-[ambientDrift_15s_ease-in-out_infinite]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <SectionHeader
          index={release.sectionIndex}
          label={release.sectionLabel}
          meta={`${release.catalogueCode} · ${release.format}`}
          accentColor="violet"
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Left Column: Compact Architectural 1:1 Sleeve + CTA */}
          <div data-release-reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-square w-full overflow-hidden border border-[#FFFFFF]/15 bg-[#0A1A33]">
              {release.coverImage ? (
                <Image
                  src={release.coverImage}
                  alt={release.coverAlt}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between p-6 md:p-8">
                  <svg
                    ref={sleeveRingRef}
                    aria-hidden="true"
                    viewBox="0 0 400 400"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="142"
                      fill="none"
                      stroke="rgba(245, 242, 239, 0.08)"
                      strokeWidth="0.75"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="96"
                      fill="none"
                      stroke="rgba(155, 101, 216, 0.25)"
                      strokeWidth="0.75"
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="22"
                      fill="none"
                      stroke="rgba(155, 101, 216, 0.45)"
                      strokeWidth="0.75"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#B8CCE4] uppercase">
                    <span>{release.catalogueCode}</span>
                    <span className="text-[#60A5FA]">{release.status}</span>
                  </div>

                  <div className="relative z-10 my-auto flex flex-col items-center text-center">
                    <Disc3
                      className="mb-4 h-7 w-7 animate-[spin_18s_linear_infinite] text-[#60A5FA]"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                    <span className="font-serif text-[clamp(2.8rem,5.5vw,4.5rem)] leading-none tracking-[0.04em] text-[#FFFFFF]">
                      {release.title}
                    </span>
                    <div
                      aria-hidden="true"
                      className="mt-4 flex h-4 items-end gap-1"
                    >
                      <span className="w-[2px] animate-[eqPulse_1.1s_ease-in-out_infinite] bg-[#60A5FA]" />
                      <span className="w-[2px] animate-[eqPulse_0.85s_ease-in-out_0.2s_infinite] bg-[#4389D5]" />
                      <span className="w-[2px] animate-[eqPulse_1.25s_ease-in-out_0.4s_infinite] bg-[#FFFFFF]/80" />
                      <span className="w-[2px] animate-[eqPulse_0.95s_ease-in-out_0.15s_infinite] bg-[#60A5FA]" />
                    </div>
                  </div>

                  <div className="relative z-10 border-t border-[#FFFFFF]/10 pt-3">
                    <p className="font-mono text-[10px] leading-relaxed tracking-[0.1em] text-[#B8CCE4]/90">
                      {release.artworkPendingNote}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {release.primaryListenUrl ? (
              <a
                href={release.primaryListenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-between bg-[#FFFFFF] px-6 py-4 font-mono text-xs font-medium tracking-[0.18em] text-[#071428] uppercase transition-colors duration-300 hover:bg-[#60A5FA] hover:text-[#FFFFFF] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                <span>{release.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          {/* Right Column: Content-First Release Story + Real 7-Track Tracklist */}
          <div className="lg:col-span-7">
            <div data-release-reveal>
              <p className="mb-2 font-mono text-[11px] tracking-[0.2em] text-[#60A5FA] uppercase">
                {release.format} · {release.releaseDate}
              </p>

              <h2
                id="release-heading"
                className="font-serif text-[clamp(3.75rem,7.5vw,6.5rem)] leading-[0.86] font-normal tracking-[-0.03em] text-[#FFFFFF]"
              >
                {release.title}
              </h2>

              <p className="mt-6 text-[15px] leading-[1.78] text-[#FFFFFF]/85 md:text-base">
                {release.descriptionPlaceholder}
              </p>
            </div>

            {/* Official 7-Track Tracklist */}
            <div className="mt-10 border-t border-[#FFFFFF]/15 pt-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#B8CCE4] uppercase">
                <span>{release.tracklistLabel}</span>
                <span className="text-[#60A5FA]">PINA COLADA BLUES</span>
              </div>

              <ol className="divide-y divide-[#FFFFFF]/10 border-y border-[#FFFFFF]/12">
                {release.tracks.map((track) => (
                  <li
                    key={track.number}
                    data-track-row
                    className="group flex flex-col justify-between gap-1 py-4 transition-all duration-300 hover:bg-[#071428]/40 hover:px-3 sm:flex-row sm:items-baseline"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] tracking-[0.16em] text-[#60A5FA]">
                        {track.number}
                      </span>
                      <span className="font-serif text-2xl tracking-[-0.01em] text-[#FFFFFF] transition-colors group-hover:text-[#60A5FA]">
                        {track.title}
                      </span>
                    </div>
                    <span className="pl-8 font-mono text-[10px] tracking-[0.12em] text-[#B8CCE4] uppercase sm:pl-0 sm:text-right">
                      {track.featured}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Streaming Links */}
            <div data-release-reveal className="mt-8">
              <div className="flex flex-wrap gap-3">
                {release.platforms.map((platform) =>
                  platform.url ? (
                    <a
                      key={platform.id}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#FFFFFF]/20 bg-[#071428]/50 px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                    >
                      <span>{platform.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={platform.id}
                      className="inline-flex items-center border border-[#FFFFFF]/10 px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#B8CCE4]/70 uppercase"
                    >
                      {platform.label} · {platform.statusLabel}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
