import { artistConfig } from "@/config/artist";

const ITEMS = [
  artistConfig.identity.uppercaseName,
  `${artistConfig.release.title} — EP`,
  artistConfig.identity.genre.toUpperCase(),
  "NOT JUST MUSIC. A FEELING.",
  "LIVE KEYBOARD SESSIONS",
  "INDEPENDENT ARTIST",
];

export function EditorialMarquee() {
  return (
    <div
      aria-hidden="true"
      className="group relative overflow-hidden border-y border-[#FFFFFF]/12 bg-[#0A1A33] py-3.5 select-none"
    >
      <div className="flex w-max animate-[marqueeScroll_32s_linear_infinite] group-hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {ITEMS.map((text, idx) => (
              <div
                key={`${dup}-${idx}`}
                className="flex items-center whitespace-nowrap"
              >
                <span
                  className={
                    idx % 2 === 1
                      ? "px-6 font-serif text-xl italic tracking-[0.02em] text-[#FFFFFF]/90 md:px-8 md:text-2xl"
                      : "px-6 font-mono text-[11px] tracking-[0.24em] text-[#B8CCE4] uppercase md:px-8"
                  }
                >
                  {text}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]/80" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
