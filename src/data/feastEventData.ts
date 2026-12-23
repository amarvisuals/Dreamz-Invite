import { FeastEventConfig } from './feastEventData.types';

/**
 * CENTRALIZED EVENT CONFIGURATION — DREAMZ COMPUTER INSTITUTE GRAND FEAST
 * ---------------------------------------------------------------------------
 * All details extracted directly from the event poster:
 * - Dreamz Computer Institute (Learn • Practice • Grow)
 * - 10 Year Celebration (ESTD 2016)
 * - Grand Feast Celebration · 27th December 2026
 * - Stage Program with Music, Dance & Fun
 * - Special Starters, Signature Rice & Delicious Main Course
 * - Entry Fee: ₹250/-
 * - Niranjan Sir Gifted You: Amul Con Icecream
 */
export const feastEventData: FeastEventConfig = {
  meta: {
    siteTitle: 'Dreamz Computer Institute · Grand Feast Celebration · 27th Dec 2026',
    siteDescription:
      '10 Year Celebration (ESTD 2016) — Grand Feast Celebration, Stage Program with Music, Dance & Fun, and Niranjan Sir’s Amul Con Icecream Surprise on 27th December 2026.',
    eventDateIso: '2026-12-27T12:30:00+05:30',
    timezone: 'Asia/Kolkata',
  },
  institute: {
    name: 'DREAMZ COMPUTER INSTITUTE',
    shortName: 'Dreamz',
    tagline: 'Learn • Practice • Grow',
    milestoneBadge: '10 YEAR CELEBRATION',
    estdBadge: 'ESTD 2016',
  },
  cover: {
    eyebrow: '10 Year Celebration · ESTD 2016',
    eventHeadline: 'Grand Feast Celebration',
    dateDisplay: '27th December 2026',
    entryFeeBadge: 'Entry Fee ₹250/-',
    ctaLabel: 'Open Party Invitation',
    backdropImage: '/images/stage-hero-backdrop.webp',
  },
  hero: {
    subtitle: 'Ten Years of Learning, Friendship & Unforgettable Campus Memories',
    dateLabel: 'Sunday · 27th December 2026',
    entryFeeLabel: 'Entry Fee: ₹250/-',
    venueLine: 'Dreamz Computer Institute Campus & Celebration Hall',
    stageBackdropImage: '/images/stage-hero-backdrop.webp',
  },
  milestone: {
    heading: '10 Glorious Years Since 2016',
    subline: 'From First Keystrokes to Shared Feasts & Lifelong Bonds',
    storyParagraph:
      'A decade of Dreamz Computer Institute deserves a celebration as vibrant as our students and mentors. Join us for an electric afternoon of live music, dance, laughter, a royal multi-course feast, and a special sweet surprise gifted by Niranjan Sir!',
    countdownTitle: 'Party Curtain Rises In',
  },
  stageProgram: {
    eyebrow: 'Live Entertainment',
    heading: 'Stage Program with Music, Dance & Fun',
    subtext: 'Spotlights on, mic ready — step up and celebrate with your batchmates.',
    acts: [
      {
        id: 'act-music',
        title: 'Live Music & Singing',
        subtitle: 'Acoustic, Solo & Group Anthems',
        description: 'Stage mic open for student vocalists, guitar sets, and crowd sing-alongs.',
        tag: 'Main Stage',
        icon: 'mic',
      },
      {
        id: 'act-dance',
        title: 'Dance Performances',
        subtitle: 'High-Energy Batch Showcases',
        description: 'Choreographed group medleys, freestyle battles, and celebratory stage lights.',
        tag: 'Spotlight',
        icon: 'music',
      },
      {
        id: 'act-fun',
        title: 'Games & Fun Hour',
        subtitle: 'Prizes, Comedy & 10-Year Trivia',
        description: 'Interactive stage games, rapid-fire memories, and applause for every batch.',
        tag: 'Crowd Favorite',
        icon: 'sparkles',
      },
    ],
  },
  feastMenu: {
    eyebrow: 'Royal Banquet Spread',
    heading: 'Grand Feast Menu',
    subtext: 'Every favorite from the poster — served hot and fresh for all attendees.',
    spreadImage: '/images/feast-biryani-spread.webp',
    items: [
      // Special Starters (replace images anytime in public/images/dishes/*.webp)
      {
        id: 'gupchup',
        name: 'Special Gupchup',
        category: 'starters',
        diet: 'veg',
        highlight: true,
        note: 'Crispy puris with tangy spiced mint-tamarind water',
        image: '/images/dishes/gupchup.webp',
      },
      {
        id: 'manchurian',
        name: 'Manchurian',
        category: 'starters',
        diet: 'veg',
        highlight: true,
        note: 'Crispy wok-tossed dumplings in rich garlic-soy glaze',
        image: '/images/dishes/manchurian.webp',
      },
      // Featured Rice
      {
        id: 'veg-biryani',
        name: 'Veg Biryani',
        category: 'rice',
        diet: 'veg',
        highlight: true,
        note: 'Fragrant saffron basmati layered with garden vegetables',
        image: '/images/dishes/veg-biryani.webp',
      },
      {
        id: 'rice',
        name: 'Steamed Rice',
        category: 'rice',
        diet: 'veg',
        note: 'Fluffy aromatic long-grain rice',
        image: '/images/dishes/rice.webp',
      },
      // Delicious Main Course
      {
        id: 'biryani',
        name: 'Veg Dum Biryani',
        category: 'mains',
        diet: 'veg',
        highlight: true,
        note: 'Slow-cooked royal aromatic vegetable dum biryani with saffron & spices',
        image: '/images/dishes/veg-biryani.webp',
      },
      {
        id: 'chilli-chicken',
        name: 'Chilli Chicken',
        category: 'mains',
        diet: 'non-veg',
        highlight: true,
        note: 'Fiery Indo-Chinese glazed chicken with bell peppers',
        image: '/images/dishes/chilli-chicken.webp',
      },
      {
        id: 'mushroom-chilli',
        name: 'Mushroom Chilli',
        category: 'mains',
        diet: 'veg',
        note: 'Crisp button mushrooms tossed in smoky chilli sauce',
        image: '/images/dishes/mushroom-chilli.webp',
      },
      {
        id: 'kashmiri-aloo',
        name: 'Kashmiri Aloo',
        category: 'mains',
        diet: 'veg',
        note: 'Velvety spiced baby potatoes in rich aromatic gravy',
        image: '/images/dishes/kashmiri-aloo.webp',
      },
      {
        id: 'salad',
        name: 'Fresh Salad',
        category: 'mains',
        diet: 'veg',
        note: 'Crisp garden cucumber, carrot, onion & lemon',
        image: '/images/dishes/salad.webp',
      },
      {
        id: 'papad',
        name: 'Roasted Papad',
        category: 'mains',
        diet: 'veg',
        note: 'Golden crisp traditional accompaniment',
        image: '/images/dishes/papad.webp',
      },
    ],
  },
  specialGift: {
    eyebrow: 'Sweet Celebration Highlight',
    presenterLine: 'NIRANJAN SIR GIFTED YOU',
    giftName: 'Amul Con Icecream',
    subnote: 'A heartfelt sweet treat for every student & guest celebrating 10 years of Dreamz!',
    ctaReveal: 'Unwrap Niranjan Sir’s Gift',
    image: '/images/icecream-gift-surprise.webp',
  },
  memories: {
    eyebrow: 'Past Celebrations & Batch Moments',
    heading: 'Institute Memories Gallery',
    note: 'Preview gallery — replace any image in public/images/memories-*.webp with your real past-year student & group photos anytime.',
    photos: [
      {
        id: 'mem-1',
        src: '/images/campus-memories-1.webp',
        alt: 'Students celebrating together on the Dreamz celebration stage',
        caption: 'Stage Lights, Music & Smiles',
        badge: 'Stage Memories',
      },
      {
        id: 'mem-2',
        src: '/images/campus-memories-2.webp',
        alt: 'Batchmates laughing together around the celebration feast table',
        caption: 'Friends, Batchmates & Feast Fun',
        badge: 'Group Feast',
      },
      {
        id: 'mem-3',
        src: '/images/feast-biryani-spread.webp',
        alt: 'Royal banquet table spread with biryani, starters, and sides',
        caption: 'Grand Feast Banquet Spread',
        badge: 'Feast Table',
      },
      {
        id: 'mem-4',
        src: '/images/icecream-gift-surprise.webp',
        alt: 'Wrapped celebration gifts and triple-scoop ice cream surprise',
        caption: 'Sweet Gift Treat From Niranjan Sir',
        badge: 'Sweet Treat',
      },
    ],
  },
  passRsvp: {
    eyebrow: 'Confirm Your Seat',
    heading: 'Reserve Your Celebration Pass',
    entryFeeDisplay: '₹250/-',
    venueName: 'Dreamz Computer Institute Campus',
    venueAddress: 'Main Campus Celebration Courtyard (Update exact street address in feastEventData.ts)',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dreamz+Computer+Institute',
    whatsappNumber: '919778574594',
    maxPasses: 5,
  },
  music: {
    trackTitle: 'Theri — Celebration BGM',
    audioSrc: '/audio/theri-bus-love-bgm.mp4',
    defaultVolume: 0.55,
    enableSfx: true,
  },
};
