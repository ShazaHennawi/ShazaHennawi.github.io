/* =====================================================================
   SITE CONTENT — edit this file to update your website.
   ---------------------------------------------------------------------
   • To ADD something: copy one { ... } block, paste it, change the text.
   • To REMOVE something: delete its { ... } block (and the comma after).
   • To REORDER: move blocks up or down.
   • Images go in /assets/img/... and you point to them by path.
   Save, refresh the browser — done. No build step.
   ===================================================================== */

const SITE = {
  name: "Shaza Hennawi",
  email: "shaza.hennawi.sh@gmail.com",
  // CVs shown under the "My CV" button. Put the PDFs in assets/cv/.
  // With one CV the button opens it directly; with several it shows a small menu.
  cvs: [
    { label: "Product Designer CV", url: "assets/cv/Shaza_Hennawi_CV_Product_Designer.pdf" },
    { label: "Visual Designer CV",  url: "assets/cv/Shaza_Hennawi_CV_Visual_Designer.pdf" },
  ],

  // Social links on the About page. Leave url as "" to hide one.
  // handle and text are shown next to the icon.
  socials: [
    { icon: "instagram", url: "https://instagram.com/shaza_studioo", handle: "@shaza_studioo", text: "Design carousels, posters and visual experiments" },
    { icon: "linkedin",  url: "https://www.linkedin.com/in/shaza-hennawi-b8a890184/", handle: "Shaza Hennawi", text: "My work experience and thoughts on product design" },
    { icon: "tiktok",    url: "", handle: "", text: "" },
    { icon: "pinterest", url: "", handle: "", text: "" },
  ],

  // Instagram-style preview grid under the social links (6 images work best).
  // Each tile links to your Instagram. Leave the list empty to hide the grid.
  instagramPreview: [
    "assets/img/graphics/ketchup-1.jpg",
    "assets/img/graphics/stay-human-1.jpg",
    "assets/img/graphics/peak-end-1.jpg",
    "assets/img/graphics/stay-human-2.jpg",
    "assets/img/graphics/extra-click-1.jpg",
    "assets/img/graphics/stay-human-5.jpg",
  ],

  // Contact form. Messages are delivered to your inbox by FormSubmit (formsubmit.co,
  // no account needed). Leave formEndpoint empty to open the visitor's email app instead.
  formEndpoint: "https://formsubmit.co/ajax/shaza.hennawi.sh@gmail.com",
};

/* ---------------------------------------------------------------------
   LIVING ROOM (home page) speech bubbles
   --------------------------------------------------------------------- */
const ROOM = {
  day: {
    intro: [
      "Hey!",
      "Welcome to the living room of a product designer ✨",
      "It reacts ⚡️ It teaches 🧩 It plays 🎮.",
      "That’s how I build products too.",
      "Scroll. Hover. Click. Stay curious. 👀",
    ],
    plantThirsty: "I am\nthirsty 🌱\nWater me\nplease 🥹",
  },
  night: {
    intro: [
      "It’s getting late 🌙",
      "I need some rest now 😴",
      "Could you turn the TV off, please? 📺",
      "Let’s save a little electricity 🌱⚡",
      "Good night 🌙",
    ],
    plantThirsty: "A little water?\nBefore bed\nplease 🌱🤍",
  },
  plantHappy: "Ahh 😌\nRefreshing\nThank you 💚",

  // Clicking the snack cabinet
  stash: "You found my\nhidden stash! 🍫\nTake one.\nI won’t tell 🤫",

  // Clicking the figurine on the bookshelf
  figure: "Always.",

  // The little snake by the plant. Each click shows the next line.
  snake: {
    day: [
      "Psst… you can\nunderstand me?\nSsseems you\nspeak snake 🐍",
      "Don’t mind me.\nI’m guarding the\nsnacks in the\ncabinet 🍪",
      "If I had a house,\nit’d be the one with\nthe best typography ✨",
      "Hiss-tory lesson:\nevery great product\nstarts as a\nmessy sketch ✏️",
      "Click the sofa.\nSsshaza has\nssstories 🛋️",
    ],
    night: [
      "Ssshh… the room\nis sssleeping 🌙",
      "Even ssnakes need\nbeauty sleep 😴",
      "Turn off the TV,\nhuman. Pleassse 📺",
    ],
  },
};

