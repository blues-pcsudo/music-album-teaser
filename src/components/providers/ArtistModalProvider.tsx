"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { artistConfig } from "@/config/artist";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface ArtistModalContextValue {
  openStory: () => void;
  closeStory: () => void;
}

const ArtistModalContext = createContext<ArtistModalContextValue>({
  openStory: () => {},
  closeStory: () => {},
});

export function useArtistModal() {
  return useContext(ArtistModalContext);
}

export function ArtistModalProvider({ children }: { children: ReactNode }) {
  const { stop, start } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const openStory = useCallback(() => setOpen(true), []);
  const closeStory = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    stop();
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeStory();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      start();
    };
  }, [open, closeStory, stop, start]);

  const { story } = artistConfig;

  return (
    <ArtistModalContext.Provider value={{ openStory, closeStory }}>
      {children}

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artist-modal-heading"
          data-lenis-prevent
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#071428]/96 backdrop-blur-md"
          onClick={closeStory}
        >
          <div
            className="mx-auto min-h-full max-w-5xl px-5 py-8 md:px-10 md:py-14"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="mb-10 flex items-center justify-between border-b border-[#FFFFFF]/12 pb-5">
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase md:text-[11px]">
                <span className="text-[#4389D5]">THE ARTIST</span>
                <span className="text-[#B8CCE4]/50">/</span>
                <span className="text-[#B8CCE4]">
                  {story.realName} · {story.origin}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeStory}
                aria-label="Close artist story"
                className="flex items-center gap-2 border border-[#FFFFFF]/20 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#4389D5] hover:text-[#4389D5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#4389D5]"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Lead Statement */}
            <h2
              id="artist-modal-heading"
              className="font-serif text-[clamp(2rem,4.5vw,3.85rem)] leading-[1.08] font-normal tracking-[-0.025em] text-[#FFFFFF]"
            >
              {story.introStatement}
            </h2>

            {/* Biography & Press */}
            <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#FFFFFF]/12 pt-8 lg:grid-cols-12">
              <div className="space-y-5 text-[15px] leading-[1.82] text-[#B8CCE4] md:text-base lg:col-span-7">
                {story.biographyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-col gap-6 border-t border-[#FFFFFF]/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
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
                    Featured &amp; Acclaimed By
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {story.pressMentions.map((press) => (
                      <span
                        key={press}
                        className="border border-[#FFFFFF]/15 bg-[#0C1E3A] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#FFFFFF]/90 uppercase"
                      >
                        {press}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="mt-12 border-t border-[#FFFFFF]/12 pt-10">
              <p className="mb-6 font-mono text-[10px] tracking-[0.22em] text-[#4389D5] uppercase">
                Journey &amp; Discography Milestones
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {story.milestones.map((item) => (
                  <article
                    key={item.year}
                    className="flex flex-col justify-between border border-[#FFFFFF]/12 bg-[#0C1E3A]/80 p-6"
                  >
                    <div>
                      <span className="font-mono text-xs tracking-[0.22em] text-[#4389D5]">
                        {item.year}
                      </span>
                      <h3 className="mt-2.5 font-serif text-2xl leading-snug text-[#FFFFFF]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#B8CCE4]">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </ArtistModalContext.Provider>
  );
}
