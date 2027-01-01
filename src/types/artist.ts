export type PhotoCategory = "editorial" | "live" | "portraits" | "backstage";

export interface ArchivePhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: PhotoCategory;
  width: number;
  height: number;
  /** Natural or cropped container ratio class matching the frame */
  aspectClass: string;
  /** Editorial grid placement used when displaying the full "All" archive spread */
  gridClass: string;
  /** Focal point for object-cover rendering */
  objectPosition: string;
  /** True when the source JPEG contains top/bottom cinema letterbox bars */
  hasBakedLetterbox?: boolean;
}

export interface PlatformLink {
  id: string;
  label: string;
  category: "streaming" | "video" | "social" | "contact";
  /** Leave null until official artist URL is supplied */
  url: string | null;
  /** Optional email address for booking/inquiries when available */
  email?: string | null;
  handleOrNote: string;
  statusLabel: string;
}

export interface LiveSession {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  posterSrc: string;
  posterAlt: string;
  posterAspectClass: string;
  posterObjectPosition: string;
  /** Local video path inside /public/videos/ once supplied */
  videoSrc: string | null;
  /** External embed URL (e.g. YouTube/Vimeo embed) once supplied */
  embedUrl: string | null;
  metadata: {
    sessionType: string;
    instrumentation: string;
    venuePlaceholder: string;
    durationLabel: string;
  };
}

export interface TrackItem {
  number: string;
  title: string;
  featured: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  detail: string;
}

export interface ExtendedStoryNote {
  id: string;
  label: string;
  heading: string;
  body: string;
}

export interface ArtistConfig {
  identity: {
    name: string;
    uppercaseName: string;
    independentLabel: string;
    genre: string;
    tagline: string;
    footerSignOff: string;
    copyrightYear: number;
    siteDescription: string;
  };
  navigation: Array<{
    id: string;
    index: string;
    label: string;
    href: string;
  }>;
  hero: {
    desktopImage: string;
    desktopImageAlt: string;
    desktopObjectPosition: string;
    mobileImage: string;
    mobileImageAlt: string;
    mobileObjectPosition: string;
    headline: string;
    scrollLabel: string;
  };
  release: {
    sectionIndex: string;
    sectionLabel: string;
    title: string;
    format: string;
    catalogueCode: string;
    releaseDate: string;
    status: string;
    /** Drop-in 1:1 path (e.g. "/photos/oduvil-cover.jpg") once artwork is supplied */
    coverImage: string | null;
    coverAlt: string;
    primaryListenUrl: string | null;
    primaryCtaLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    tracklistLabel: string;
    tracklistNote: string;
    tracks: TrackItem[];
    artworkPendingNote: string;
    platforms: PlatformLink[];
  };
  story: {
    sectionIndex: string;
    sectionLabel: string;
    realName: string;
    origin: string;
    imprint: string;
    pressMentions: string[];
    milestones: TimelineMilestone[];
    portraitPrimary: {
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    };
    portraitSecondary: {
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    };
    introStatement: string;
    bioStatusLabel: string;
    biographyParagraphs: string[];
    extendedToggleLabel: string;
    extendedNotes: ExtendedStoryNote[];
  };
  archive: {
    sectionIndex: string;
    sectionLabel: string;
    headingLead: string;
    headingAccent: string;
    introNote: string;
    photos: ArchivePhoto[];
  };
  live: {
    sectionIndex: string;
    sectionLabel: string;
    headingLead: string;
    headingAccent: string;
    introNote: string;
    sessions: LiveSession[];
    supportingFrames: {
      stagePortrait: {
        src: string;
        alt: string;
        caption: string;
        width: number;
        height: number;
      };
      backstageStill: {
        src: string;
        alt: string;
        caption: string;
        width: number;
        height: number;
      };
    };
    performanceMetadata: Array<{
      label: string;
      value: string;
    }>;
  };
  connect: {
    sectionIndex: string;
    sectionLabel: string;
    headingLead: string;
    headingAccent: string;
    introNote: string;
    backdropImage: string;
    backdropAlt: string;
    channels: PlatformLink[];
  };
}
