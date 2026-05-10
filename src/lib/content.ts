/**
 * Single source of truth for site copy.
 * Edit this file to update the entire site without touching components.
 *
 * Tone:
 *  - First person, humble, learning-still.
 *  - Not "I teach". I hold space. I sit alongside.
 *  - Not therapy. Coaching = clarity + action.
 */

export const SITE = {
  brand: "Savan Navalgi",
  brandShort: "with Savan",
  tagline: "Clarity · Awareness · 1:1 Coaching",
  hero: "I'm not a teacher.",
  heroAccent: "I hold space.",
  subtitle:
    "Vipassana practitioner of 7 years, engineer by trade, awareness coach. I sit alongside people who feel stuck or overthinking — and together we find your next clear step.",
  location: "Online · 1:1 · Worldwide",
  yearsPractice: "7+",
  yearsCoached: "6+",
  // Calendly placeholder — update with your real link.
  calendlyUrl: "https://calendly.com/your-handle/clarity-call",
  // The Insta CTA: DM "CLARITY" to book a Clarity Call.
  instagramHandle: "@savannavalgi",
  instagramName: "savan navalgi",
  instagramUrl: "https://www.instagram.com/savannavalgi/",
  instagramBio:
    "Vipassana practitioner · Awareness coach\nI hold space for clarity, not certainty.\nDM \"CLARITY\" to book →",
  whatsappNumber: "8762352136",
  whatsappDisplay: "+91 87623 52136",
  // wa.me/<intl number, no +> opens WhatsApp directly with optional prefilled text.
  whatsappUrl: "https://wa.me/918762352136",
  whatsappUrlDiscovery:
    "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20apply%20for%20the%203-month%201%3A1%20discovery%20call.",
  whatsappUrlClarity:
    "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20book%20a%20Clarity%20Call.",
  whatsappUrlGeneral:
    "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%20found%20you%20on%20the%20website%20\u2014",
  dmKeyword: "CLARITY",

  // The practice account — raw 2-hour Vipassana sits, daily-ish.
  practiceInstagramHandle: "@sitwithsavan",
  practiceInstagramName: "sit with savan",
  practiceInstagramUrl: "https://www.instagram.com/sitwithsavan/",
  practiceInstagramBio:
    "Daily 2-hour Vipassana sits, fast-tracked.\nNo edits. No commentary. Just the practice.",
};

/* -------------------------------------------------------------------------- */
/*                                   IMAGES                                   */
/* -------------------------------------------------------------------------- */

/**
 * One source of truth for every image on the site.
 * Drop matching files into /public/photos/ and they'll appear automatically.
 * Leave any path as `null` and the component falls back to a tasteful gradient.
 *
 * Suggested files (see /public/photos/README.md):
 *   /public/photos/savan-portrait.jpg     ← warm, candid, eye-line
 *   /public/photos/savan-meditating.jpg   ← any sitting / cushion shot
 *   /public/photos/savan-trek.jpg         ← Himalayas / mountains
 *   /public/photos/savan-stage.jpg        ← speaking / open mic
 *   /public/photos/savan-kurta.jpg        ← warm portrait, namaste vibe
 *   /public/photos/spaces/open-mic.jpg
 *   /public/photos/spaces/human-connections.jpg
 *   /public/photos/spaces/trek-connect.jpg
 */
export const IMAGES = {
  heroPortrait: "/photos/savan-portrait.jpg",
  heroPortraitAlt: "Savan Navalgi",

  // Story-arc photos. Beats reference these by path; if a file isn't on
  // disk yet the <img> onError fallback shows a soft gradient instead, so
  // the layout never breaks.
  storyStage: "/photos/savan-stage.jpg",                       // HPE Storage celebration 2020 (yellow shirt)
  storyMeditating: "/photos/savan-meditating.jpg",             // first Vipassana, March 2020
  storySurf: "/photos/savan-surf.jpg",                         // surfing, Mahabalipuram, 2017
  storySoloTravel: "/photos/savan-solo-travel.jpg",            // Gandikota / Grand Canyon of India, 2017
  storyKedarkanth: "/photos/savan-kedarkanth.jpg",             // Kedarkantha trek (group, not solo)
  storyKungfu: "/photos/savan-kungfu.jpg",                     // kung fu yellow belt grading
  storyDevilsCircuit: "/photos/savan-devils-circuit.jpg",      // Devil's Circuit obstacle race, 2019
  storyKayak: "/photos/savan-kayak.jpg",                       // whitewater kayaking, Kodencherry
  storyComedyAbhishek: "/photos/savan-comedy-abhishek.jpg",    // with Abhishek Upamanyu, 2020
  storyComedyBassi: "/photos/savan-comedy-bassi.jpg",          // with Anubhav Singh Bassi, 2019

  spaces: {
    openMic: "/photos/spaces/open-mic.jpg",
    humanConnections: "/photos/spaces/human-connections.jpg",
    trekConnect: "/photos/spaces/trek-connect.jpg",
  },
};

/**
 * VIDEO_EMBEDS — videos referenced from story beats.
 *
 * Each entry carries BOTH playback options so the UI layer can choose:
 *   - src:      locally-hosted MP4 in /public/videos/. Plays inline via a
 *               native <video> element. Cleanest visually (no IG chrome) but
 *               loses the IG engagement (likes / comments).
 *   - embedUrl: Instagram's official iframe embed URL. Gives the real IG
 *               player + engagement, but brings IG's profile-header + footer
 *               chrome inside the frame.
 *   - poster:   still frame in /public/photos/. Shown before play.
 *   - href:     canonical IG URL — used for "open on Instagram" caption links.
 */
export const VIDEO_EMBEDS = {
  // The day-100 milestone reel from the after-the-breakup running streak.
  // Streak is ongoing (160+ days at last update) — the reel itself stays
  // pinned to the 100-day mark since that's what's filmed in it.
  running100Days: {
    src: "/videos/running-100days.mp4",
    embedUrl: "https://www.instagram.com/reel/DVSus4ik5Cl/embed/",
    poster: "/photos/savan-running-poster.jpg",
    href: "https://www.instagram.com/reel/DVSus4ik5Cl/",
  },
};

/* -------------------------------------------------------------------------- */
/*                                 HERO STATS                                 */
/* -------------------------------------------------------------------------- */

export const HERO_BULLETS = [
  { value: SITE.yearsPractice, label: "Years sitting with myself" },
  { value: SITE.yearsCoached, label: "Years being coached" },
  { value: "1:1", label: "Always personal" },
];