/* ---------------------------------------------------------------------
   FEATURED PROJECTS (projects.html) — shown as folder cards
   ---------------------------------------------------------------------
   Cards are numbered automatically (01, 02, …) in the order below.
   color     : folder colour (any CSS colour)
   ink       : text colour on that folder (use a dark shade of the folder colour)
   category  : text on the folder tab
   title     : one-line description
   year      : optional, e.g. "2025" — leave "" to hide
   media     : { type: "monitor", src: "screenshot.jpg" }  → shown inside a monitor
               { type: "image",   src: "phone.png" }       → shown as-is
   live      : optional link people can use → shown as a "live ↗" sticker
               e.g. { label: "live", url: "https://..." }   (or null for none)
   caseStudy : optional page on THIS site, e.g. "researchpreneurs.html"
   --------------------------------------------------------------------- */
const PROJECTS = [
  { // Skyfy
    color: "#ffd640", ink: "#633806",
    category: "UX/UI design",
    title: "B2B e-commerce dashboard and automation platform",
    year: "2022",
    media: { type: "monitor", src: "assets/img/projects/skyfy-screen.jpg" },
    live: { label: "live", url: "https://skyfy.me/" },
  },
  { // Researchpreneurs
    color: "#efedff", ink: "#3c3489",
    category: "Brand and UX redesign",
    title: "A global R&D marketplace connecting startups and businesses with vetted experts",
    year: "2025",
    media: { type: "monitor", src: "assets/img/projects/researchpreneurs-screen.jpg" },
    live: { label: "live", url: "https://researchpreneurs.com/" },
    caseStudy: "researchpreneurs.html",
  },
  { // La Famiglia
    color: "#ffd9c7", ink: "#7a2a12",
    category: "Interactive web design",
    title: "A playful trattoria website: meet the family, rearrange the family wall and beat Grandpa at Pasta Tris",
    year: "",
    media: { type: "monitor", src: "assets/img/projects/la-famiglia-screen.jpg" },
    live: { label: "live", url: "https://lafamiglia5.netlify.app/" },
  },
  { // This living room portfolio
    color: "#defbff", ink: "#085041",
    category: "Interactive web design",
    title: "A living room that lives inside your browser, where exploration replaces navigation",
    year: "",
    media: { type: "monitor", src: "assets/img/projects/living-room-screen.jpg" },
    live: null,
  },
  { // HML Facility Management
    color: "#d5f9e0", ink: "#27500a",
    category: "Mobile app design",
    title: "Connecting blue-collar workers with service opportunities in the UAE",
    year: "2022",
    media: { type: "image", src: "assets/img/projects/hml-phone.png" },
    live: { label: "live app", url: "https://play.google.com/store/apps/details?id=com.bluetech.hmluser&hl=en" },
  },
  { // Pass2Past
    color: "#f6e7c8", ink: "#5a3a0a",
    category: "UI design",
    title: "A time-travel app: walk to a portal and see your street as it looked decades ago",
    year: "",
    media: { type: "image", src: "assets/img/projects/pass2past-phone.jpg" },
    live: { label: "live app", url: "https://play.google.com/store/apps/details?id=com.uranus.pass2past&hl=en" },
  },
];

/* ---------------------------------------------------------------------
   GRAPHIC & ANIMATION PROJECTS (graphics.html)
   Shown as a grid of pinned cards. Clicking a card opens it big.
   type  : "image", "video" or "carousel"
   title : name shown under the card (and in the big view)
   kind  : filter group: "Carousels", "Animation" or "Posters & art"
           (left out → chosen from the type)
   wide  : true → the card spans the full row (good for landscape videos)
   • video    : poster = still image shown before it plays (optional).
                On the card it plays silently; in the big view with sound.
   • carousel : list the slides in order: slides: ["a.jpg", "b.jpg", ...]
   --------------------------------------------------------------------- */
