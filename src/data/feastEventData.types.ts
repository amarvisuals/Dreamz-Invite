export interface MenuCategoryItem {
  id: string;
  name: string;
  category: 'starters' | 'rice' | 'mains';
  diet: 'veg' | 'non-veg';
  highlight?: boolean;
  note: string;
  image: string;
}

export interface StageActItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  icon: 'mic' | 'music' | 'sparkles';
}

export interface MemoryPhotoSlot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  badge: string;
}

export interface FeastEventConfig {
  meta: {
    siteTitle: string;
    siteDescription: string;
    eventDateIso: string;
    timezone: string;
  };
  institute: {
    name: string;
    shortName: string;
    tagline: string;
    milestoneBadge: string;
    estdBadge: string;
  };
  cover: {
    eyebrow: string;
    eventHeadline: string;
    dateDisplay: string;
    entryFeeBadge: string;
    ctaLabel: string;
    backdropImage: string;
  };
  hero: {
    subtitle: string;
    dateLabel: string;
    entryFeeLabel: string;
    venueLine: string;
    stageBackdropImage: string;
  };
  milestone: {
    heading: string;
    subline: string;
    storyParagraph: string;
    countdownTitle: string;
  };
  stageProgram: {
    eyebrow: string;
    heading: string;
    subtext: string;
    acts: StageActItem[];
  };
  feastMenu: {
    eyebrow: string;
    heading: string;
    subtext: string;
    spreadImage: string;
    items: MenuCategoryItem[];
  };
  specialGift: {
    eyebrow: string;
    presenterLine: string;
    giftName: string;
    subnote: string;
    ctaReveal: string;
    image: string;
  };
  memories: {
    eyebrow: string;
    heading: string;
    note: string;
    photos: MemoryPhotoSlot[];
  };
  passRsvp: {
    eyebrow: string;
    heading: string;
    entryFeeDisplay: string;
    venueName: string;
    venueAddress: string;
    googleMapsUrl: string;
    whatsappNumber: string;
    maxPasses: number;
  };
  music: {
    trackTitle: string;
    audioSrc: string;
    defaultVolume: number;
    enableSfx: boolean;
  };
}
