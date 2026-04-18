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
    logoPath:
      "https://res.cloudinary.com/dyslyp0if/image/upload/v1776341827/pitara_logo_oyr31i.png",
    foundedYear: 2018,
    locale: "en_IN",
    baseUrl: "https://pitarafilmz.com",
  },

  /** Home + inner pages hero / showreel */
  media: {
    showreelUrl: "/Showreel-c.mp4",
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
      "Pitara Filmz is a full-service video production studio based in Jabalpur, M.P, India. We craft commercials, corporate films, documentaries, and music videos that move people.",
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

  btsTabs: ["videos", "images", "reels"] as const,

  workFilters: [
    "All",
    "Devotional",
    "Music Vidoes",
    "Concerts",
    "Events",
    "Commercial",
  ] as const,

  workItems: [
    {
      id: "w1",
      title: "Aaya Na Woh",
      client: "Deepanshi Nagar",
      category: "Music Video",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776331781/1._Aaya_Na_Woh_dcqyax.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776331861/1._Aaya_Na_Woh_lkdfcp.mp4",
      tags: ["Romantic", "POP"],
    },
    {
      id: "w2",
      title: "Brand Film",
      client: "Client Name",
      category: "Commercial",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776331867/2._SOHNEYA_hmx6fd.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776331933/2._SOHNEYA_alqhwz.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w3",
      title: "Corporate Story",
      client: "Client Name",
      category: "Corporate",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776331869/3._Rootho_Na_Aise_med6fr.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776331913/3._Rootho_Na_Aise_aljtts.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w4",
      title: "Wedding Highlights",
      client: "Client Name",
      category: "Wedding",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776331869/4._Without_you_-_HT_utx7en.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776331909/4._Without_you_-_HT_vp7qey.mp4",
      tags: ["Events"],
    },
    {
      id: "w5",
      title: "Documentary Short",
      client: "Client Name",
      category: "Documentary",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776331940/5._Ladli_Kishori_rijebk.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776332025/5._Ladli_Kishori_d2zbdd.mp4",
      tags: ["Devotional"],
    },
    {
      id: "w6",
      title: "Product Launch",
      client: "Client Name",
      category: "Film",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776331941/6._Hareya_woe4nk.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776332003/6._Hareya_xttur2.mp4",
      tags: ["Commercial", "POP"],
    },
    {
      id: "w7",
      title: "Aaya Na Woh",
      client: "Deepanshi Nagar",
      category: "Music Video",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334644/7._Hairatein_euewkq.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776334677/7._Hairatein_oweqva.mp4",
      tags: ["Romantic", "POP"],
    },
    {
      id: "w8",
      title: "Brand Film",
      client: "Client Name",
      category: "Commercial",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776338375/8._Wajah_ervovr.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776337814/8._Wajah_viydfb.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w9",
      title: "Corporate Story",
      client: "Client Name",
      category: "Corporate",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334683/9._Ram_Aayo_Re_wye8uu.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776334746/9._Ram_Aayo_Re_fpobzt.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w10",
      title: "Wedding Highlights",
      client: "Client Name",
      category: "Wedding",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776338165/10.Paatan_Thi_Patola_pnmf0j.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776338160/10.Paatan_Thi_Patola_a9smzh.mp4",
      tags: ["Events"],
    },
    {
      id: "w11",
      title: "Documentary Short",
      client: "Client Name",
      category: "Documentary",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334686/11._Mita_Do_uf8zce.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776334740/11._Mita_Do_nwdgdc.mp4",
      tags: ["Devotional"],
    },
    {
      id: "w12",
      title: "Product Launch",
      client: "Client Name",
      category: "Film",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334753/12._Soo_Jaana_w8nfg7.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776337298/12._Soo_Jaana_qmhvqm.mp4",
      tags: ["Commercial", "POP"],
    },
    {
      id: "w13",
      title: "Aaya Na Woh",
      client: "Deepanshi Nagar",
      category: "Music Video",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334755/13._Lagi_Preet_Kanha_ivtuqd.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776334827/13._Lagi_Preet_Kanha_r7joaj.mp4",
      tags: ["Romantic", "POP"],
    },
    {
      id: "w14",
      title: "Brand Film",
      client: "Client Name",
      category: "Commercial",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334757/14._Yaadan_Teriyaan_gcs1c6.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776334821/14._Yaadan_Teriyaan_upce8w.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w15",
      title: "Corporate Story",
      client: "Client Name",
      category: "Corporate",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334760/15._Namami_Devi_Narmade_tnu2lq.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776334831/15._Namami_Devi_Narmade_rkxnig.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w16",
      title: "Wedding Highlights",
      client: "Client Name",
      category: "Wedding",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776334761/16._Kahe_Bana_Batiya_lup6gp.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776337215/16._Kahe_Bana_Batiya_ebc4bh.mp4",
      tags: ["Events"],
    },
    {
      id: "w17",
      title: "Documentary Short",
      client: "Client Name",
      category: "Documentary",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776338938/17._Roshni_rmvtev.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776338969/17._Roshni_nnkhxm.mp4",
      tags: ["Devotional"],
    },
    {
      id: "w18",
      title: "Product Launch",
      client: "Client Name",
      category: "Film",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776338974/18._Tu_Jo_Mila_ny8na6.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776339016/18._Tu_Jo_Mila_n4fsmz.mp4",
      tags: ["Commercial", "POP"],
    },
    {
      id: "w19",
      title: "Aaya Na Woh",
      client: "Deepanshi Nagar",
      category: "Music Video",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776339382/19._Ye_Jaadu_woxzzx.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776339424/19._Ye_Jaadu_mjs709.mp4",
      tags: ["Romantic", "POP"],
    },
    {
      id: "w20",
      title: "Brand Film",
      client: "Client Name",
      category: "Commercial",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776339430/20._Chori_Se_Chupke_se_pbvznz.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776339482/20._Chori_Se_Chupke_se_j8rnuq.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w21",
      title: "Corporate Story",
      client: "Client Name",
      category: "Corporate",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776339610/21._Naina_Kamaal_ycfdqr.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776339676/21._Naina_Kamaal_evwkpt.mp4",
      tags: ["Commercial"],
    },
    {
      id: "w22",
      title: "Wedding Highlights",
      client: "Client Name",
      category: "Wedding",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776339682/22._Ghar_Aaja_om44qr.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776339783/22._Ghar_Aaja_udb3bn.mp4",
      tags: ["Events"],
    },
    {
      id: "w23",
      title: "Documentary Short",
      client: "Client Name",
      category: "Documentary",
      thumbnail:
        "https://res.cloudinary.com/dyslyp0if/image/upload/v1776339683/23_ptcz1q.jpg",
      videoUrl:
        "https://res.cloudinary.com/dyslyp0if/video/upload/v1776339754/23_je57sb.mp4",
      tags: ["Devotional"],
    },
  ] satisfies WorkItem[],

  btsItems: [
    // ── VIDEOS (16:9) ──────────────────────────────────
    {
      id: "b1",
      type: "video" as const,
      title: "Golden hour setup",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776343416/Video_oc5f2j.png",
      videoUrl: "https://res.cloudinary.com/dyslyp0if/video/upload/v1776342955/Chanderi_high_bitrate_-_dhd2wi.mp4",
      projectRef: "Aaya Na Woh",
      categoryId: "lighting",
    },
    {
      id: "b2",
      type: "video" as const,
      title: "Steadicam pass",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776409861/ladli-bts_gmhzkl.png",
      videoUrl: "https://res.cloudinary.com/dyslyp0if/video/upload/v1776409741/Laadli_kishori_bts_apumbq.mp4",
      projectRef: "Brand Film",
      categoryId: "camera",
    },
    {
      id: "b3",
      type: "video" as const,
      title: "Director monitor",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776343416/Video_oc5f2j.png",
      videoUrl: "https://res.cloudinary.com/dyslyp0if/video/upload/v1776342955/Chanderi_high_bitrate_-_dhd2wi.mp4",
      projectRef: "Corporate Story",
      categoryId: "on-set",
    },

    // ── IMAGES (natural aspect ratio — vertical or horizontal) ─────────
    {
      id: "b10",
      type: "image" as const,
      title: "Set walk",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776342961/bts_hx48st.png",
      videoUrl: "",
      projectRef: "Brand Film",
      categoryId: "on-set",
    },
    {
      id: "b11",
      type: "image" as const,
      title: "Light meter reading",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776342961/bts_hx48st.png",
      videoUrl: "",
      projectRef: "Documentary",
      categoryId: "lighting",
    },
    {
      id: "b12",
      type: "image" as const,
      title: "Crew huddle",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776342961/bts_hx48st.png",
      videoUrl: "",
      projectRef: "Wedding Highlights",
      categoryId: "behind-camera",
    },

    // ── REELS (9:16 portrait) ──────────────────────────────────────────
    {
      id: "b4",
      type: "reel" as const,
      title: "Color session",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776343291/videoframe_1116_vhwtzx.png",
      videoUrl: "https://res.cloudinary.com/dyslyp0if/video/upload/v1776342708/HT_Without_you_bts_chslda.mp4",
      projectRef: "Documentary Short",
      categoryId: "post",
    },
    {
      id: "b5",
      type: "reel" as const,
      title: "Crew huddle reel",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776343291/videoframe_1116_vhwtzx.png",
      videoUrl: "https://res.cloudinary.com/dyslyp0if/video/upload/v1776342708/HT_Without_you_bts_chslda.mp4",
      projectRef: "Wedding Highlights",
      categoryId: "behind-camera",
    },
    {
      id: "b6",
      type: "reel" as const,
      title: "Lens check reel",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776343291/videoframe_1116_vhwtzx.png",
      videoUrl: "https://res.cloudinary.com/dyslyp0if/video/upload/v1776342708/HT_Without_you_bts_chslda.mp4",
      projectRef: "Product Launch",
      categoryId: "camera",
    },
    {
      id: "b16",
      type: "reel" as const,
      title: "Pre-roll lighting",
      thumbnail: "https://res.cloudinary.com/dyslyp0if/image/upload/v1776343291/videoframe_1116_vhwtzx.png",
      videoUrl: "https://res.cloudinary.com/dyslyp0if/video/upload/v1776342708/HT_Without_you_bts_chslda.mp4",
      projectRef: "Brand Film",
      categoryId: "lighting",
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
    { year: "2018", label: "Founded in Jabalpur, M.P" },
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
