"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { ArchivePhoto } from "@/types/artist";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface LightboxProps {
  photos: ArchivePhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const { stop, start } = useSmoothScroll();
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  const handlePrev = useCallback(() => {
    if (currentIndex === null || photos.length === 0) return;
    onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  }, [currentIndex, photos.length, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex === null || photos.length === 0) return;
    onChangeIndex((currentIndex + 1) % photos.length);
  }, [currentIndex, photos.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    stop();
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      start();
    };
  }, [isOpen, onClose, handlePrev, handleNext, stop, start]);

  if (!isOpen || !activePhoto || currentIndex === null) return null;

  const paddedIndex = String(currentIndex + 1).padStart(2, "0");
  const paddedTotal = String(photos.length).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visual archive lightbox: ${activePhoto.title}`}
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#071428]/96 backdrop-blur-md"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) > 48) {
          if (delta > 0) handlePrev();
          else handleNext();
        }
        touchStartX.current = null;
      }}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between border-b border-[#FFFFFF]/10 px-5 py-4 md:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.18em] uppercase">
          <span className="text-[#60A5FA]">
            {paddedIndex} / {paddedTotal}
          </span>
          <span className="hidden text-[#B8CCE4] sm:inline">
            {activePhoto.category}
          </span>
          <span className="hidden text-[#B8CCE4]/60 md:inline">
            {activePhoto.width}×{activePhoto.height}
          </span>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="flex items-center gap-2 border border-[#FFFFFF]/20 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
        >
          <span>Close</span>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Viewport Image */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 py-6 md:px-16"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous photograph"
          className="hidden h-11 w-11 shrink-0 items-center justify-center border border-[#FFFFFF]/15 bg-[#0C1E3A]/75 text-[#FFFFFF] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA] md:flex"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative mx-auto flex h-[68vh] w-full max-w-5xl items-center justify-center md:mx-6 md:h-[74vh]">
          <Image
            key={activePhoto.id}
            src={activePhoto.src}
            alt={activePhoto.alt}
            fill
            sizes="(max-width: 768px) 95vw, 80vw"
            quality={90}
            className="object-contain select-none"
            priority
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next photograph"
          className="hidden h-11 w-11 shrink-0 items-center justify-center border border-[#FFFFFF]/15 bg-[#0C1E3A]/75 text-[#FFFFFF] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA] md:flex"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Metadata & Mobile Controls */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/10 px-5 py-4 md:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-serif text-xl tracking-[-0.01em] text-[#FFFFFF] md:text-2xl">
            {activePhoto.title}
          </p>
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#B8CCE4] uppercase">
            {activePhoto.caption}
          </p>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photograph"
            className="flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] text-[#FFFFFF] uppercase"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photograph"
            className="flex items-center gap-1.5 border border-[#FFFFFF]/20 px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] text-[#FFFFFF] uppercase"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
