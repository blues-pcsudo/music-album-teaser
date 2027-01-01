"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Images, Maximize2 } from "lucide-react";
import { artistConfig } from "@/config/artist";
import type { PhotoCategory } from "@/types/artist";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Lightbox } from "@/components/ui/Lightbox";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

type FilterValue = "all" | PhotoCategory;

const PREVIEW_COUNT = 4;

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: "all", label: "All" },
  { value: "editorial", label: "Editorial" },
  { value: "live", label: "Live" },
  { value: "portraits", label: "Portraits" },
  { value: "backstage", label: "Backstage" },
];

export function ArchiveSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const [expandedGrid, setExpandedGrid] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { archive } = artistConfig;

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return archive.photos;
    return archive.photos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory, archive.photos]);

  const displayedPhotos = useMemo(() => {
    if (expandedGrid || activeCategory !== "all") {
      return filteredPhotos;
    }
    return filteredPhotos.slice(0, PREVIEW_COUNT);
  }, [expandedGrid, activeCategory, filteredPhotos]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const items =
        stripRef.current?.querySelectorAll("[data-gallery-tile]") ?? [];

      if (items.length > 0) {
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: stripRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleFilterChange = (next: FilterValue) => {
    setActiveCategory(next);
    setLightboxIndex(null);
    window.setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  return (
    <section
      id="archive"
      ref={sectionRef}
      aria-labelledby="archive-heading"
      className="relative overflow-hidden border-t border-[#FFFFFF]/10 bg-[#071428] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <SectionHeader
          index={archive.sectionIndex}
          label={archive.sectionLabel}
          meta={`COMPACT PREVIEW · ${archive.photos.length} TOTAL IN LIGHTBOX`}
          accentColor="violet"
        />

        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              id="archive-heading"
              className="font-serif text-[clamp(2.4rem,4.8vw,4.25rem)] leading-[0.9] font-normal tracking-[-0.025em] text-[#FFFFFF]"
            >
              {archive.headingLead}
              <span className="ml-3 italic text-[#60A5FA]">
                {archive.headingAccent}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="inline-flex items-center gap-2.5 bg-[#FFFFFF] px-5 py-2.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#071428] uppercase transition-colors hover:bg-[#60A5FA] hover:text-[#FFFFFF]"
            >
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Lightbox ({filteredPhotos.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setExpandedGrid((prev) => !prev);
                window.setTimeout(() => ScrollTrigger.refresh(), 60);
              }}
              className="border border-[#FFFFFF]/20 px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
            >
              {expandedGrid ? "Compact Strip" : "Expand Grid"}
            </button>
          </div>
        </div>

        {/* Filter Tabs (shown when expanded or filtering) */}
        {expandedGrid || activeCategory !== "all" ? (
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(option.value)}
                  className={`border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                    isSelected
                      ? "border-[#60A5FA] bg-[#60A5FA]/20 text-[#FFFFFF]"
                      : "border-[#FFFFFF]/15 text-[#B8CCE4] hover:border-[#FFFFFF]/40 hover:text-[#FFFFFF]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Compact 4-Tile Preview Strip (keeps page focused on content) */}
        <div
          ref={stripRef}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
        >
          {displayedPhotos.map((photo, index) => (
            <figure
              key={`${activeCategory}-${photo.id}`}
              data-gallery-tile
              className="group"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open full-resolution view: ${photo.title}`}
                className="block w-full text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#FFFFFF]/10 bg-[#0C1E3A] transition-colors duration-500 group-hover:border-[#60A5FA]/60">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={80}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center border border-[#FFFFFF]/30 bg-[#071428]/85 text-[#FFFFFF] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-3 w-3" />
                  </span>
                </div>
                <figcaption className="mt-2 flex items-baseline justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-[#B8CCE4] uppercase">
                  <span className="truncate text-[#FFFFFF]/90 group-hover:text-[#60A5FA]">
                    {photo.title}
                  </span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      <Lightbox
        photos={filteredPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
