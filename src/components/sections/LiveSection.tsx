"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Film, Play, X } from "lucide-react";
import { artistConfig } from "@/config/artist";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function LiveSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    artistConfig.live.sessions[0]?.id ?? "session-01",
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const { live } = artistConfig;
  const activeSession =
    live.sessions.find((s) => s.id === selectedSessionId) ?? live.sessions[0];

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const items =
        sectionRef.current?.querySelectorAll("[data-live-reveal]") ?? [];

      if (items.length > 0) {
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSelectSession = (sessionId: string) => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedSessionId(sessionId);
    setIsPlaying(false);
  };

  const handlePlayTrigger = () => {
    setIsPlaying(true);
    if (activeSession?.videoSrc) {
      window.setTimeout(() => {
        videoRef.current?.play().catch(() => {});
      }, 40);
    }
  };

  if (!activeSession) return null;

  return (
    <section
      id="live"
      ref={sectionRef}
      aria-labelledby="live-heading"
      className="relative overflow-hidden border-t border-[#FFFFFF]/10 bg-[#0C1E3A] py-24 md:py-32 lg:py-36"
    >
      {/* Subtle crimson stage atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[#E74A43]/[0.07] blur-[130px] animate-[ambientDrift_16s_ease-in-out_infinite]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <SectionHeader
          index={live.sectionIndex}
          label={live.sectionLabel}
          meta="STAGE DOCUMENTATION & PERFORMANCE REELS"
          accentColor="crimson"
        />

        {/* Editorial Headline */}
        <div
          data-live-reveal
          className="mb-12 grid grid-cols-1 items-end gap-6 lg:mb-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2
              id="live-heading"
              className="font-serif text-[clamp(2.85rem,5.8vw,5.4rem)] leading-[0.88] font-normal tracking-[-0.025em] text-[#FFFFFF]"
            >
              {live.headingLead}
              <span className="ml-3 italic text-[#E74A43]">
                {live.headingAccent}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#B8CCE4] lg:text-right">
              {live.introNote}
            </p>
          </div>
        </div>

        {/* Main Cinema Stage Feature */}
        <div
          data-live-reveal
          className="relative aspect-[16/10] w-full overflow-hidden border border-[#FFFFFF]/15 bg-[#071428] md:aspect-[16/9] lg:aspect-[21/10]"
        >
          {isPlaying && activeSession.videoSrc ? (
            <video
              ref={videoRef}
              src={activeSession.videoSrc}
              poster={activeSession.posterSrc}
              controls
              playsInline
              className="h-full w-full bg-[#071428] object-contain"
            />
          ) : isPlaying && activeSession.embedUrl ? (
            <iframe
              src={activeSession.embedUrl}
              title={activeSession.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <>
              <Image
                src={activeSession.posterSrc}
                alt={activeSession.posterAlt}
                fill
                quality={90}
                sizes="100vw"
                className="object-cover transition-transform duration-1000 ease-out"
                style={{ objectPosition: activeSession.posterObjectPosition }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071428] via-[#071428]/35 to-[#071428]/40"
              />

              {isPlaying ? (
                <div className="absolute inset-0 z-20 flex flex-col justify-between bg-[#071428]/90 p-5 backdrop-blur-sm md:p-10">
                  <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-4">
                    <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase md:text-[11px]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#E74A43]"
                      />
                      <span className="text-[#FFFFFF]">
                        {activeSession.index} — Video Slot Standby
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsPlaying(false)}
                      aria-label="Close session standby overlay"
                      className="flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#E74A43] hover:text-[#E74A43]"
                    >
                      <span>Return to Still</span>
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="my-auto max-w-2xl py-4">
                    <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#E74A43] uppercase">
                      <Film className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Performance Video Asset Pending</span>
                    </div>
                    <h3 className="font-serif text-2xl tracking-[-0.01em] text-[#FFFFFF] md:text-4xl">
                      {activeSession.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B8CCE4]">
                      No video file has been supplied for this slot yet. Add a
                      local <code className="text-[#FFFFFF]">.mp4</code> path to{" "}
                      <code className="text-[#FFFFFF]">videoSrc</code> or an
                      embed URL to{" "}
                      <code className="text-[#FFFFFF]">embedUrl</code> inside{" "}
                      <code className="text-[#FFFFFF]">
                        src/config/artist.ts
                      </code>{" "}
                      to enable direct playback here.
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 border-t border-[#FFFFFF]/15 pt-4 font-mono text-[10px] tracking-[0.14em] uppercase sm:grid-cols-4">
                    <div>
                      <dt className="text-[#B8CCE4]/75">Format</dt>
                      <dd className="mt-1 text-[#FFFFFF]">
                        {activeSession.metadata.sessionType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#B8CCE4]/75">Rig</dt>
                      <dd className="mt-1 text-[#FFFFFF]">
                        {activeSession.metadata.instrumentation}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#B8CCE4]/75">Location</dt>
                      <dd className="mt-1 text-[#FFFFFF]">
                        {activeSession.metadata.venuePlaceholder}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#B8CCE4]/75">Playback</dt>
                      <dd className="mt-1 text-[#E74A43]">Click-to-Play</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-10">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase md:text-[11px]">
                    <div className="flex items-center gap-2.5 text-[#FFFFFF]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#E74A43]"
                      />
                      <span>{activeSession.index}</span>
                    </div>
                    <span className="text-[#B8CCE4]">
                      {activeSession.metadata.durationLabel}
                    </span>
                  </div>

                  <div className="my-auto flex items-center justify-center">
                    <button
                      type="button"
                      onClick={handlePlayTrigger}
                      aria-label={`Play ${activeSession.title}`}
                      className="group relative flex items-center gap-3.5 border border-[#FFFFFF]/40 bg-[#071428]/75 px-7 py-4 font-mono text-[11px] tracking-[0.2em] text-[#FFFFFF] uppercase backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] hover:border-[#E74A43] hover:bg-[#E74A43] hover:text-[#071428] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#E74A43]"
                    >
                      <Play
                        className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>Play Session</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#FFFFFF]/15 pt-4">
                    <div>
                      <h3 className="font-serif text-2xl tracking-[-0.01em] text-[#FFFFFF] md:text-3xl">
                        {activeSession.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#B8CCE4] md:text-sm">
                        {activeSession.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#B8CCE4] uppercase">
                      {activeSession.metadata.instrumentation}
                    </span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Compact Interactive Reel Selector Bar (Typographic — keeps photos in Gallery!) */}
        <div
          data-live-reveal
          role="tablist"
          aria-label="Select live performance reel"
          className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4"
        >
          {live.sessions.map((session) => {
            const isSelected = session.id === activeSession.id;
            return (
              <button
                key={session.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectSession(session.id)}
                className={`group flex flex-col justify-between border p-5 text-left transition-all duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#E74A43] ${
                  isSelected
                    ? "border-[#E74A43] bg-[#071428]/90"
                    : "border-[#FFFFFF]/12 bg-[#071428]/35 hover:border-[#FFFFFF]/35 hover:bg-[#071428]/60"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase">
                  <span
                    className={
                      isSelected ? "text-[#E74A43]" : "text-[#B8CCE4]"
                    }
                  >
                    {session.index}
                  </span>
                  <span className="text-[#B8CCE4]/75">
                    {isSelected ? "Active" : "Switch"}
                  </span>
                </div>
                <p className="mt-3 font-serif text-xl tracking-[-0.01em] text-[#FFFFFF] transition-colors group-hover:text-[#FFFFFF]">
                  {session.title}
                </p>
                <p className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-[#B8CCE4]/80 uppercase">
                  {session.metadata.instrumentation}
                </p>
              </button>
            );
          })}
        </div>

        {/* Clean Performance Metadata Strip */}
        <dl
          data-live-reveal
          className="mt-10 grid grid-cols-1 gap-6 border-y border-[#FFFFFF]/12 py-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {live.performanceMetadata.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10px] tracking-[0.18em] text-[#E74A43] uppercase">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-sm text-[#FFFFFF]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
