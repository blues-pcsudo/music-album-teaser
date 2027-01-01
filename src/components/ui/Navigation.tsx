"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { artistConfig } from "@/config/artist";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useGallery } from "@/components/providers/GalleryProvider";
import { useArtistModal } from "@/components/providers/ArtistModalProvider";

export function Navigation() {
  const { scrollTo, stop, start } = useSmoothScroll();
  const { openGallery } = useGallery();
  const { openStory } = useArtistModal();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 64);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "hero",
      ...artistConfig.navigation.map((item) => item.id),
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.05, 0.2, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      stop();
    } else {
      start();
    }
  }, [menuOpen, stop, start]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href, -12);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? "border-b border-[#FFFFFF]/10 bg-[#071428]/85 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#071428]/70 via-[#071428]/25 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10 lg:px-14"
        >
          <div className="flex items-center gap-5 lg:gap-7">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              aria-label="Pina Colada Blues — Back to top"
              className="group flex items-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
            >
              <Image
                src="/logo.png"
                alt={artistConfig.identity.name}
                width={3120}
                height={1200}
                priority
                className="h-8 w-auto object-contain transition-opacity duration-300 group-hover:opacity-80 md:h-10"
              />
            </a>

            {/* Streaming Platform Logos to the right of the Logo */}
            <div className="flex items-center gap-4 border-l border-[#FFFFFF]/15 pl-4 md:gap-5 md:pl-5">
              {/* Spotify */}
              <a
                href="https://open.spotify.com/artist/1pSV6wx1cZQB3l7c2wY3mE"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify"
                title="Spotify"
                className="text-[#FFFFFF]/75 transition-colors hover:text-[#1DB954] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current md:h-[18px] md:w-[18px]"
                  aria-hidden="true"
                >
                  <path d="M12 1.5C6.201 1.5 1.5 6.201 1.5 12S6.201 22.5 12 22.5 22.5 17.799 22.5 12 17.799 1.5 12 1.5zm4.815 15.146a.655.655 0 0 1-.901.217c-2.467-1.508-5.573-1.849-9.231-1.013a.655.655 0 1 1-.292-1.277c4.003-.915 7.436-.521 10.207 1.172a.655.655 0 0 1 .217.901zm1.285-2.859a.82.82 0 0 1-1.127.27c-2.824-1.736-7.13-2.238-10.471-1.224a.82.82 0 1 1-.477-1.569c3.817-1.158 8.562-.597 11.805 1.396a.82.82 0 0 1 .27 1.127zm.11-2.977C14.823 8.8 9.234 8.615 5.999 9.597a.984.984 0 1 1-.571-1.883c3.713-1.127 9.886-.909 13.794 1.411a.984.984 0 0 1-1.012 1.685z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@PinaColadaBlues"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                className="text-[#FFFFFF]/75 transition-colors hover:text-[#FF0000] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current md:h-[19px] md:w-[19px]"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a2.997 2.997 0 0 0-2.111-2.122C19.524 3.56 12 3.56 12 3.56s-7.524 0-9.387.504A2.997 2.997 0 0 0 .502 6.186C0 8.059 0 12 0 12s0 3.941.502 5.814a2.997 2.997 0 0 0 2.111 2.122c1.863.504 9.387.504 9.387.504s7.524 0 9.387-.504a2.997 2.997 0 0 0 2.111-2.122C24 15.941 24 12 24 12s0-3.941-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* Apple Music */}
              <a
                href="https://music.apple.com/in/artist/pina-colada-blues/1511588553"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apple Music"
                title="Apple Music"
                className="text-[#FFFFFF]/75 transition-colors hover:text-[#FA243C] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current md:h-[18px] md:w-[18px]"
                  aria-hidden="true"
                >
                  <path d="M20.4 2.2a.9.9 0 0 0-.82-.17L9.38 4.9a.9.9 0 0 0-.65.87v10.22a3.48 3.48 0 0 0-1.6-.38c-1.88 0-3.4 1.38-3.4 3.09 0 1.7 1.52 3.09 3.4 3.09 1.85 0 3.35-1.34 3.4-3.01V9.77l8.47-2.38v6.6a3.48 3.48 0 0 0-1.6-.38c-1.88 0-3.4 1.38-3.4 3.09 0 1.7 1.52 3.09 3.4 3.09 1.85 0 3.35-1.34 3.4-3.01V3.05a.9.9 0 0 0-.4-.85z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Desktop Index Links */}
          <ul className="hidden items-center gap-7 md:flex lg:gap-9">
            {artistConfig.navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`group relative flex items-center gap-1.5 py-1 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA] ${
                      isActive
                        ? "text-[#FFFFFF]"
                        : "text-[#B8CCE4] hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span
                      className={`text-[10px] transition-colors ${
                        isActive
                          ? "text-[#60A5FA]"
                          : "text-[#B8CCE4]/60 group-hover:text-[#60A5FA]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 -bottom-1 left-0 h-px bg-[#60A5FA]"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={openStory}
                className="border border-[#FFFFFF]/20 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#4389D5] hover:text-[#4389D5] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#4389D5]"
              >
                Artist &amp; Milestones
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openGallery(0)}
                className="border border-[#FFFFFF]/20 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA]"
              >
                Gallery
              </button>
            </li>
          </ul>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-editorial-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 border border-[#FFFFFF]/20 px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#60A5FA] md:hidden"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Editorial Overlay */}
      {menuOpen ? (
        <div
          id="mobile-editorial-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#071428]/98 px-6 pt-24 pb-10 backdrop-blur-lg md:hidden"
        >
          <div className="border-t border-[#FFFFFF]/12 pt-6">
            <p className="mb-6 font-mono text-[10px] tracking-[0.2em] text-[#B8CCE4] uppercase">
              INDEX — {artistConfig.identity.uppercaseName}
            </p>
            <ul className="flex flex-col divide-y divide-[#FFFFFF]/10 border-y border-[#FFFFFF]/10">
              {artistConfig.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="flex items-baseline justify-between py-4 transition-colors"
                    >
                      <span
                        className={`font-serif text-4xl tracking-[-0.02em] ${
                          isActive ? "text-[#60A5FA] italic" : "text-[#FFFFFF]"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-xs tracking-[0.2em] text-[#B8CCE4]">
                        {item.index}
                      </span>
                    </a>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openStory();
                  }}
                  className="flex w-full items-baseline justify-between py-4 text-left transition-colors"
                >
                  <span className="font-serif text-4xl tracking-[-0.02em] text-[#4389D5] italic">
                    Artist &amp; Milestones
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#B8CCE4]">
                    BIO
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openGallery(0);
                  }}
                  className="flex w-full items-baseline justify-between py-4 text-left transition-colors"
                >
                  <span className="font-serif text-4xl tracking-[-0.02em] text-[#60A5FA] italic">
                    Gallery
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#B8CCE4]">
                    18 PHOTOS
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#B8CCE4] uppercase">
            <span>{artistConfig.identity.independentLabel}</span>
            <span className="text-[#FFFFFF]/70">
              {artistConfig.identity.genre} — {artistConfig.release.title}
            </span>
          </div>
        </div>
      ) : null}
    </>
  );
}