const GRAPHICS = [
  { type: "carousel", title: "Product design explained by a ketchup bottle",
    slides: [
      "assets/img/graphics/ketchup-1.jpg",
      "assets/img/graphics/ketchup-2.jpg",
      "assets/img/graphics/ketchup-3.jpg",
      "assets/img/graphics/ketchup-4.jpg",
      "assets/img/graphics/ketchup-5.jpg",
      "assets/img/graphics/ketchup-6.jpg",
      "assets/img/graphics/ketchup-7.jpg",
      "assets/img/graphics/ketchup-8.jpg",
      "assets/img/graphics/ketchup-9.jpg",
    ] },
  { type: "carousel", title: "How to stay human in the age of AI", kind: "Posters & art",
    slides: [
      "assets/img/graphics/stay-human-1.jpg",
      "assets/img/graphics/stay-human-2.jpg",
      "assets/img/graphics/stay-human-3.jpg",
      "assets/img/graphics/stay-human-4.jpg",
      "assets/img/graphics/stay-human-5.jpg",
      "assets/img/graphics/stay-human-6.jpg",
    ] },
  { type: "video", title: "Red tray animation", src: "assets/media/red-tray.mp4", poster: "assets/img/graphics/red-tray-poster.jpg" },
  { type: "video", title: "CARFAX logo animation", src: "assets/media/graphic-loop.mp4", wide: true },
  { type: "video", title: "Uranus ad", src: "assets/media/uranus-ad.mp4", poster: "assets/img/graphics/uranus-poster.png" },
  { type: "image", title: "Felt", src: "assets/img/graphics/felt.jpg" },
  { type: "carousel", title: "The peak-end rule",
    slides: [
      "assets/img/graphics/peak-end-1.jpg",
      "assets/img/graphics/peak-end-2.jpg",
      "assets/img/graphics/peak-end-3.jpg",
      "assets/img/graphics/peak-end-4.jpg",
    ] },
  { type: "carousel", title: "I’ll defend the extra click",
    slides: [
      "assets/img/graphics/extra-click-1.jpg",
      "assets/img/graphics/extra-click-2.jpg",
      "assets/img/graphics/extra-click-3.jpg",
      "assets/img/graphics/extra-click-4.jpg",
    ] },
  { type: "video", title: "CARFAX wheel loop", src: "assets/media/carfax-wheel.mp4", wide: true },
  { type: "carousel", title: "Social media work for clients, before AI",
    slides: [
      "assets/img/graphics/social-1.jpg",
      "assets/img/graphics/social-2.jpg",
      "assets/img/graphics/social-3.jpg",
      "assets/img/graphics/social-4.jpg",
      "assets/img/graphics/social-5.jpg",
    ] },
];

/* ---------------------------------------------------------------------
   ABOUT PAGE
   --------------------------------------------------------------------- */
const SKILLS = [
  { title: "UX & UI Design", image: "assets/img/about/skill-ux-ui.png",
    text: "User research, information architecture, user flows and high-fidelity interfaces, guided by usability testing, A/B tests and behavioural data. Accessible by default (WCAG, ARIA, reduced motion)." },
  { title: "Product Design", image: "assets/img/about/skill-product.png",
    text: "End-to-end products from discovery and MVP scoping to rapid prototyping, design systems and developer handoff, across websites, apps and data-heavy B2B tools." },
  { title: "Visual, Brand & Motion Design", image: "assets/img/about/skill-visual-motion.png",
    text: "Brand identities, logos, typography and colour systems, iconography, infographics, social and print assets, plus motion graphics, short-form animation and micro-interactions." },
  { title: "Design Systems & Code", image: "assets/img/about/skill-web.png",
    text: "Figma component and token libraries, interaction and motion standards, and responsive sites prototyped and built directly in code with Claude Code and LLM APIs." },
];

