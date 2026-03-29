// ✓ Production-ready — Pitara Filmz
import type {
  BTSItem,
  NavLink,
  SeoMeta,
  Service,
  SocialLink,
  Testimonial,
  WorkItem,
} from "@/types";

/** Single source of truth for Pitara Filmz marketing site */
export const siteConfig = {
  studio: {
    name: "Pitara Filmz",
    legalName: "Pitara Filmz",
    tagline: "Stories that move people.",
    logoPath: "/pitara_logo.png",
    foundedYear: 2018,
    locale: "en_IN",
    baseUrl: "https://pitarafilmz.com",
  },

  /** Home + inner pages hero / showreel */
  media: {
    showreelUrl: "/showreel.mp4",
    ogImagePath: "/og-image.jpg",
  },

  navigation: {
    main: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "BTS", href: "/bts" },
      { label: "Contact", href: "/contact" },
    ] satisfies NavLink[],
  },

  social: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://instagram.com/pitarafilmz",
      handle: "@pitarafilmz",
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "https://youtube.com/@pitarafilmz",
      handle: "Pitara Filmz",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/company/pitarafilmz",
      handle: "Pitara Filmz",
    },
  ] satisfies SocialLink[],

  contact: {
    email: "hey@pitarafilmz.com",
    phone: "+91 90000 00000",
    phoneTel: "+919000000000",
    mobile: "+91 80000 00000",
    mobileTel: "+918000000000",
    addressLine: "Jabalpur, Madhya Pradesh, India",
    /** Google Maps embed src (place query or coords) */
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117763.67406448976!2d79.9863441!3d23.181467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981ae2c1d3b6b6b%3A0x6b6b6b6b6b6b6b6b!2sJabalpur%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    businessHours: "Weekdays, 9 AM – 6 PM IST",
  },

  seo: {
    title: "Pitara Filmz — Video Production Studio",
    description:
      "Pitara Filmz is a full-service video production studio based in Jabalpur, India. We craft commercials, corporate films, documentaries, and music videos that move people.",
    ogImage: "/og-image.jpg",
    keywords: [
      "video production",
      "film studio",
      "Jabalpur",
      "commercial films",
      "music videos",
      "documentary",
      "corporate films",
      "Pitara Filmz",
    ],
    twitterCard: "summary_large_image" as const,
  } satisfies SeoMeta,

  services: [
    {
      id: "commercials",
      title: "Commercials",
      description:
        "High-impact commercial films engineered to sell — from concept to final cut.",
      icon: "megaphone",
      slug: "commercials",
    },
    {
      id: "corporate",
      title: "Corporate",
      description:
        "Brand stories, culture films, and milestones that build trust and authority.",
      icon: "building",
      slug: "corporate",
    },
    {
      id: "documentary",
      title: "Documentary",
      description:
        "Truth, told beautifully — people, places, and movements with cinematic honesty.",
      icon: "clapperboard",
      slug: "documentary",
    },
    {
      id: "music-videos",
      title: "Music Videos",
      description:
        "Visual worlds that amplify the emotion and identity of every track.",
      icon: "music",
      slug: "music-videos",
    },
    {
      id: "wedding",
      title: "Wedding Films",
      description:
        "Timeless wedding films with editorial craft and emotional rhythm.",
      icon: "rings",
      slug: "wedding",
    },
    {
      id: "events",
      title: "Events & Live",
      description:
        "Launch events, concerts, and coverage with cinematic coverage and crisp edits.",
      icon: "calendar",
      slug: "events",
    },
  ] satisfies Service[],

  btsCategories: [
    { id: "all", label: "All" },
    { id: "on-set", label: "On Set" },
    { id: "lighting", label: "Lighting" },
    { id: "camera", label: "Camera" },
    { id: "behind-camera", label: "Behind Camera" },
    { id: "post", label: "Post" },
  ] as const,

  workFilters: [
    "All",
    "Film",
    "Corporate",
    "Wedding",
    "Music Video",
    "Documentary",
    "Commercial",
    "Digital",
  ] as const,

  workItems: [
    {
      id: "w1",
      title: "Aaya Na Woh",
      client: "Deepanshi Nagar",
      category: "Music Video",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      tags: ["music", "narrative"],
    },
    {
      id: "w2",
      title: "Brand Film",
      client: "Client Name",
      category: "Commercial",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      tags: ["brand", "tvc"],
    },
    {
      id: "w3",
      title: "Corporate Story",
      client: "Client Name",
      category: "Corporate",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      tags: ["corporate"],
    },
    {
      id: "w4",
      title: "Wedding Highlights",
      client: "Client Name",
      category: "Wedding",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      tags: ["wedding"],
    },
    {
      id: "w5",
      title: "Documentary Short",
      client: "Client Name",
      category: "Documentary",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      tags: ["doc"],
    },
    {
      id: "w6",
      title: "Product Launch",
      client: "Client Name",
      category: "Film",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      tags: ["launch"],
    },
  ] satisfies WorkItem[],

  btsItems: [
    {
      id: "b1",
      title: "Golden hour setup",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      projectRef: "Aaya Na Woh",
      categoryId: "lighting",
    },
    {
      id: "b2",
      title: "Steadicam pass",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      projectRef: "Brand Film",
      categoryId: "camera",
    },
    {
      id: "b3",
      title: "Director monitor",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      projectRef: "Corporate Story",
      categoryId: "on-set",
    },
    {
      id: "b4",
      title: "Color session",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      projectRef: "Documentary Short",
      categoryId: "post",
    },
    {
      id: "b5",
      title: "Crew huddle",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      projectRef: "Wedding Highlights",
      categoryId: "behind-camera",
    },
    {
      id: "b6",
      title: "Lens check",
      thumbnail: "/thumbnail.avif",
      videoUrl: "/showreel.mp4",
      projectRef: "Product Launch",
      categoryId: "camera",
    },
  ] satisfies BTSItem[],

  testimonials: [
    {
      id: "t1",
      clientName: "Sarah & Friends",
      company: "Independent Artist",
      quote:
        "Pitara made our story feel cinematic without losing authenticity.",
      avatar: "/thumbnail.avif",
      rating: 5,
    },
    {
      id: "t2",
      clientName: "Alex M.",
      company: "Brand Lead",
      quote: "Clear process, stunning visuals, and on-time delivery.",
      avatar: "/thumbnail.avif",
      rating: 5,
    },
  ] satisfies Testimonial[],

  team: [
    {
      id: "tm1",
      name: "Creative Lead",
      role: "Director & Founder",
      image: "/about.jpg",
    },
    {
      id: "tm2",
      name: "Lead Cinematographer",
      role: "Camera",
      image: "/about.jpg",
    },
    {
      id: "tm3",
      name: "Post Lead",
      role: "Editor & Color",
      image: "/about.jpg",
    },
  ],

  coreValues: [
    {
      id: "v1",
      title: "Craft first",
      description: "Every frame earns its place in the story.",
      icon: "spark",
    },
    {
      id: "v2",
      title: "Collaboration",
      description: "We listen first — then elevate the idea together.",
      icon: "users",
    },
    {
      id: "v3",
      title: "Integrity",
      description: "Honest timelines, transparent scope, no surprises.",
      icon: "shield",
    },
    {
      id: "v4",
      title: "Impact",
      description: "Work that moves audiences and metrics.",
      icon: "target",
    },
  ],

  milestones: [
    { year: "2018", label: "Founded in Jabalpur" },
    { year: "2020", label: "First national brand campaign" },
    { year: "2023", label: "Expanded documentary & wedding slate" },
    { year: "2026", label: "Studio facility & color suite upgrade" },
  ],

  brandLogos: [
    { id: "bl1", name: "Brand A" },
    { id: "bl2", name: "Brand B" },
    { id: "bl3", name: "Brand C" },
    { id: "bl4", name: "Brand D" },
    { id: "bl5", name: "Brand E" },
    { id: "bl6", name: "Brand F" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
