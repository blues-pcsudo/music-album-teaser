"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail } from "lucide-react";
import { artistConfig } from "@/config/artist";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function ConnectSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedPendingId, setSelectedPendingId] = useState<string | null>(
    null,
  );

  const { connect } = artistConfig;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const items =
        sectionRef.current?.querySelectorAll("[data-connect-reveal]") ?? [];

      if (items.length > 0) {
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="connect"
      ref={sectionRef}
      aria-labelledby="connect-heading"
      className="relative overflow-hidden border-t border-[#FFFFFF]/10 bg-[#071428] py-24 md:py-32 lg:py-36"
    >
      {/* Subtle violet atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[380px] w-[380px] rounded-full bg-[#60A5FA]/[0.07] blur-[120px] animate-[ambientDrift_15s_ease-in-out_infinite]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <SectionHeader
          index={connect.sectionIndex}
          label={connect.sectionLabel}
          meta="PLATFORMS, DISPATCHES & BOOKING"
          accentColor="violet"
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Clean Typographic Closing Statement */}
          <div data-connect-reveal className="lg:col-span-5">
            <h2
              id="connect-heading"
              className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[0.88] font-normal tracking-[-0.025em] text-[#FFFFFF]"
            >
              {connect.headingLead}
              <span className="block italic text-[#60A5FA]">
                {connect.headingAccent}
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#B8CCE4] md:text-base">
              {connect.introNote}
            </p>

            {/* Direct Booking Action: Native Email App */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:pinacoladablues@gmail.com"
                className="inline-flex items-center gap-2.5 bg-white px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#071428] uppercase transition-colors duration-300 hover:bg-[#4389D5] hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email for Bookings</span>
              </a>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6 font-mono text-[10px] tracking-[0.2em] text-[#B8CCE4] uppercase">
              <p className="text-white">pinacoladablues@gmail.com</p>
              <p className="mt-1.5">Direct Bookings &amp; Inquiries</p>
            </div>

            <div className="mt-8 border-t border-[#FFFFFF]/12 pt-6">
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#B8CCE4] uppercase">
                Featured In
              </p>
              <div className="flex flex-wrap gap-2">
                {artistConfig.story.pressMentions.map((press) => (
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

          {/* Right Column: Configurable Platform & Contact Directory */}
          <div data-connect-reveal className="lg:col-span-6 lg:col-start-7">
            <div className="border-t border-[#FFFFFF]/15">
              <div className="flex items-center justify-between py-3 font-mono text-[10px] tracking-[0.18em] text-[#B8CCE4] uppercase">
                <span>Channel / Platform</span>
                <span>Destination Status</span>
              </div>

              <ul className="divide-y divide-[#FFFFFF]/12 border-y border-[#FFFFFF]/15">
                {connect.channels.map((channel) => {
                  const href =
                    channel.url ??
                    (channel.email ? `mailto:${channel.email}` : null);
                  const isNoticeOpen = selectedPendingId === channel.id;

                  return (
                    <li key={channel.id}>
                      {href ? (
                        <a
                          href={href}
                          target={channel.url ? "_blank" : undefined}
                          rel={channel.url ? "noopener noreferrer" : undefined}
                          className="group flex items-center justify-between gap-4 py-5 transition-all duration-300 hover:pl-2 hover:text-[#60A5FA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
                        >
                          <div>
                            <span className="block font-serif text-2xl tracking-[-0.01em] text-[#FFFFFF] transition-colors group-hover:text-[#60A5FA] md:text-3xl">
                              {channel.label}
                            </span>
                            <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-[#B8CCE4] uppercase">
                              {channel.email ?? channel.handleOrNote}
                            </span>
                          </div>

                          <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FFFFFF] uppercase group-hover:text-[#60A5FA]">
                            <span>{channel.email ? "Email" : "Open"}</span>
                            {channel.email ? (
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </a>
                      ) : (
                        <div className="py-5">
                          <button
                            type="button"
                            aria-expanded={isNoticeOpen}
                            onClick={() =>
                              setSelectedPendingId((prev) =>
                                prev === channel.id ? null : channel.id,
                              )
                            }
                            className="group flex w-full items-center justify-between gap-4 text-left transition-all duration-300 hover:pl-2 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
                          >
                            <div>
                              <span className="block font-serif text-2xl tracking-[-0.01em] text-[#FFFFFF]/90 transition-colors group-hover:text-[#60A5FA] md:text-3xl">
                                {channel.label}
                              </span>
                              <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-[#B8CCE4] uppercase">
                                {channel.handleOrNote}
                              </span>
                            </div>

                            <span className="shrink-0 border border-[#FFFFFF]/15 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#B8CCE4] uppercase transition-colors group-hover:border-[#60A5FA]/60 group-hover:text-[#FFFFFF]">
                              {channel.statusLabel}
                            </span>
                          </button>

                          {isNoticeOpen ? (
                            <p
                              role="status"
                              className="mt-3 border-l border-[#60A5FA]/60 pl-3 font-mono text-[11px] leading-relaxed text-[#B8CCE4]"
                            >
                              Official URL for {channel.label} has not yet been
                              supplied. Update{" "}
                              <code className="text-[#FFFFFF]">
                                artistConfig.connect.channels
                              </code>{" "}
                              to activate this link.
                            </p>
                          ) : null}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
