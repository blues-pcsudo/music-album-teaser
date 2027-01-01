"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { artistConfig } from "@/config/artist";
import { Lightbox } from "@/components/ui/Lightbox";

interface GalleryContextValue {
  openGallery: (startIndex?: number) => void;
  closeGallery: () => void;
}

const GalleryContext = createContext<GalleryContextValue>({
  openGallery: () => {},
  closeGallery: () => {},
});

export function useGallery() {
  return useContext(GalleryContext);
}

export function GalleryProvider({ children }: { children: ReactNode }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openGallery = useCallback((startIndex = 0) => {
    setLightboxIndex(startIndex);
  }, []);

  const closeGallery = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <GalleryContext.Provider value={{ openGallery, closeGallery }}>
      {children}
      <Lightbox
        photos={artistConfig.archive.photos}
        currentIndex={lightboxIndex}
        onClose={closeGallery}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />
    </GalleryContext.Provider>
  );
}
