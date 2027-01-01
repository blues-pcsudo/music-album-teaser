import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
import { artistConfig } from "@/config/artist";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { GalleryProvider } from "@/components/providers/GalleryProvider";
import { ArtistModalProvider } from "@/components/providers/ArtistModalProvider";
import { FilmGrain } from "@/components/ui/FilmGrain";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: artistConfig.identity.name,
  description: artistConfig.identity.siteDescription,
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  keywords: [
    "Pina Colada Blues",
    "ODUVIL",
    "Indie Alternative Artist",
    "Independent Musician",
    "Live Keyboard Performance",
  ],
  openGraph: {
    title: `${artistConfig.identity.name} — ${artistConfig.identity.tagline}`,
    description: artistConfig.identity.siteDescription,
    type: "website",
    images: [
      {
        url: artistConfig.hero.desktopImage,
        width: 1280,
        height: 1280,
        alt: artistConfig.hero.desktopImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${artistConfig.identity.name} — ${artistConfig.release.title}`,
    description: artistConfig.identity.siteDescription,
    images: [artistConfig.hero.desktopImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#071428",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#071428] text-white antialiased">
        <SmoothScrollProvider>
          <GalleryProvider>
            <ArtistModalProvider>
              <FilmGrain />
              {children}
            </ArtistModalProvider>
          </GalleryProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
