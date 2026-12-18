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
    "Vipassana practitioner of 8 years, engineer by trade, clarity coach. I sit alongside people who feel stuck or overthinking — and together we find your next clear step.",
  location: "Online · 1:1 · Worldwide",
  yearsPractice: "8",
  yearsCoached: "6+",
  // Calendly placeholder — update with your real link.
  calendlyUrl: "https://calendly.com/your-handle/clarity-call",
  // The Insta CTA: DM "CLARITY" to book a Clarity Call.
  instagramHandle: "@sitwithsavan",
  // Profile page — for "follow" / "see more" links.
  instagramUrl: "https://www.instagram.com/sitwithsavan/",
  // Opens the DM chat — for "DM CLARITY" buttons only.
  instagramDmUrl: "https://www.instagram.com/m/sitwithsavan/",
  // The number lives only inside wa.me links; never render it as visible text.
  whatsappUrl: "https://wa.me/918762352136",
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
    "Engineer turned clarity coach for overthinkers. 8 yrs Vipassana. Not a teacher. Just a listener. DM \"clarity\" for a 1:1 call.",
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
 */
export const IMAGES = {
  heroPortrait: "/photos/savan-portrait.jpg",
  heroPortraitAlt: "Savan Navalgi",

  // Story-arc photos. Beats reference these by path; if a file isn't on
  // disk yet the <img> onError fallback shows a soft gradient instead, so
  // the layout never breaks.
  storyStage: "/photos/savan-stage.jpg",                       // work event, 2020 (yellow shirt)
  storyMeditating: "/photos/savan-meditating.jpg",             // first Vipassana, March 2020
  storySurf: "/photos/savan-surf.jpg",                         // surfing, Mahabalipuram, 2017
  storyKungfu: "/photos/savan-kungfu.jpg",                     // kung fu yellow belt grading
  storyOpenMic: "/photos/spaces/open-mic.jpg",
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
          alt: "Savan on stage at a work event, yellow shirt and headset mic",
          caption: "On stage at a work event. Looked fine on the outside.",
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
      year: "All along",
      title: "The mentors who stayed",
      body:
        "Through all of this, I was being coached myself. Still am. They never fixed me. They asked the questions I was avoiding and waited while I found my own answers. I learned the most useful thing one human can give another: unhurried, non-judgmental attention.",
      images: [],
    },
    {
      year: "2017 – 2022",
      title: "Practising being a beginner",
      body:
        "Alongside the sitting, I kept putting myself where I was new. I travelled alone, surfed badly, slept on a stranger's couch. I earned a yellow belt in kung fu, crawled through mud runs and kayaked a real river. I spent two years on small stand-up stages, bombing more often than I'd like to admit. None of it was content. It taught me that fear is mostly unfamiliarity, and unfamiliarity is something you can practise.",
      images: [
        {
          src: IMAGES.storySurf,
          alt: "Savan with a surfboard on Mahabalipuram beach",
          caption: "Mahabalipuram — first surf trip, 2017",
        },
        {
          src: IMAGES.storyKungfu,
          alt: "Savan receiving his yellow-belt grading certificate from his kung fu master",
          caption: "Yellow-belt grading — kung fu",
        },
      ],
    },
    {
      year: "After the breakup",
      title: "Day 100. Day 160. Still running.",
      body:
        "When my last relationship ended, I didn't dramatize it. I just started running. Day 100 came and went — that's the milestone in the reel below. I kept it going past day 160, at about 70% consistency. Some mornings honest, some mornings just stubborn. Nothing about it is Instagram-tidy. But it's taught me — viscerally, with breath in my throat — that small, daily, ordinary discipline is the kindest form of self-repair.",
      // Polaroid-style card. Both `src` (MP4) and `embedUrl` (IG iframe) are
      // wired up so the UI layer can pick which player to mount on click.
      video: {
        src: VIDEO_EMBEDS.running100Days.src,
        embedUrl: VIDEO_EMBEDS.running100Days.embedUrl,
        poster: VIDEO_EMBEDS.running100Days.poster,
        href: VIDEO_EMBEDS.running100Days.href,
        posterAlt:
          "Savan running by a pool at night, Strava overlay showing 1.41 km at 6:04/km pace",
        caption: "From the day-100 milestone.",
      },
    },
    {
      year: "This past year",
      title: "Open mics, on purpose — making rooms for others",
      body:
        "For the last year I've been hosting open mics — making a small, regular room where people can stand up, be honest, and be heard. It started as fun.",
      images: [
        {
          src: IMAGES.storyOpenMic,
          alt: "Open Mic & Meetup poster — Savan holding a microphone",
          caption: "Open Mic & Meetup",
        },
      ],
    },
    {
      year: "Now",
      title: "Practising in public, holding space in private",
      body:
        "The method I follow is Co-Active Coaching. The real training has been eight years on the cushion, and 20+ conversations with people who felt stuck. I post raw 2-hour Vipassana sits on @sitwithsavan to keep myself honest about the practice. And in private, I sit with people one-on-one — not as a guru, but as someone who's walked through the noise and learned how to listen at the speed of your actual thoughts.",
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
/*                       CLARITY CALL — DEEP DIVE                             */
/* -------------------------------------------------------------------------- */

export const CLARITY_CALL = {
  eyebrow: "Start here",
  heading: "Clarity Call",
  accent: "One honest hour for an overthinking mind.",
  hook: "60 minutes · 1:1 video call · ₹500",

  ctaPrimary: "Book on WhatsApp",
  ctaPrimaryHref: SITE.whatsappUrlClarity,
  ctaSecondary: 'or DM "CLARITY" on Instagram',
  ctaSecondaryHref: SITE.instagramDmUrl,

  isThisYouHeading: "Is this you?",
  isThisYou: [
    "Good job. Life looks fine. And you still feel stuck.",
    "The same decision goes round your head every day.",
    "You're grateful for what you have, and something still feels off.",
    "You don't want more advice. You want someone to actually listen.",
  ],
  isThisYouNote:
    "I was there too: an engineer who looked sorted and couldn't hear himself think. What helped was someone who listened, and eight years of sitting with my own mind.",

  stepsHeading: "What happens in the hour",
  steps: [
    {
      n: "01",
      title: "You talk.",
      body: "Work, a decision, a relationship, the future. Messy is fine.",
    },
    {
      n: "02",
      title: "I listen.",
      body: "With compassion, without judging, without telling you what to do. I reflect back what I hear, including what you skipped past.",
    },
    {
      n: "03",
      title: "You find your next step.",
      body: "Small, specific, yours.",
    },
  ],

  outcomesHeading: "You leave with",
  outcomes: [
    "A clear picture of what's actually going on",
    "A quieter head",
    "One next step you chose yourself",
  ],

  testimonialsHeading: "What people said after",
  testimonialIds: ["t1", "t2", "t3"] as const,

  howToBookHeading: "How to book",
  howToBook: [
    'Message me on WhatsApp, or DM "CLARITY" to @sitwithsavan on Instagram.',
    "I reply personally and ask what's on your mind.",
    "We fix a time, you pay ₹500, I send the link.",
  ],

  faqIds: ["q1", "q2", "q3", "q4", "q10"],

  closingHeading: "Ready to say it out loud?",
  closingBody: "Send me one line. I'll take it from there.",
};

/* -------------------------------------------------------------------------- */
/*                       3-MONTH 1:1 COACHING (deep-dive)                     */
/* -------------------------------------------------------------------------- */
/**
 * THREE_MONTH — full content for /coaching. Never show a price for this
 * program anywhere on the site, including meta tags.
 */
export const THREE_MONTH = {
  eyebrow: "After a Clarity Call",
  heading: "3-Month 1:1 Coaching",
  accent:
    "Three months to build a meditation habit that stays, and a clearer mind to go with it.",
  hook: "1:1 · personalised to your routine · daily support",

  ctaPrimary: "Start with a Clarity Call",
  ctaPrimaryHref: "/clarity-call",
  ctaSecondary: 'or DM "CLARITY" to @sitwithsavan',
  ctaSecondaryHref: SITE.instagramDmUrl,

  isThisYouHeading: "Is this you?",
  isThisYou: [
    "You've tried to meditate. It lasted a week, maybe a month.",
    "You did a course once, felt the difference, and then work took over.",
    'You tell yourself "I\'m just not disciplined" or "my mind is too restless for this".',
    "There are things you've been avoiding thinking about, and they're getting louder.",
    "You need life to keep working while you sort all this out.",
  ],

  whyHeading: "Why three months",
  whyBody:
    "A habit doesn't form in a weekend, and neither does trust in your own mind. Three months is long enough for a daily sit to stop being something you have to remember, and for the thoughts underneath to come up and get looked at. I've sat every day for eight years. The first three months were the hardest part. You shouldn't have to do them alone.",

  stepsHeading: "What we work on",
  steps: [
    {
      n: "01",
      title: "A daily sit that fits your life.",
      body: "We find the time of day that actually works for you, based on your routine, your energy and how your mind works. We start small and grow it.",
    },
    {
      n: "02",
      title: "The doubts every beginner hits.",
      body: '"Am I doing it right?" "Why is it getting harder?" "I missed three days, is it over?" You bring them, we clear them, using what I\'ve learned over eight years. I don\'t teach a technique.',
    },
    {
      n: "03",
      title: "The beliefs keeping you stuck.",
      body: '"I\'m not a disciplined person." "I can\'t sit still." "It\'s too late to change." We look at where they came from and whether they\'re still true.',
    },
    {
      n: "04",
      title: "The unclear corners.",
      body: "The decision you keep postponing. The feeling you can't name. We bring them into the open, one at a time, until you can see them clearly.",
    },
    {
      n: "05",
      title: "Room to say what you feel.",
      body: "Whatever comes up while the habit is building, there's a place to say it and be heard, so your work and home life keep running.",
    },
    {
      n: "06",
      title: "Becoming someone who meditates.",
      body: "By the end, sitting isn't a task on your list. It's part of who you are, and your relationship with it is a good one.",
    },
  ],

  includedHeading: "What's included",
  included: [
    "12 one-to-one sessions on video",
    "A daily WhatsApp accountability group",
    "Direct WhatsApp support from me between sessions",
    "A weekly review, where we adjust the plan to how your week actually went",
    "A monthly review of what has shifted and what comes next",
    "A habit plan built around your routine, not a template",
  ],

  checkinsHeading: "What the daily check-ins look like",

  outcomesHeading: "Where you'll be after three months",
  outcomes: [
    "A daily sit you keep going on your own",
    "Fewer thoughts running the show",
    "Decisions made, instead of circled",
    "A way to steady yourself that doesn't depend on me",
  ],
  outcomesNote:
    "I can't promise a result. I can promise I'll show up fully for all three months.",

  beginHeading: "It begins with a Clarity Call",
  beginBody:
    "Every three-month journey starts with one Clarity Call. That hour tells us both whether going further makes sense. If it does, I'll explain how it works and what it costs. If it doesn't, you still leave with a clearer head.",

  faqIds: ["q1", "q5", "q8", "q9"],

  closingHeading: "Start with one conversation.",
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
    duration: "60 minutes · 1:1",
    price: "₹500",
    priceSub: "",
    // Single-line "for whom" — answers the visitor's first scan-question.
    idealFor: "If you're at a fork, circling the same thought, or just need to think out loud with someone unhurried.",
    availability: "",
    features: [
      "1:1 video session, 60 minutes",
      "A real, unhurried conversation",
      "We talk through your thoughts",
      "We loosen the thought-loops",
      "You walk away with one clear next step",
    ],
    ctaLabel: "Book on WhatsApp",
    ctaHref: SITE.whatsappUrlClarity,
    instagramCtaLabel: 'or DM "CLARITY" on Instagram',
    instagramCtaHref: SITE.instagramDmUrl,
    secondaryCtaLabel: "Read what's inside →",
    secondaryCtaHref: "/clarity-call",
    highlighted: true,
    status: "available", // available | coming_soon
    images: [],
  },
  {
    id: "deep-coaching-3m",
    badge: "Deepest work",
    name: "3-Month 1:1 Coaching",
    tagline: "A daily sit you can keep. A clearer mind.",
    description:
      "Three months to build a meditation habit that stays. We fit a daily sit into your real routine, clear the doubts and beliefs that stopped you before, and bring clarity to what's been clouding your mind.",
    duration: "3 months · 12 one-to-one sessions",
    price: "After a Clarity Call",
    priceSub: "Begins with a Clarity Call",
    idealFor: "If one conversation helped and you know there's more underneath.",
    availability: "",
    features: [
      "12 one-to-one sessions",
      "A daily WhatsApp accountability group",
      "Direct WhatsApp support from me",
      "Weekly and monthly reviews",
      "A habit plan built around your routine",
      "Begins with a Clarity Call",
    ],
    ctaLabel: "Start with a Clarity Call",
    ctaHref: "/clarity-call",
    instagramCtaLabel: "",
    instagramCtaHref: "",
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

/**
 * LEVEL_UP — past-tense archive of a cohort that ran once. Not offered,
 * priced or dated anywhere, and not linked from the navigation.
 */
export const LEVEL_UP = {
  eyebrow: "Archive",
  heading: "The 21-Day Level Up (a cohort I ran once)",
  accent: "I ran this habit cohort once. It isn't open right now.",
  hook: "Daily accountability · Atomic Habits–based · Led by Savan",

  whyHeading: "Why I ran it",
  whyBody: [
    "Breakups. Stress. Distractions. Life hits hard in your 20s and 30s.",
    "After my last breakup, I started running, and kept it going past day 160 at about 70% consistency. That small, ordinary discipline quietly rebuilt confidence and steadiness from the inside out. So I ran one cohort for people who wanted to do the same: pick 1–2 habits, show up daily, and get them to stick.",
  ],

  habitsHeading: "Habits people built",
  habitsLead: "Each person chose 1–2 habits — theirs, not mine.",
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

  dailyHeading: "What we did (daily)",
  dailyLead: "For 21 days, every night at 9 PM:",
  dailySteps: [
    {
      n: "01",
      label: "Showed up at 9 PM",
      sub: "15-min honest check-in",
    },
    {
      n: "02",
      label: "Said what we planned",
      sub: "the commitment for that day",
    },
    {
      n: "03",
      label: "Said what we actually did",
      sub: "no excuses · just truth",
    },
    {
      n: "04",
      label: "Named one thing to improve",
      sub: "a single, honest correction for tomorrow",
    },
  ],

  weekendHeading: "Weekend structure",
  weekendLead: "Once a weekend, we did a 1-hour deep-dive into an Atomic Habits concept:",
  weekendModules: [
    "Identity-based habits",
    "Habit stacking",
    "Environment design",
    "Breaking bad habits",
    "Tracking & feedback loops",
  ],

  meetupHeading: "Plus, real meetups",
  meetupLead:
    "On some weekends we stepped out together — a coffee, a short walk, a small outing. The cohort met in person, and the streak got faces.",
  meetupHighlights: [
    "Real bonds with people in the same boat",
    "Comrades to walk with — through the 21 days, and beyond",
    "Watching others show up strengthened everyone's own commitment",
  ],

  closingLabel: "Book a Clarity Call",
  closingHref: "/clarity-call",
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
    {
      day: "Day 36",
      tag: "Loneliness",
      text: "Was feeling lonely today. Sat for meditation and realised no person can fill this void. It is filled slowly by purpose, peace, silence and self-love.",
    },
    {
      day: "Month 6",
      tag: "Validation",
      text: "I am becoming more aware of when I am acting out of fear of judgment rather than what genuinely feels right to me.",
    },
    {
      day: "Month 6",
      tag: "Thoughts",
      text: "I still have those thoughts, but I am getting better at observing them instead of getting carried away by every one of them.",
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
  body: "I'm rooted in 8 years of Vipassana meditation practice, have been exploring contemporary movement for the past 2 years, and host open mics that create spaces for honest expression and connection. I don't pretend to have figured it out — I'm in the work too. What I do bring is years of practice in the one craft that matters most in this room: listening without fixing, holding without rushing, asking the question you've been avoiding.",
  pillars: [
    {
      stat: "8 yrs",
      title: "Vipassana practice",
      body: "Eight years of daily sitting has trained me to listen without judgment, hold silence without flinching, and notice what's underneath the words.",
    },
    {
      stat: "6+ yrs",
      title: "Being coached myself",
      body: "I've been on the other side of this conversation for over six years, with coaches and mentors who are still walking with me. I know how it feels. I know what helps.",
    },
    {
      stat: "20+",
      title: "Clarity Calls so far",
      body: "Engineers, a business owner, an artist, people between decisions. Most came in overthinking and left with one clear next step.",
    },
    {
      stat: "Lived",
      title: "Practising in public",
      body: "A 2-hour sit every day for 200+ days, posted raw on @sitwithsavan. A running streak I kept past day 160 after a breakup (about 70% consistency). A year of hosting open mics. I keep my own practice visible — so the work I ask of you is the work I'm doing too.",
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
    posterAlt: "Client speaking on camera about being coached by Savan",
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

/**
 * Real messages from the Instagram "Testimonial" highlight. Use the wording
 * exactly, with no names, photos or initials; attribute only by `label`.
 */
export type TestimonialId = "t1" | "t2" | "t3" | "t5" | "t6";

export const TESTIMONIALS: Record<
  TestimonialId,
  { label: string; quote: string; note?: string }
> = {
  t1: {
    label: "After a Clarity Call",
    quote:
      "Having a talk with Savan has helped me in a way to organise and narrow down my thoughts as we go deep into the conversation to reach clarity by myself. He just listened and empathised with me. The conversation just flowed and it was a time well spent.",
  },
  t2: {
    label: "A message I woke up to, weeks after a call",
    quote:
      "I've finally given my resignation today. Thank you so much for talking to me that day! I finally found some clarity and do the things I want to in my life now.",
    note: "Her decision, not my advice. I don't tell anyone to quit or stay.",
  },
  t3: {
    label: "After a conversation",
    quote:
      "There is some power in your words and meditation. I feel so much better today, thank you.",
  },
  t5: {
    label: "From a fellow meditator",
    quote:
      "I am also a Vipassana practitioner, but was falling short on my practice. Came across your videos, it gave me motivation to start over.",
  },
  t6: {
    label: "From a follower",
    quote:
      "Your meditation videos are really relatable because it's so raw and real.",
  },
};

export const HOME_TESTIMONIAL_IDS: TestimonialId[] = ["t1", "t2", "t3", "t5", "t6"];

export const CHECKIN_STRIP = {
  label: "From the daily accountability group",
  bubbles: [
    "Day 3. 15 min meditation done.",
    "Day 9. Meditated 11 minutes.",
    "Day 11. Silent sitting 10 min. Book 5 pages.",
    "Day 16. 30 mins of meditation done.",
    "I did 1 hour 20 minutes of meditation today.",
  ],
  caption: "Most people start with a few minutes. The group is where it becomes daily.",
};

/* -------------------------------------------------------------------------- */
/*                                    FAQ                                     */
/* -------------------------------------------------------------------------- */

/**
 * The meditation answers are Savan's own experience from his Instagram Q&A.
 * Keep them as experience, not instructions.
 */
export const FAQ: Array<{ id: string; q: string; a: string }> = [
  {
    id: "q1",
    q: "Are you a therapist? Is this therapy?",
    a: "No. I'm a software engineer who has meditated for eight years and learned to listen. I don't diagnose or treat anything. A Clarity Call is one honest conversation about what's on your mind and what to do next. If therapy is the right place for what you're carrying, I'll tell you. If you're in crisis, please contact a professional. In India, Tele-MANAS is free on 14416, any time.",
  },
  {
    id: "q2",
    q: "What actually happens in a Clarity Call?",
    a: "You talk. I listen, without judging and without giving advice. I reflect back what I hear, we separate what's real from what's noise, and you leave with one clear next step. That's the whole hour.",
  },
  {
    id: "q3",
    q: "Why ₹500? Is there a free call?",
    a: "There's no free call. ₹500 is a small, real commitment so we both show up. It's ₹500 for 60 minutes, one to one.",
  },
  {
    id: "q4",
    q: "Do I need to meditate to work with you?",
    a: "No. Most people who call have never meditated or stopped long ago. The call is a conversation, not a meditation session.",
  },
  {
    id: "q5",
    q: "Can you teach me Vipassana? Where should I begin?",
    a: "I'm not a teacher. The easiest way to learn is a 10-day Vipassana course near you. The teacher and the environment give you everything you need, and the courses run on donations. I'm happy to tell you what mine were like.",
  },
  {
    id: "q6",
    q: "What has meditation actually changed for you?",
    a: "I sleep better, I'm calmer, and I can focus on work for hours. I use my phone far less. I worry less about what people think of me. I still get negative thoughts every day. They just don't run the day anymore.",
  },
  {
    id: "q7",
    q: "How do you find 2 hours a day with a full-time job?",
    a: "I don't find it, I protect it. Some days it's split into two sittings. I've sat on a bus and during an office offsite. I didn't start here. I began with 30 minutes, did an hour a day for seven years, and only then moved to two.",
  },
  {
    id: "q8",
    q: "I stopped meditating. How do I restart?",
    a: "Smaller than feels useful. What worked for me: one minute a day, same place, same time, for 30 days before adding more. And when I miss a day, I sit the next day without making it a story.",
  },
  {
    id: "q9",
    q: "What is the 3-month program?",
    a: "Three months to build a daily meditation habit that lasts, and to clear what's been clouding your mind along the way. You get twelve one-to-one sessions, a daily WhatsApp check-in group, direct support from me between sessions, and weekly and monthly reviews. The plan is built around your routine. It always begins with a Clarity Call.",
  },
  {
    id: "q10",
    q: "I'm not in India. Can we still talk?",
    a: "Yes. Message me and we'll find a time that works across time zones and sort out payment.",
  },
  {
    id: "q11",
    q: "How do I book?",
    a: 'Tap "Book on WhatsApp" on this site, or DM the word "CLARITY" to @sitwithsavan on Instagram. I reply personally, we fix a time, you pay ₹500, and I send the call link.',
  },
  {
    id: "q12",
    q: "Are you a guru?",
    a: "No. I'm an engineer who sits two hours every day and shares what I actually see. I still have fears, insecurities and bad days.",
  },
  {
    id: "reschedule",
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
 * Each entry is a real post from @sitwithsavan: the cover photo is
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
    src: "/photos/instagram/insta-7-reel.jpg",
    href: "https://www.instagram.com/reel/DX1YfQtTrae/",
    caption: "Day 19 · 2-hour Vipassana sit.",
    kind: "reel",
  },
];

/* -------------------------------------------------------------------------- */
/*                        DAY 202 REEL (home, after "Is this you?")           */
/* -------------------------------------------------------------------------- */

export const DAY_202_REEL = {
  eyebrow: "From @sitwithsavan",
  heading:
    "I'm not a guru. I'm an engineer who has sat 2 hours every day, and I'm sharing what I actually see.",
  // A poster rather than Instagram's embed, because the embed shows like counts.
  reelUrl: "https://www.instagram.com/reel/DgU1VHGBZ-R/",
  posterSrc: "/photos/instagram/day-202-reel.jpg",
  posterAlt:
    "Day 202 of a 2-hour Vipassana sit: Savan sitting cross-legged on a cushion beside a laptop timer reading 02:00:18",
  linkLabel: "Watch the daily sits on @sitwithsavan",
  linkHref: SITE.instagramUrl,
};
