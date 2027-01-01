"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Images, User } from "lucide-react";
import { artistConfig } from "@/config/artist";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useGallery } from "@/components/providers/GalleryProvider";
import { useArtistModal } from "@/components/providers/ArtistModalProvider";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { reducedMotion } = useSmoothScroll();
  const { openGallery } = useGallery();
  const { openStory } = useArtistModal();
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const lines =
        sectionRef.current?.querySelectorAll("[data-hero-line]") ?? [];
      const fades =
        sectionRef.current?.querySelectorAll("[data-hero-fade]") ?? [];

      const tl = gsap.timeline({ delay: 0.68 });

      if (lines.length > 0) {
        tl.from(lines, {
          yPercent: 105,
          duration: 0.95,
          stagger: 0.1,
          ease: "power4.out",
          clearProps: "transform",
        });
      }

      if (fades.length > 0) {
        tl.from(
          fades,
          {
            y: 18,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.55",
        );
      }

      if (portraitRef.current) {
        tl.from(
          portraitRef.current,
          {
            clipPath: "inset(8% 0% 0% 0%)",
            opacity: 0,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
          },
          "-=0.75",
        );

        const img = portraitRef.current.querySelector("img");
        if (img && sectionRef.current) {
          gsap.fromTo(
            img,
            { scale: 1.05 },
            {
              scale: 1,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Pina Colada Blues — Official Landing"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#071428] pt-24 pb-14 md:pt-28 md:pb-16"
    >
      {/* Subtle atmospheric glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-1/4 h-[460px] w-[460px] rounded-full bg-[#60A5FA]/[0.08] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/6 h-[340px] w-[340px] rounded-full bg-[#4389D5]/[0.06] blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 7 Cols: Editorial Identity, Pitch & Primary Actions */}
          <div className="lg:col-span-7">
            <div
              data-hero-fade
              className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.22em] uppercase md:text-[11px]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
              <span className="text-[#FFFFFF]">
                {artistConfig.identity.independentLabel}
              </span>
              <span className="text-[#B8CCE4]/50">/</span>
              <span className="text-[#B8CCE4]">
                {artistConfig.story.imprint}
              </span>
            </div>

            <h1 className="overflow-hidden">
              <span className="sr-only">{artistConfig.identity.name}</span>
              <span data-hero-line className="block">
                <Image
                  src="/logo.png"
                  alt={artistConfig.identity.name}
                  width={3120}
                  height={1200}
                  priority
                  className="h-auto w-full max-w-[360px] object-contain sm:max-w-[460px] lg:max-w-[560px]"
                />
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-6 max-w-xl text-base leading-[1.75] text-[#B8CCE4] md:text-lg"
            >
              Electronic producer, composer, and songwriter{" "}
              <span className="text-[#FFFFFF]">Kevin Shaji</span> — blending
              ambient soundscapes, dream pop, R&amp;B, and South Indian roots
              from Kerala.
            </p>

            {/* Primary Actions */}
            <div
              data-hero-fade
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              {artistConfig.release.primaryListenUrl ? (
                <a
                  href={artistConfig.release.primaryListenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#FFFFFF] px-7 py-4 font-mono text-xs font-medium tracking-[0.18em] text-[#071428] uppercase transition-colors duration-300 hover:bg-[#60A5FA] hover:text-[#FFFFFF] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
                >
                  <span>Listen to {artistConfig.release.title}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={openStory}
                className="inline-flex items-center gap-2.5 border border-[#FFFFFF]/20 px-6 py-4 font-mono text-xs tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors duration-300 hover:border-[#4389D5] hover:text-[#4389D5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#4389D5]"
              >
                <User className="h-3.5 w-3.5 text-[#4389D5]" aria-hidden="true" />
                <span>Artist &amp; Milestones</span>
              </button>

              <button
                type="button"
                onClick={() => openGallery(0)}
                className="inline-flex items-center gap-2.5 border border-[#FFFFFF]/15 bg-[#0C1E3A] px-5 py-4 font-mono text-xs tracking-[0.18em] text-[#B8CCE4] uppercase transition-colors duration-300 hover:border-[#60A5FA] hover:text-[#FFFFFF] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                <Images className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>Gallery</span>
              </button>
            </div>

            {/* Clean Discography Metadata Rail */}
            <div
              data-hero-fade
              className="mt-12 grid grid-cols-2 gap-6 border-t border-[#FFFFFF]/12 pt-6"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#B8CCE4] uppercase">
                  Latest Project
                </p>
                <p className="mt-1 font-serif text-xl text-[#FFFFFF]">
                  {artistConfig.release.title} (7 Tracks)
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#B8CCE4] uppercase">
                  Sound
                </p>
                <p className="mt-1 font-serif text-xl text-[#FFFFFF]">
                  Electronic · Indie-Pop
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Clean Framed Editorial Portrait */}
          <div className="lg:col-span-5">
            <div
              ref={portraitRef}
              className="relative aspect-[4/5] w-full overflow-hidden border border-[#FFFFFF]/15 bg-[#0C1E3A] lg:max-h-[76vh]"
            >
              <Image
                src={artistConfig.hero.desktopImage}
                alt={artistConfig.hero.desktopImageAlt}
                fill
                priority
                quality={90}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover will-change-transform"
                style={{ objectPosition: "50% 18%" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071428]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