/* -------------------------------------------------------------------------- */
/*                                  MY STORY                                  */
/* -------------------------------------------------------------------------- */

/**
 * STORY — the self-discovery arc that lands "why you can trust me to sit
 * with you". Each beat is dated so the timeline is concrete (not vague
 * "earlier / later" hand-waving). Beats can render as text-only, single
 * photo, 2-photo collage, 3-photo collage, or an embedded Instagram video.
 *
 * Schema for a beat:
 *   { year, title, body, images?: StoryImage[], video?: { embedUrl, href, caption } }
 *
 * StoryImage = { src, alt, caption, pending? }
 *  - images: []         → quiet "pause" beat (no photo)
 *  - images: [one]      → single figure
 *  - images: [a, b]     → 2-up collage (slight tilt)
 *  - images: [a, b, c]  → 3-up cascade collage
 *  - video: {...}       → inline IG reel embed (overrides images)
 */
export const STORY = {
  eyebrow: "My journey",
  heading: "How I got here",
  accent: "(and why I sit with people now)",

  beats: [
    {
      year: "Pre-2018",
      title: "The engineer who looked fine",
      body:
        "I had the resume, the job, the routine. From the outside the picture was sharp. From the inside — too many open tabs and not much clarity. I wasn't burnt out, just something quieter than that: productive, and quietly stuck. That low-grade ache is what set everything else in motion.",
      images: [
        {
          src: IMAGES.storyStage,
          alt: "Savan on stage at HPE Storage celebration 2020, yellow shirt and headset mic",
          caption: "On stage at HPE — looked fine on the outside",
        },
      ],
    },
    {
      year: "December 2018",
      title: "Meditation — the door",
      body:
        "I sat my first Vipassana retreat. Ten days of silence. The technique didn't fix me. It taught me to notice — to watch a thought without becoming it, to watch a sensation without running. I've been sitting daily since. Imperfect. Honest. The most useful thing I've ever picked up.",
      images: [
        {
          src: IMAGES.storyMeditating,
          alt: "Savan sitting in meditation on a floral cushion",
          caption: "Early in the daily practice",
        },
      ],
    },
    {
      year: "2017 – 2020",
      title: "Solo trips. Surfing. Mountains. Learning to be alone.",
      body:
        "Around the same time I started travelling alone — Karnataka coast for surf, Andhra for the Gandikota canyon. A year of being a beginner on purpose: surfing badly, sleeping in a stranger's couchsurfing home, standing in unfamiliar towns with no plan. Being alone stopped feeling lonely. It became the most useful tutorial in my own company I'd ever taken. Mountains stayed in the rotation too — Kedarkantha and others, in different shapes of company.",
      images: [
        {
          src: IMAGES.storySurf,
          alt: "Savan with a surfboard on Mahabalipuram beach",
          caption: "Mahabalipuram — first surf trip, 2017",
        },
        {
          src: IMAGES.storySoloTravel,
          alt: "Savan with two new friends sitting on rocks above Gandikota canyon",
          caption: "Gandikota — solo couchsurfing trip, 2017",
        },
        {
          src: IMAGES.storyKedarkanth,
          alt: "Savan at Kedarkantha peak, snowy Himalayan range behind",
          caption: "Kedarkantha trek",
        },
      ],
    },
    {
      year: "2017 – 2021",
      title: "Testing my edges — kung fu, obstacles, whitewater",
      body:
        "I went looking for the edges of what I thought my body could do. Kung fu — earned my yellow belt. Devil's Circuit — crawled through mud and over walls. Two days of training to earn the eligibility to whitewater-kayak a real river. None of this was content. It was me learning that stress is just unfamiliarity, and unfamiliarity is the one thing you can actually practise.",
      images: [
        {
          src: IMAGES.storyKungfu,
          alt: "Savan receiving his yellow-belt grading certificate from his kung fu master",
          caption: "Yellow-belt grading — kung fu",
        },
        {
          src: IMAGES.storyDevilsCircuit,
          alt: "Savan crawling through an obstacle at Devil's Circuit, Bangalore",
          caption: "Devil's Circuit, 2019",
        },
        {
          src: IMAGES.storyKayak,
          alt: "Savan whitewater-kayaking on a river in Kerala",
          caption: "Kodencherry — first river kayak",
        },
      ],
    },
    {
      year: "2020 – 2022",
      title: "Two years on the open mic",
      body:
        "I picked up stand-up. Two years of writing my own jokes, getting on small stages, bombing more than I'd like to admit, getting better. Met a few of my heroes — Abhishek Upamanyu, Anubhav Singh Bassi — at their shows. Comedy taught me what nothing else could: how to put my own honest words in front of strangers and stay standing.",
      images: [
        {
          src: IMAGES.storyComedyAbhishek,
          alt: "Savan with stand-up comedian Abhishek Upamanyu after a show",
          caption: "After Abhishek Upamanyu's show, Bangalore — 2020",
        },
        {
          src: IMAGES.storyComedyBassi,
          alt: "Savan with stand-up comedian Anubhav Singh Bassi after his show",
          caption: "With Anubhav Singh Bassi — 2019",
        },
      ],
    },
    {
      year: "All along",
      title: "The mentors who stayed",
      body:
        "Through all of this, I was being coached myself. Still am. They never fixed me. They asked the questions I was avoiding and waited while I found my own answers. I learned the most useful thing one human can give another: unhurried, non-judgmental attention.",
      images: [],
    },
    {
      year: "After the breakup · still going",
      title: "Day 100. Day 160. Still running.",
      body:
        "When my last relationship ended, I didn't dramatize it. I just started running. Day 100 came and went — that's the milestone in the reel below. I'm still on the streak: 160+ days now, ~70% consistency. Some mornings honest, some mornings just stubborn. Nothing about it is Instagram-tidy. But it's taught me — viscerally, with breath in my throat — that small, daily, ordinary discipline is the kindest form of self-repair.",
      // Polaroid-style card. Both `src` (MP4) and `embedUrl` (IG iframe) are
      // wired up so the UI layer can pick which player to mount on click.
      video: {
        src: VIDEO_EMBEDS.running100Days.src,
        embedUrl: VIDEO_EMBEDS.running100Days.embedUrl,
        poster: VIDEO_EMBEDS.running100Days.poster,
        href: VIDEO_EMBEDS.running100Days.href,
        posterAlt:
          "Savan running by a pool at night, Strava overlay showing 1.41 km at 6:04/km pace",
        caption: "From the day-100 milestone — the streak's still on.",
      },
    },
    {
      year: "This past year",
      title: "Open mics, on purpose — making rooms for others",
      body:
        "For the last year I've been hosting open mics — making a small, regular room where people can stand up, be honest, and be heard. It started as fun. It's become a quiet practice in expression: doing the slightly scary thing in public, before you feel ready, just to remind yourself you can.",
      images: [
        {
          src: IMAGES.spaces.openMic,
          alt: "Open Mic & Meetup poster — Savan holding a microphone",
          caption: "Open Mic & Meetup — Servira cafe, Koramangala",
        },
      ],
    },
    {
      year: "Now",
      title: "Practising in public, holding space in private",
      body:
        "I work from the Co-Active Coaching framework — studied closely, applied with twelve people so far, and reflected on with my own coach. But the real training has been seven years on the cushion, the runs, the surf, the open mics, the solo road. I post raw 2-hour Vipassana sits on @sitwithsavan to keep myself honest about the practice. And in private, I sit with people one-on-one — not as a guru, but as someone who's walked through the noise and learned how to listen at the speed of your actual thoughts.",
      images: [
        {
          src: IMAGES.heroPortrait,
          alt: "Savan smiling in an orange kurta",
          caption: "Now — practising in public, holding space in private",
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                            THIS IS NOT THERAPY                             */
/* -------------------------------------------------------------------------- */

export const NOT_THERAPY = {
  eyebrow: "Just so we're clear",
  heading: "This is not therapy.",
  body: "Therapy heals the past — and that work is sacred. Coaching, the work I do, moves you forward. We don't dig through old wounds. We meet what's alive in you now, clear the noise, and find the next honest step. If you need therapy, I'll happily refer you to one of the brilliant therapists I trust. If you need clarity and motion, you're in the right room.",
  pills: [
    { left: "Therapy", arrow: "→", right: "heals the past" },
    { left: "Coaching", arrow: "→", right: "moves you forward" },
    { left: "This space", arrow: "→", right: "clarity + action" },
  ],
};

/* -------------------------------------------------------------------------- */
/*                       CLARITY CALL — DEEP DIVE                             */
/* -------------------------------------------------------------------------- */

export const CLARITY_CALL = {
  eyebrow: "Inside the room",
  heading: "Clarity Call",
  accent: "Get unstuck. Take action.",
  hook: "45 minutes · 1:1 · ₹500 · Honest, unhurried",

  // Why this room exists.
  whyHeading: "Why this exists",
  whyBody: [
    "Sometimes your head is loud and the next step is just out of reach. What helps isn't more advice — it's one honest conversation with someone willing to listen at the speed of your actual thoughts.",
    "That's all this call is. 45 minutes for the noise to settle, and for the next clear step to show up — yours, not mine.",
  ],

  // The simple rhythm — 4 steps (subsumes old Process).
  rhythmHeading: "A simple rhythm",
  rhythmLead: "What actually happens in the 45 minutes:",
  rhythmSteps: [
    {
      n: "01",
      title: "Talk through your thoughts",
      body: "You speak the swirl out loud. I listen — without fixing, without rushing, without judgment.",
    },
    {
      n: "02",
      title: "Loosen the thought-loops",
      body: "We separate the real signal from the borrowed worry. The swirl starts to settle.",
    },
    {
      n: "03",
      title: "Understand your reality",
      body: "We name what's actually true for you, beneath the 'shoulds' and the strategy.",
    },
    {
      n: "04",
      title: "Prioritize what matters",
      body: "You leave with a focused direction, and one clear next step that feels right to you.",
    },
  ],

  // What you walk away with.
  outcomeHeading: "What you walk away with",
  outcomeLead:
    "No homework you'll resent. No script. Just the kind of clarity that's hard to manufacture alone.",
  outcomes: [
    "A clearer picture of what's actually going on for you",
    "The mental noise visibly quieter",
    "One specific next step you can take this week",
  ],

  // Pricing / logistics card.
  detailsHeading: "The details",
  details: [
    { label: "Duration", value: "45 minutes" },
    { label: "Format", value: "1:1 video call" },
    { label: "Investment", value: "₹500" },
  ],
  detailsPunchline:
    "₹500 is a small, real commitment so we both show up. If it's useful, we can talk about going deeper.",

  // Who it's FOR.
  forHeading: "This call is for you if",
  forList: [
    "Your head is loud and you can't tell what's true.",
    "You're spinning between options and over-thinking both.",
    "You're ready to name what's actually going on, out loud.",
  ],

  // Who it's NOT for.
  notForHeading: "This call is not for you if",
  notForList: [
    "You want someone to make the decision for you.",
    "You're looking for therapy — that's deeper, slower work.",
    "You're not willing to be a little uncomfortable for 45 minutes.",
  ],

  // Final CTA block.
  ctaHeading: "Ready for one honest conversation?",
  ctaBody:
    "Send a quick WhatsApp message — I'll reply personally with a couple of time slots and we'll lock one in. No forms, no funnel.",
  ctaPrimary: "Book on WhatsApp",
  ctaPrimaryHref:
    "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20book%20a%20Clarity%20Call.",
  ctaSecondary: 'Or DM "CLARITY" on Instagram',
  ctaSecondaryHref: "https://www.instagram.com/savannavalgi/",
};

/* -------------------------------------------------------------------------- */
/*                       3-MONTH 1:1 COACHING (deep-dive)                     */
/* -------------------------------------------------------------------------- */
/**
 * THREE_MONTH — full content for /coaching.
 *
 * Kept in the same shape as CLARITY_CALL and LEVEL_UP so the three
 * deep-dive components stay visually + structurally siblings.
 *
 * One section is unique to this offering: `discovery` — a softening
 * block that explains the free 30-min fit-call before applying. The
 * 3-month is the highest-stakes commitment on the site, so it needs an
 * explicit "no pitch, just a fit check" moment before the apply CTA.
 *
 * Voice rules followed (matching the rest of the site):
 *   - No guru language ("transformational journey", "unlock your soul").
 *   - No fake scarcity ("only 3 spots ever, apply now").
 *   - Concrete and grounded (12 weeks, 60-min weekly, free first call).
 *   - Honest exits ("if it's a no, we name it kindly").
 */
export const THREE_MONTH = {
  eyebrow: "The deepest work",
  heading: "3-Month 1:1 Coaching",
  accent: "Real change. Real rhythm. Real you.",
  hook: "12 weeks · weekly 1:1 · By application · Begins with a free 30-min call",

  whyHeading: "Why this exists",
  whyBody: [
    "A Clarity Call is one conversation for one decision. This is for when you sense the shift you need is bigger — your mind-set, your rhythm, the way you meet your own life.",
    "Three months is long enough for new patterns to actually settle in, and short enough to stay accountable to. We work weekly, in real conversation, until something fundamental moves.",
  ],

  rhythmHeading: "How three months actually unfolds",
  rhythmLead:
    "There's no curriculum. The shape comes from your life. The rhythm stays steady.",
  rhythmSteps: [
    {
      n: "01",
      title: "Weekly 60-min 1:1 session",
      body: "We meet on video, same slot each week. Honest conversation — no script, no homework you'll resent.",
    },
    {
      n: "02",
      title: "Between-session WhatsApp",
      body: "When something stirs mid-week — a hard moment, a clear insight, a stuck loop — message me. I read every one and respond.",
    },
    {
      n: "03",
      title: "Course-correct as we go",
      body: "Every few weeks we step back: what's actually shifting? What needs a different angle? We adjust together.",
    },
    {
      n: "04",
      title: "Real shifts, not theory",
      body: "By month three, you're not 'thinking about' the change. You're living it. The work has moved from your head into how you actually show up.",
    },
  ],

  outcomeHeading: "What you walk away with",
  outcomeLead:
    "Not a worksheet. Not a 5-step framework. Real internal shifts you'll carry forward — and the discipline to keep practising on your own.",
  outcomes: [
    "A clearer relationship with your own mind, in the moment",
    "Steadier rhythm in the parts of life that matter to you",
    "The capacity to navigate the next thing without me",
  ],

  detailsHeading: "The details",
  details: [
    { label: "Duration", value: "12 weeks" },
    { label: "Format", value: "Weekly 60-min 1:1 video" },
    { label: "Investment", value: "By application" },
  ],
  detailsPunchline:
    "We talk money on the discovery call. The number stays honest — and it stays yours to walk away from.",

  // Unique to THREE_MONTH — softens the "apply" step. Free, low-pressure
  // first call so visitors don't feel they're committing to anything by
  // reaching out.
  discoveryHeading: "Begins with a free 30-min discovery call",
  discoveryBody: [
    "Before either of us commits, we have one free call to see if this is the right fit. No pitch. No funnel. Just an honest conversation about where you are, what you're carrying, and whether three months with me would actually help.",
    "If it's a yes, we map the start. If it's a no — for either of us — we name it kindly and move on.",
  ],

  forHeading: "This is for you if",
  forList: [
    "You sense the change you need is bigger than one decision.",
    "You'll show up weekly, even on the weeks you'd rather not.",
    "You'd rather move slowly and honestly than fast and noisy.",
  ],

  notForHeading: "This is not for you if",
  notForList: [
    "You want someone to hand you a step-by-step plan.",
    "You're looking for therapy — that's a different, slower kind of work.",
    "You won't bring real questions, only theoretical ones.",
  ],

  ctaHeading: "Ready to begin with a discovery call?",
  ctaBody:
    "Send a quick WhatsApp message — tell me a sentence about what's pulling you here. I'll reply personally with a couple of free 30-min slots and we'll go from there.",
  ctaPrimary: "Tell me what's pulling you here",
  ctaPrimaryHref:
    "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20apply%20for%20the%203-month%201%3A1%20discovery%20call.",
  ctaSecondary: "Or DM me on Instagram",
  ctaSecondaryHref: "https://www.instagram.com/savannavalgi/",
};

/* -------------------------------------------------------------------------- */
/*                                 OFFERINGS                                  */
/* -------------------------------------------------------------------------- */

export const OFFERINGS = [
  {
    id: "clarity-call",
    badge: "Start here",
    name: "Clarity Call",
    tagline: "Get unstuck. Take action.",
    description:
      "A 1:1 conversation for when you're feeling stuck, confused or overthinking. We talk through it, settle the swirl, and find your next clear step — together.",
    duration: "45 minutes · 1:1",
    price: "₹500",
    priceSub: "",
    // Single-line "for whom" — answers the visitor's first scan-question.
    idealFor: "If you're at a fork, circling the same thought, or just need to think out loud with someone unhurried.",
    availability: "Only 3 slots per week",
    features: [
      "1:1 video session, 45 minutes",
      "A real, unhurried conversation",
      "We talk through your thoughts",
      "We loosen the thought-loops",
      "You walk away with one clear next step",
    ],
    ctaLabel: "Book on WhatsApp",
    ctaHref:
      "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20book%20a%20Clarity%20Call.",
    secondaryCtaLabel: "Read what's inside →",
    secondaryCtaHref: "/clarity-call",
    highlighted: true,
    status: "available", // available | coming_soon
    // TODO: drop your real Clarity Call deck images into public/clarity-call/
    // and reference them here as ["/clarity-call/01.jpg", ...]
    images: [],
  },
  {
    id: "level-up-21",
    badge: "Habits + group",
    name: "The 21-Day Level Up",
    tagline: "Build habits that actually stick.",
    description:
      "10 people. Daily accountability. Atomic Habits–based. Pick 1–2 habits, show up nightly at 9 PM for a 15-minute honest check-in, and do a weekend deep-dive together. Real commitment, real cohort, real change in 21 days.",
    duration: "21 days · group cohort",
    price: "₹3,000",
    priceSub: "one-time, for the full 21-day cohort",
    idealFor: "If you've tried building habits alone and want a small group on the same path.",
    availability: "Next cohort: June 1 · only 10 spots",
    features: [
      "Pick 1–2 habits you actually want",
      "Nightly 9 PM check-in (15 min, group)",
      "Weekend Atomic Habits deep-dive (1 hr)",
      "Some weekends — in-person meetups, coffee + walks",
      "Daily accountability with the cohort",
      "Direct access to me through the 21 days",
      "Limited to 10 serious people per cohort",
    ],
    ctaLabel: 'Comment "LEVEL UP" on Instagram',
    // Direct link to the pinned cohort announcement post — opens straight
    // to the comment thread so people land where they're meant to act.
    ctaHref: "https://www.instagram.com/p/DVYYYfsE32X/",
    secondaryCtaLabel: "Read what's inside →",
    secondaryCtaHref: "/level-up",
    highlighted: false,
    status: "available",
    images: [],
  },
  {
    id: "deep-coaching-3m",
    badge: "Deepest work",
    name: "3-Month 1:1 Coaching",
    tagline: "Real change. Real rhythm. Real you.",
    description:
      "For people ready for the deep work — a three-month 1:1 coaching container for honest mind-set and lifestyle transformation, rooted in awareness. We sit together every week, in real conversation, until something fundamental shifts.",
    duration: "3 months · weekly 1:1 sessions",
    price: "By application",
    priceSub: "Begins with a free 30-min discovery call",
    idealFor: "If you're ready for the deep work — mind-set and lifestyle, week after week, until something fundamental shifts.",
    availability: "I take only 3 clients at a time",
    features: [
      "Weekly 60-min 1:1 sessions",
      "Personal, real, no-script coaching",
      "Mind-set + lifestyle transformation",
      "Awareness-led, action-oriented",
      "WhatsApp support between sessions",
      "Begins with a free discovery call",
    ],
    ctaLabel: "Tell me what's pulling you here",
    ctaHref:
      "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20apply%20for%20the%203-month%201%3A1%20discovery%20call.",
    secondaryCtaLabel: "Read what's inside →",
    secondaryCtaHref: "/coaching",
    highlighted: false,
    status: "available",
    images: [],
  },
];

/* -------------------------------------------------------------------------- */
/*                        THE 21-DAY LEVEL UP — DEEP DIVE                     */
/* -------------------------------------------------------------------------- */

export const LEVEL_UP = {
  eyebrow: "Inside the cohort",
  heading: "The 21-Day Level Up",
  accent: "Build habits that actually stick.",
  hook: "10 people · Daily accountability · Atomic Habits–based · Led by Savan",

  // Why I'm doing this — Savan's first-person note (from the Insta carousel).
  whyHeading: "Why I'm doing this",
  whyBody: [
    "Breakups. Stress. Distractions. Life hits hard in your 20s and 30s.",
    "After my last breakup, I started running — still on the streak at 160+ days, ~70% consistency. That small, ordinary discipline quietly rebuilt confidence and steadiness from the inside out. Now I want to support 10 people who are serious about doing the same: pick 1–2 habits, show up daily, get them to actually stick.",
  ],

  // Habit menu — pick 1 or 2.
  habitsHeading: "Habits we can build",
  habitsLead: "You choose 1–2 habits — yours, not mine.",
  habits: [
    "Fix sleep timing",
    "Eat clean",
    "Run / swim / sport",
    "Meditate daily",
    "Read 10 pages",
    "Write — poetry / story / standup",
    "No phone first 30 mins",
    "Reduce screen time after 10 PM",
    "Any other habit you choose",
  ],

  // What we do every single day for 21 days.
  dailyHeading: "What we'll do (daily)",
  dailyLead: "For 21 days, every night at 9 PM:",
  dailySteps: [
    {
      n: "01",
      label: "Show up at 9 PM",
      sub: "15-min honest check-in",
    },
    {
      n: "02",
      label: "Say what you planned",
      sub: "your commitment for today",
    },
    {
      n: "03",
      label: "Say what you actually did",
      sub: "no excuses · just truth",
    },
    {
      n: "04",
      label: "One thing to improve tomorrow",
      sub: "a single, honest correction",
    },
  ],

  // Weekend deep-dives.
  weekendHeading: "Weekend structure",
  weekendLead: "Once a weekend, a 1-hour deep-dive into an Atomic Habits concept:",
  weekendModules: [
    "Identity-based habits",
    "Habit stacking",
    "Environment design",
    "Breaking bad habits",
    "Tracking & feedback loops",
  ],

  // In-person bonding — informal cohort meetups.
  // The deep-dive sharpens the practice; this softens the loneliness of
  // it. Some weekends the cohort gets out together so the streak stops
  // being a solo grind and starts being something you do with people.
  meetupHeading: "Plus, real meetups",
  meetupLead:
    "On some weekends we step out together — a coffee, a short walk, a small outing. The cohort meets in person, and the streak gets faces.",
  meetupHighlights: [
    "Build real bonds with people in the same boat",
    "Find comrades to walk with — through these 21 days, and beyond",
    "Watch others showing up too — it strengthens your own commitment",
  ],

  // Your commitment.
  skinHeading: "Your commitment",
  skinSub: "A small, clear investment — and a serious promise to yourself.",
  skinTerms: [
    { label: "One-time fee", value: "₹3,000" },
    { label: "Cohort size", value: "10 people" },
    { label: "Container", value: "21 days" },
  ],
  skinPunchline:
    "The fee isn't really the point. The point is showing up — every night, for 21 days, in a small room of people who decided to take their life seriously together.",

  // Cohort vibe.
  cohortHeading: "The cohort",
  cohortBody:
    "10 spots only. Small enough that I see you. Small enough that you can't hide. Big enough to feel a real group pull you forward.",

  // Who it's FOR.
  forHeading: "This is for you if",
  forList: [
    "You set goals — but struggle to stay consistent.",
    "You know what to do — but don't always do it.",
    "You're serious about improving your life this year.",
  ],

  // Who it's NOT for. Be honest.
  notForHeading: "This is not for you if",
  notForList: [
    "You're waiting for motivation to arrive.",
    "You quit when it gets uncomfortable.",
    "You're not ready to be accountable.",
  ],

  // Next upcoming cohort. Update this field when a new batch is announced.
  nextCohortDate: "June 1",
  nextCohortLabel: "Next cohort starts",

  // CTA.
  // Primary path is now WhatsApp (most direct — one message, you're in).
  // Instagram comment is kept as the secondary path for people who'd
  // rather act publicly in the IG comments. Body text leads with the
  // primary action so the visitor isn't asked to choose between two
  // first steps.
  ctaHeading: "Ready to level up?",
  ctaBody:
    "June 1 cohort — 10 spots, first come first locked. The simplest way is one WhatsApp message — I'll send the joining details and confirm your spot.",
  ctaPrimary: "Reserve my spot on WhatsApp",
  ctaPrimaryHref:
    "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20join%20the%20June%201%20Level%20Up%20cohort.",
  ctaSecondary: 'Or comment "LEVEL UP" on Instagram',
  // Direct link to the pinned cohort announcement post — opens straight
  // to the comment thread so people land where they're meant to act.
  ctaSecondaryHref: "https://www.instagram.com/p/DVYYYfsE32X/",
};

/* -------------------------------------------------------------------------- */
/*               SPACES I CURATE (off-the-cushion gatherings)                 */
/* -------------------------------------------------------------------------- */

/**
 * These are NOT coaching offerings (those live in OFFERINGS). They are
 * ticketed community gatherings Savan hosts on the side — separate revenue,
 * separate intent. The framing on the page must be honest about both:
 *   - Not part of the coaching work
 *   - Ticketed / paid events (price varies per gathering, shared on DM)
 * The earlier copy said "not paid offerings" which read as "free" — fixed.
 */
export const SPACES = {
  eyebrow: "Beyond coaching",
  heading: "Rooms I make for people",
  accent: "(separate from my coaching — small ticketed gatherings I host)",
  body: "Some of how I think about people doesn't fit inside a 1:1 call. So I host gatherings — small, well-held rooms where strangers slow down, drop the script, and connect honestly. These are not coaching products and they're not free — they're ticketed community events I run on the side (small ticket prices to cover the venue, tea, and logistics). They're also how I practise creating spaces, and where a lot of my way of seeing comes from.",
  notice:
    "Want to be at the next one? The fastest way is to join the WhatsApp community — that's where new event dates, venues, and ticket links land first. You can also follow @savannavalgi if you'd rather catch them on the feed.",
  // Primary CTA — WhatsApp community group where Savan announces every new
  // Open Mic / Human Connections / Trek & Connect gathering with ticket info.
  communityLabel: "Join the WhatsApp community",
  communityHref: "https://chat.whatsapp.com/Jn5qbcAzRVeHhQGVwoeh4s",
  // Secondary CTA — kept around for people who'd rather DM than join a group.
  ctaLabel: "DM me on Instagram",
  ctaHref: "https://www.instagram.com/savannavalgi/",
  items: [
    {
      id: "open-mic",
      tag: "Monthly · Bangalore",
      title: "Open Mic & Meetup",
      tagline: "Speak your heart, find your tribe.",
      body: "A small, regular room where people can stand up and be honest — songs, poetry, standup, a story they've been sitting on. Some perform. Some just listen. Everyone leaves feeling more met than when they walked in.",
      details: [
        "Hosted across cafés in Bangalore (recently: Servira cafe, Koramangala)",
        "A gentle warm-up, then the mic opens",
        "Coffee, jam, and people who actually look up from their phones",
      ],
      meta: "Running for a year. Quietly, consistently.",
      imageKey: "openMic" as const,
    },
    {
      id: "human-connections",
      tag: "Intimate · 20 spots",
      title: "Human Connections",
      tagline: "Play. Move. Express.",
      body: "An immersive evening to slow down and connect beyond surface-level conversation. We move together to arrive in our bodies, play improv games to drop the awkwardness, share over warm drinks, and end with real, personal stories.",
      details: [
        "Move to arrive — gentle contemporary movement to land in the room",
        "Play to connect — light improv games, laugh, drop the awkwardness",
        "Sip & Share — small group conversations with real prompts",
        "Outdoor activity in pairs — a short expedition with your new friend",
        "Real Stories — personal sharing in the closing circle",
      ],
      meta: "Come as strangers. Leave feeling more seen, open, and human.",
      imageKey: "humanConnections" as const,
    },
    {
      id: "trek-connect",
      tag: "3 days · Western Ghats",
      title: "Trek & Connect",
      tagline: "More than a trek.",
      body: "A weekend trek (with @bengaluru__trekkers) framed not as a hike but as a space to meet strangers, share stories on the trail and under the stars, and feel human again — first crushes and wild detours, dreams we're chasing and fears we hide, little wins and quiet losses.",
      details: [
        "Bandaje Trek, Western Ghats",
        "Real conversations — on the bus, on the trail, under the stars",
        "Hosted with a single agenda: connection, not just kilometres",
      ],
      meta: "More than a trek. A space for real connection.",
      imageKey: "trekConnect" as const,
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                NOTES FROM THE CUSHION (raw @sitwithsavan voice)            */
/* -------------------------------------------------------------------------- */

/**
 * Curated, lightly cleaned captions from the daily 2-hour Vipassana sits posted
 * on @sitwithsavan. These are Savan's own words — left as close to the source
 * as possible so visitors can feel the texture of how he actually thinks.
 */
export const CUSHION_NOTES = {
  eyebrow: "From @sitwithsavan",
  heading: "Notes from the cushion",
  accent: "Raw observations from the daily 2-hour sit.",
  body: "No edits. No commentary. Just what comes up — fear, anger, drowsiness, the quiet bits in between. This is the practice from the inside.",
  ctaLabel: "Watch the actual sits on @sitwithsavan",
  ctaHref: "https://www.instagram.com/sitwithsavan/",
  // Curated to 6 of the strongest, most distinct notes (down from 13).
  // Quality > quantity: each one earns its place because it lands a moment
  // a visitor can recognise in themselves. The full archive lives on the
  // @sitwithsavan IG feed (linked via ctaLabel above).
  notes: [
    {
      day: "Day 4",
      tag: "Honesty",
      text: "I realised I have always been shrinking myself just to avoid conflict.",
    },
    {
      day: "Day 6",
      tag: "Fear",
      text: "Noticed something quietly running in the background today — fear. Fear of being alone. Fear of losing my job. Fear of falling sick.",
    },
    {
      day: "Day 16",
      tag: "Impermanence",
      text: "Anxiety with thoughts of life not going the way I imagined. I observed the sensations in my chest, and they slowly began to change — a quiet reminder that everything is always changing.",
    },
    {
      day: "Day 22",
      tag: "Self-judgement",
      text: "So many thoughts of self-judgement were floating in my mind. I observed. I realised I judge myself far more than anyone else ever does.",
    },
    {
      day: "Day 23",
      tag: "Being coached",
      text: "Today my coach told me — self-judgement is draining my energy. And I can't afford to lose that energy when it has a higher, more meaningful purpose of serving others. That stayed with me.",
    },
    {
      day: "Missed day",
      tag: "Honest",
      text: "Missed a day of meditation because of the open mic event I was organising. The practice is real. So is life.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                       WHY WORK WITH ME (humble Why Me)                     */
/* -------------------------------------------------------------------------- */

export const WHY_ME = {
  eyebrow: "Why work with me",
  heading: "I'm not the answer.",
  accent: "I'm the unhurried question.",
  body: "I'm rooted in 7+ years of Vipassana meditation practice, have been exploring contemporary movement for the past 2 years, and host open mics that create spaces for honest expression and connection. I don't pretend to have figured it out — I'm in the work too. What I do bring is years of practice in the one craft that matters most in this room: listening without fixing, holding without rushing, asking the question you've been avoiding.",
  pillars: [
    {
      stat: "7+ yrs",
      title: "Vipassana practice",
      body: "Seven years of daily sitting has trained me to listen without judgment, hold silence without flinching, and notice what's underneath the words.",
    },
    {
      stat: "6+ yrs",
      title: "Being coached myself",
      body: "I've been on the other side of this conversation for over six years, with coaches and mentors who are still walking with me. I know how it feels. I know what helps.",
    },
    {
      stat: "12 people",
      title: "Co-Active method — studied + practised",
      body: "I work from the Co-Active Coaching framework — read closely from the foundational text, applied 1:1 with 12 people so far, and reflected on in conversation with my own coach. Not a formal certification, and I won't pretend it is. What I bring is a method I've put into real coaching rooms, the discipline to keep refining it with feedback, and the patience to listen at the speed of your actual thoughts.",
    },
    {
      stat: "Lived",
      title: "Practising in public",
      body: "160+ days of running after a breakup (~70% consistency, streak still going). A year of hosting open mics. Daily 2-hour Vipassana sits posted raw on @sitwithsavan. I keep my own practice visible — so the work I ask of you is the work I'm doing too.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                            WHO IS THIS FOR                                 */
/* -------------------------------------------------------------------------- */

export const WHO_FOR = [
  "You're thinking a lot, and still not clear what to do next.",
  "You delay decisions — or take action and immediately doubt it.",
  "You feel productive on the outside and quietly stuck on the inside.",
  "You don't need fixing. You need someone to sit alongside, without rushing you.",
  "You want clarity and motion — not a lecture, not a script, not therapy.",
  "You're ready for an honest conversation about what you actually want.",
];

/* -------------------------------------------------------------------------- */
/*                          VIDEO TESTIMONIALS (IG)                           */
/* -------------------------------------------------------------------------- */

/**
 * Real video testimonials from Instagram.
 * Embeds use Instagram's own iframe (no extra scripts, plays inline with sound).
 *
 * To add more:
 *   1. Open the post on instagram.com
 *   2. Copy the shortcode from the URL (e.g. /p/CCTkP8Bhl89/ → "CCTkP8Bhl89")
 *   3. Pick the right `type`:
 *        - "p"  for normal feed posts (/p/...)
 *        - "tv" for IGTV       (/tv/...)
 *        - "reel" for reels    (/reel/...)
 */
export const VIDEO_TESTIMONIALS: Array<{
  shortcode: string;
  type: "p" | "tv" | "reel";
  caption: string;
  href: string;
  /** Local MP4 path — the file is hosted by us so it plays inline cleanly. */
  src: string;
  /** Instagram's official iframe embed URL — real IG player + engagement. */
  embedUrl: string;
  /** Poster still pulled from IG's og:image. Shown before playback starts. */
  poster: string;
  /** Alt text describing who's in the poster. */
  posterAlt: string;
}> = [
  {
    shortcode: "CCTkP8Bhl89",
    type: "p",
    caption: "On clarity and showing up honestly.",
    href: "https://www.instagram.com/p/CCTkP8Bhl89/",
    src: "/videos/voice-CCTkP8Bhl89.mp4",
    embedUrl: "https://www.instagram.com/p/CCTkP8Bhl89/embed/",
    poster: "/photos/voices/voice-CCTkP8Bhl89.jpg",
    posterAlt: "Client speaking to camera in a white shirt — 'Life Coaching'",
  },
  {
    shortcode: "CD_a42uB5Nw",
    type: "p",
    caption: "What changed after sitting with Savan.",
    href: "https://www.instagram.com/p/CD_a42uB5Nw/",
    src: "/videos/voice-CD_a42uB5Nw.mp4",
    embedUrl: "https://www.instagram.com/p/CD_a42uB5Nw/embed/",
    poster: "/photos/voices/voice-CD_a42uB5Nw.jpg",
    posterAlt: "Urvi speaking on camera about being coached by Savan",
  },
  {
    shortcode: "CFXTggNhcvv",
    type: "tv",
    caption: "On finding rhythm and staying with the work.",
    href: "https://www.instagram.com/tv/CFXTggNhcvv/",
    src: "/videos/voice-CFXTggNhcvv.mp4",
    embedUrl: "https://www.instagram.com/tv/CFXTggNhcvv/embed/",
    poster: "/photos/voices/voice-CFXTggNhcvv.jpg",
    posterAlt: "Smiling client recording a reflection on her IGTV",
  },
  {
    shortcode: "CFw65q1hzGW",
    type: "tv",
    caption: "An honest reflection — in their own words.",
    href: "https://www.instagram.com/tv/CFw65q1hzGW/",
    src: "/videos/voice-CFw65q1hzGW.mp4",
    embedUrl: "https://www.instagram.com/tv/CFw65q1hzGW/embed/",
    poster: "/photos/voices/voice-CFw65q1hzGW.jpg",
    posterAlt: "Client with glasses sharing a reflection, hand on heart",
  },
];

/* -------------------------------------------------------------------------- */
/*                          TESTIMONIALS (text quotes)                        */
/* -------------------------------------------------------------------------- */

// Placeholder voices — replace with real client quotes when ready.
export const TESTIMONIALS = [
  {
    name: "A — Product Manager",
    role: "Bangalore",
    quote:
      "I'd been spinning on the same decision for weeks. One Clarity Call and the answer was just sitting there — Savan didn't tell me, he made room for me to hear it.",
  },
  {
    name: "R — Founder",
    role: "Mumbai",
    quote:
      "Savan doesn't perform. He listens like the silence on a Vipassana retreat. By the end of our session I knew what I'd been avoiding, and I knew my next step.",
  },
  {
    name: "P — Designer",
    role: "Pune",
    quote:
      "What surprised me was how unhurried it felt. No coaching jargon, no scripts. Just a real, careful conversation. I left lighter and clearer.",
  },
  {
    name: "M — Engineer",
    role: "Berlin",
    quote:
      "Three months of working with Savan re-shaped how I make decisions. The work is quiet, but the change is real.",
  },
];

/* -------------------------------------------------------------------------- */
/*                                    FAQ                                     */
/* -------------------------------------------------------------------------- */

export const FAQ = [
  {
    q: "Is this therapy?",
    a: "No — and I want to be honest about that. Therapy heals the past and is the right place to do that work. Coaching, what I do, helps you move forward in the present. We work with what's alive for you right now, settle the swirl, and find your next clear step. If you need therapy, I'll gladly point you toward therapists I trust.",
  },
  {
    q: "Do I need to be a meditator to work with you?",
    a: "Not at all. My practice has shaped how I listen — but you don't need to sit, breathe in any particular way, or know anything about Vipassana. You just need to be willing to have an honest conversation.",
  },
  {
    q: "What actually happens in a Clarity Call?",
    a: "You bring whatever's loud in your head right now. We talk through it. I listen without fixing or rushing. We separate signal from noise, name what's actually true for you, and end with one clear next step you'll actually take. 45 minutes. No script. No homework you'll resent.",
  },
  {
    q: "Why is the Clarity Call only ₹500?",
    a: "Because I'm building this practice and I want the first conversation to be accessible. ₹500 is the real price — no surge, no upsell, no catch. Pay it once, get 45 minutes of unhurried, honest attention. If it's useful, we can talk about going deeper.",
  },
  {
    q: "When does the next 21-Day Level Up cohort start?",
    a: "The next cohort begins on June 1. It's a 21-day container — limited to 10 people, daily 9 PM check-ins, weekend deep-dives, and some weekends we meet in person for a coffee or short walk so the cohort knows each other beyond Zoom. Once the 10 spots are taken, we close the door until the next cohort. Message me on WhatsApp (+91 87623 52136) to lock your seat.",
  },
  {
    q: "How is the 3-month 1:1 coaching different?",
    a: "A Clarity Call is one conversation for one decision. The 3-month container is for when you sense the shift you need is bigger — your mind-set, your rhythm, the way you meet your own life. We work weekly for three months until something fundamental moves. It begins with a free 30-minute discovery call, because the fit has to be right.",
  },
  {
    q: "Are you a 'guru' or a teacher of meditation?",
    a: "No. I'm a practitioner — I sit daily, imperfectly, like everyone else. I'm not here to teach you Vipassana or any spiritual technique. I'm here to sit with you while you find your own clarity. The years of practice have shaped my listening, not my authority.",
  },
  {
    q: "What if I'm not in India?",
    a: "All of my work is online and 1:1. Clients from Berlin, Singapore, the US and beyond. We'll find a time that works in both our zones.",
  },
  {
    q: "How do I actually book?",
    a: 'The fastest way is WhatsApp — message me at +91 87623 52136 and tell me what you\'re here for (Clarity Call, 21-Day Level Up, or 3-month 1:1). I read every message personally. You can also DM "CLARITY" / "LEVEL UP" on Instagram @savannavalgi if that\'s more your style.',
  },
  {
    q: "How do I find out about your Open Mic, Human Connections, or Trek & Connect events?",
    a: "These are ticketed community events I host on the side — separate from coaching. The fastest way to stay in the loop is the WhatsApp community: https://chat.whatsapp.com/Jn5qbcAzRVeHhQGVwoeh4s — every new event drops there first with date, venue, and ticket link. You can also follow @savannavalgi on Instagram for a slower trickle.",
  },
  {
    q: "What's your reschedule / cancellation policy?",
    a: "Life happens — if something comes up, message me and we'll reschedule once, with kindness. Beyond one reschedule it starts to disrupt the rhythm (mine and the cohort's), so I keep that line clear. Transfers to a friend aren't possible — the spot was held for you, and the work is personal. I'd rather we have an honest conversation up front than chase rules later.",
  },
];

/* -------------------------------------------------------------------------- */
/*                            INSTAGRAM GLIMPSE                               */
/* -------------------------------------------------------------------------- */

/**
 * INSTAGRAM_POSTS — the "On Instagram" teaser grid.
 *
 * Each entry is a real post from @savannavalgi: the cover photo is
 * downloaded locally (under /public/photos/instagram) so the grid loads
 * fast and doesn't depend on Instagram's CDN, and the `href` links
 * directly to the post on Instagram so visitors can like / comment /
 * follow on the original.
 *
 * The cover JPEGs were fetched via the og:image meta tag from each
 * post URL using a Facebook crawler User-Agent (see fetch_insta_grid.sh).
 * To swap a card later: replace the file under /public/photos/instagram
 * and update the `caption` + `href` here.
 */
export const INSTAGRAM_POSTS: Array<{
  src: string;
  href: string;
  caption: string;
  /** "post" | "reel" — used to render a tiny corner badge */
  kind?: "post" | "reel";
}> = [
  {
    src: "/photos/instagram/insta-6-meditation.jpg",
    href: "https://www.instagram.com/p/B-IMz5phIEM/",
    caption: "The practice — sitting with whatever is.",
    kind: "post",
  },
  {
    src: "/photos/instagram/insta-7-reel.jpg",
    href: "https://www.instagram.com/reel/DX1YfQtTrae/",
    caption: "Day 19 · 2-hour Vipassana sit.",
    kind: "reel",
  },
  {
    src: "/photos/instagram/insta-2.jpg",
    href: "https://www.instagram.com/p/DVJUeyDE8d_/",
    caption: "Open mic with Savan — Feb 14th edition.",
    kind: "post",
  },
  {
    src: "/photos/instagram/insta-3.jpg",
    href: "https://www.instagram.com/p/DUip0IZkyTt/",
    caption: "When the room finds its voice.",
    kind: "post",
  },
  {
    src: "/photos/instagram/insta-1.jpg",
    href: "https://www.instagram.com/p/DV5720Dk-21/",
    caption: "Open mic family — Servira, Koramangala.",
    kind: "post",
  },
  {
    src: "/photos/instagram/insta-4.jpg",
    href: "https://www.instagram.com/p/DO2o01RkwgI/",
    caption: "Small joys on the road.",
    kind: "reel",
  },
  {
    src: "/photos/instagram/insta-5.jpg",
    href: "https://www.instagram.com/p/DN27TDi5ruD/",
    caption: "Open mic, Bangalore — full house.",
    kind: "post",
  },
];

export const INSTAGRAM_LIVE_POSTS: string[] = [
  // Paste real post URLs here when ready, e.g.:
  // "https://www.instagram.com/p/DWymluLk6tI/",
];
