"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { artistConfig } from "@/config/artist";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const { identity, connect } = artistConfig;

  return (
    <footer className="border-t border-[#FFFFFF]/12 bg-[#071428] py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-6">
            <Image
              src="/logo.png"
              alt={identity.name}
              width={3120}
              height={1200}
              className="h-12 w-auto object-contain md:h-16"
            />
            <p className="mt-4 font-serif text-xl italic text-[#B8CCE4] md:text-2xl">
              {identity.footerSignOff}
            </p>
          </div>

          {/* Configured Socials Summary + Top Return */}
          <div className="flex flex-col gap-6 md:col-span-6 md:items-end">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.18em] uppercase">
              {connect.channels.slice(0, 4).map((channel) => (
                <li key={`footer-${channel.id}`}>
                  {channel.url ? (
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFFFFF]/80 transition-colors hover:text-[#60A5FA]"
                    >
                      {channel.label}
                    </a>
                  ) : (
                    <span className="text-[#B8CCE4]/65">
                      {channel.label} (Pending)
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="inline-flex w-fit items-center gap-2 border border-[#FFFFFF]/15 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Colophon */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFFFFF]/10 pt-6 font-mono text-[10px] tracking-[0.16em] text-[#B8CCE4] uppercase">
          <span>
            &copy; {identity.copyrightYear} {identity.name}. All rights
            reserved.
          </span>
          <span>
            {identity.independentLabel} · {identity.genre}
          </span>
        </div>
      </div>
    </footer>
  );
}
