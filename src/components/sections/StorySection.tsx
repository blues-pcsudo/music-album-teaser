"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { artistConfig } from "@/config/artist";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);

  const { story } = artistConfig;
  const statementWords = story.introStatement.split(" ");

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Scroll-scrubbed word-by-word illumination
      const words =
        statementRef.current?.querySelectorAll("[data-scroll-word]") ?? [];

      if (words.length > 0 && statementRef.current) {
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 82%",
              end: "bottom 48%",
              scrub: true,
            },
          },
        );
      }

      const milestones =
        sectionRef.current?.querySelectorAll("[data-milestone-item]") ?? [];
      if (milestones.length > 0) {
        gsap.from(milestones, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: milestones[0],
            start: "top 82%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-labelledby="story-heading"
      className="relative overflow-hidden bg-[#071428] py-24 md:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#4389D5]/[0.07] blur-[120px] animate-[ambientDrift_14s_ease-in-out_infinite]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <SectionHeader
          index={story.sectionIndex}
          label={story.sectionLabel}
          meta={`${story.realName.toUpperCase()} · ${story.origin.toUpperCase()}`}
          accentColor="blue"
        />

        {/* Scroll-Scrubbed Word-Fill Editorial Statement */}
        <div className="max-w-5xl">
          <p className="mb-5 font-mono text-[10px] tracking-[0.22em] text-[#4389D5] uppercase md:text-[11px]">
            {story.bioStatusLabel}
          </p>

          <h2
            id="story-heading"
            ref={statementRef}
            className="font-serif text-[clamp(2.25rem,4.8vw,4.6rem)] leading-[1.08] font-normal tracking-[-0.025em] text-[#FFFFFF]"
          >
            {statementWords.map((word, idx) => (
              <span
                key={idx}
                data-scroll-word
                className="inline-block pr-[0.26em] transition-opacity"
              >
                {word}
              </span>
            ))}
          </h2>
        </div>

        {/* Biography & Press Recognition (100% Content-Focused) */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#FFFFFF]/12 pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 text-[15px] leading-[1.82] text-[#B8CCE4] md:text-base lg:col-span-7">
            {story.biographyParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-[#FFFFFF]/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#4389D5] uppercase">
                Status
              </p>
              <p className="mt-1.5 font-serif text-2xl text-[#FFFFFF]">
                {story.imprint}
              </p>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#B8CCE4] uppercase">
                Featured & Acclaimed By
              </p>
              <div className="flex flex-wrap gap-2">
                {story.pressMentions.map((press) => (
                  <span
                    key={press}
                    className="border border-[#FFFFFF]/15 bg-[#0C1E3A] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#FFFFFF]/90 uppercase"
                  >
                    {press}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-Animated Career & Sonic Timeline */}
        <div className="mt-16 border-t border-[#FFFFFF]/12 pt-12">
          <p className="mb-8 font-mono text-[10px] tracking-[0.22em] text-[#4389D5] uppercase">
            Journey & Discography Milestones
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {story.milestones.map((item) => (
              <article
                key={item.year}
                data-milestone-item
                className="flex flex-col justify-between border border-[#FFFFFF]/10 bg-[#0C1E3A]/65 p-6 transition-colors duration-300 hover:border-[#4389D5]/50"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.22em] text-[#4389D5]">
                    {item.year}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl leading-snug text-[#FFFFFF]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#B8CCE4]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