// Icons available: tv-yellow, tv-mint, tv-blue, tv-pink, tv-green, tv-lime
const EXPERIENCE = [
  { role: "Founder & Designer", company: "Shaza Studio, Berlin", dates: "2026 – Present", icon: "tv-pink",
    text: "Run an independent design studio creating brand identities, logos, social media posts and assets, animations and print layouts for clients." },
  { role: "UX/UI Designer (Freelance)", company: "ResearchPreneurs", dates: "Aug 2025 – Oct 2025", icon: "tv-yellow",
    text: "Sole designer, working directly with the founders to lead a full product rebrand and a cohesive web ecosystem. Redesigned onboarding and expert-matching flows through AI-assisted prototyping in Figma Make and usability testing, improving task-completion rates." },
  { role: "Interaction Designer", company: "CARFAX Europe, Berlin", dates: "2023 – 2025", icon: "tv-mint",
    text: "Ran user research across multiple markets and shipped improvements to multi-step, responsive journeys built to WCAG standards. Used A/B tests and behavioural data to improve conversion, and grew the Figma component and design-token library with new motion standards." },
  { role: "UX/UI Designer", company: "DIB GmbH", dates: "2022 – 2023", icon: "tv-blue",
    text: "Owned Skyfy, a B2B e-commerce analytics platform, from concept to launch with a design system built from zero. Skyfy delivers an average 30% lift in shop sales and saves merchants about 10 hours per week." },
  { role: "UX Designer", company: "Blue-Tech Company", dates: "2022", icon: "tv-green",
    text: "Designed and shipped a mobile-first, bilingual (Arabic/English) repair-service app for the UAE market, across right-to-left and left-to-right layouts." },
  { role: "Visual & Motion Designer", company: "Uranus Digital Marketing Agency", dates: "2021 – 2022", icon: "tv-lime",
    text: "Created marketing visuals, newsletters, infographics, iconography, motion graphics and social video for client campaigns, including custom graphics for PASS2PAST, a Valencia tourism app." },
];

const TECH_STACK = [
  { title: "Design & Prototyping", tools: "Figma (components, variables, tokens, libraries) · Adobe Illustrator · Photoshop · InDesign · XD" },
  { title: "Motion & Video",       tools: "After Effects · Premiere Pro · Micro-interactions" },
  { title: "AI-Assisted Design",   tools: "Claude Code · Claude Design · Cursor · Figma Make · v0 · Stitch · UX Pilot · Nano Banana · Canva Magic Studio" },
  { title: "Code & AI Engineering", tools: "HTML · CSS · JavaScript · SQL · LLM APIs · AI agents · Prompt engineering" },
  { title: "Languages",            tools: "English (C1) · Arabic (native) · German (A2, working toward B1)" },
];

// Each string is one paragraph. Use \n for a line break inside a paragraph.
const BEHIND_THE_ROOM = [
  "I didn’t arrive at design through a straight line.\nIt was more like a collection of detours, experiments, and curious side quests that slowly started to talk to each other.",
  "I’ve moved between worlds. Graphic design, UX/UI, animation, storytelling, research, and interactive systems. Each experience left a fingerprint. Some taught me structure, some taught me empathy, some taught me how delightful chaos can be when it’s guided by intention.",
  "My way of thinking is a collage.\nI borrow from everything I’ve learned, seen, tested, and broken.",
  "I connect patterns that don’t always look related at first. That’s where my ideas come from. Slightly chaotic, deeply intentional, and always original.",
  "I’m passionate about creating digital experiences that feel alive. Products that react, teach, and invite curiosity. Interfaces that don’t just work, but communicate, surprise, and make people feel something while using them.",
  "Design, for me, is not about perfection.\nIt’s about clarity born from complexity. Turning noise into meaning. Making systems feel human.",
  "This space is a reflection of how I think, how I design, and how I explore.",
];
