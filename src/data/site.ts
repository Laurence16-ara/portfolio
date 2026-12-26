/* ==================================================================
   SITE CONTENT — laurencemaligaya.com
   ------------------------------------------------------------------
   Almost every update to the portfolio happens in THIS file:
   - add or edit a project ............ PROJECTS
   - change your stats ................ STATS
   - add a review ..................... REVIEWS
   - change contact links ............. CONTACT
   The page layouts read from here, so you rarely need to touch them.
   ================================================================== */

/* ---------- Types (you don't need to edit these) ---------- */

export interface Spec {
  label: string;
  value: string;
  /** show 5 stars before the value */
  stars?: boolean;
  href?: string;
}

export interface Shot {
  src: string;
  caption: string;
  /** text shown in the browser-frame bar, e.g. a URL */
  frame?: string;
  /** a full-page screenshot: shown in a frame you can scroll inside */
  scroll?: boolean;
  /** replaces the green "LIVE" label in the frame, e.g. "Sample data" */
  tag?: string;
}

export interface WorkflowStep {
  kind: "trigger" | "action" | "wait" | "check" | "end";
  label: string;
  /** small second line, e.g. "Yes → stop. No → keep going." */
  detail?: string;
  /** numbered marker that matches a note below the workflow */
  note?: number;
  /** for checks with several paths */
  branches?: { when: string; then: string }[];
}

export interface Workflow {
  title: string;
  intro: string;
  steps: WorkflowStep[];
  notes?: { title: string; text: string }[];
  /** special hand-drawn diagram shown on large screens */
  diagram?: "apex-lead-nurture";
}

export interface Project {
  /** the web address of the project page: /work/<slug> */
  slug: string;
  code: string;
  kind: "client" | "demo";
  /** featured client projects get a large case on the homepage */
  featured?: boolean;
  /** big title on the project page */
  name: string;
  /** headline of the large case on the homepage */
  title: string;
  category: string;
  /** "System" column in the homepage index */
  system: string;
  /** "What's inside" column in the homepage index */
  inside: string;
  badge: string;
  summary: string;
  /** small image in the homepage index */
  thumbnail?: string;
  /** screenshots. The first one is shown large. */
  images?: Shot[];
  /** optional heading above the screenshots on the project page */
  gallery?: { title: string; intro?: string };
  /** main button. `note` is the small line under it (defaults to the web address). */
  primaryLink?: { label: string; href: string; note?: string };
  links?: { label: string; href: string }[];
  specs: Spec[];
  /** specs shown on the homepage case (defaults to `specs`) */
  caseSpecs?: Spec[];
  timeline?: {
    title: string;
    intro?: string;
    items: { date: string; title: string; text: string; result: string }[];
  };
  problem?: string;
  solution?: string;
  workflows?: Workflow[];
  pipeline?: string[];
  orderForm?: { title: string; intro?: string; items: { title: string; text?: string }[] };
  steps?: { title: string; items: { title: string; text: string }[] };
  quotes?: { text: string; source: string; rating?: number }[];
  /** line on the orange strip at the bottom of the project page */
  ctaLine: string;
}

/* ---------- You ---------- */

export const PROFILE = {
  name: "Laurence Maligaya",
  role: "GHL Specialist",
  roleLong: "GoHighLevel Specialist",
  location: "Santa Rosa, Laguna, PH",
  timezone: "UTC+8",
  domain: "laurencemaligaya.com",
  /** your portrait. Swap the URL to change the photo. */
  portrait: "/images/portrait.webp",
  /** used only if the portrait above fails to load (your current photo) */
  portraitFallback: "https://assets.cdn.filesafe.space/9tQkDHB9yoFf7gva7zy7/media/6a77e7c703343f290f809c82.png",
  /** true = black & white portrait, false = full colour */
  portraitBlackAndWhite: true,
};

/** what Google and link previews show for the homepage */
export const SEO = {
  url: "https://laurencemaligaya.com",
  title: "Laurence Maligaya · GoHighLevel Specialist",
  description:
    "GoHighLevel specialist building funnels, pipelines and automated follow-up for home service businesses and agencies. Top Rated Plus on Upwork, 100% Job Success.",
};

export const HERO = {
  headline: "GoHighLevel systems that book the job.",
  intro:
    "I build the funnels, pipelines and automated follow-up behind home service businesses and the agencies that market them. Every path is tested before it goes live.",
};

/* ---------- Stats strip under the hero ---------- */

export const STATS: Spec[] = [
  { label: "Job Success", value: "100%" },
  { label: "Upwork status", value: "Top Rated Plus" },
  { label: "Client rating", value: "5.0" },
  { label: "Upwork hours", value: "7,000+" },
];

export const CERTIFICATION = {
  label: "GHL Champ certified",
  items: ["Funnels", "Workflows", "CRM & Pipeline"],
  href: "https://my-certificates.com/certificates/6a64230e8f3630ada9e02d73",
};

/* ---------- Contact ---------- */

export const CONTACT = {
  replyTime: "Usually within 4 hours",
  upwork: "https://www.upwork.com/freelancers/~011be8c77f9d0a9870",
  email: "jlmaligaya15@gmail.com",
  whatsapp: "+63 998 331 8560",
  whatsappLink: "https://wa.me/639983318560",
  linkedin: "https://www.linkedin.com/in/laurence-maligaya-760619149",
  linkedinShort: "in/laurence-maligaya",
  facebook: "https://www.facebook.com/JL16.Maligaya",
  facebookShort: "facebook.com/JL16.Maligaya",
};

/* ---------- Discovery call (GoHighLevel calendar) ---------- */

export const BOOKING = {
  /** text on the main buttons (header, hero, project pages) */
  button: "Book a call",
  heading: "Book a discovery call.",
  intro:
    "Pick a time that suits you. We'll look at how leads reach you today, where they slip, and what I'd build first.",
  steps: ["Pick a day and time", "Add your details", "Get your confirmation"],
  /** your GoHighLevel booking widget */
  calendar: "https://link.funnelgenie.io/widget/bookings/discovery-call-with-laurence-m",
  /** GoHighLevel script that sizes the calendar to fit */
  embedScript: "https://link.funnelgenie.io/js/form_embed.js",
};

/* ---------- Chat widget (GoHighLevel Conversation AI) ---------- */

export const CHAT = {
  /** GoHighLevel chat widget, answered by the "Laurence Maligaya" AI agent */
  loader: "https://widgets.leadconnectorhq.com/loader.js",
  resources: "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
  widgetId: "6b26382b890dfd104a24fd20",
};

/* ---------- Voice AI demo (GoHighLevel Voice AI chat widget, inline) ---------- */

export const VOICE = {
  /** Inline Voice AI widget, answered by the "Laurence Maligaya Voice" agent */
  widgetId: "6b276cd69d463bb170932e51",
  eyebrow: "Live demo · Voice AI",
  title: "Don't read about it. Talk to it.",
  intro:
    "This is my GoHighLevel Voice AI agent, trained on how I work. Tap the mic and ask about funnels, follow-up or pricing. It can book, move or cancel a discovery call on my real calendar.",
  offer: "I can set up the same voice agent for your business, inside your own GHL account.",
  note: "Uses your browser's microphone. Calls through this widget aren't recorded.",
};

/* ---------- AI agent case study (/ai-agent) ----------
   The call is Laurence's own test call from Dec 20, 2026, shortened. */

export const AI_AGENT = {
  title: "Read a call my AI took.",
  metaTitle: "Read a call my AI took",
  description:
    "A real test call with the GoHighLevel Voice AI agent on my own site: how it answers, checks my calendar and books, and what broke when I tested it.",
  intro:
    "I called it myself to test it. This is what it said, shortened a little. This runs on my own site. It's not a client project.",
  tryButton: "Talk to it yourself",
  /** Link to this page from the homepage voice section */
  homeLink: "Read a call it took",
  call: [
    { from: "ai", text: "Hey, it's Laurence. What can I help you with?" },
    { from: "me", text: "I needed help with workflow automation." },
    {
      from: "ai",
      text: "Got it, you need help with a GoHighLevel workflow automation. That's something I work on. Want to hop on a free 30-minute call so I can look at your setup and show you what I'd build?",
      note: { title: "It gets to the point", text: "It says back what you need, then offers the call. No long pitch." },
    },
    { from: "me", text: "Yeah. When are you free?" },
    {
      from: "ai",
      text: "I have Monday, December twenty-first at seven, eight, or nine p.m. Los Angeles time. That's nine, ten, or eleven p.m. for you. Which works?",
      note: { title: "It read my real calendar", text: "Only open times, said in both time zones." },
    },
    { from: "me", text: "Can we do eight thirty PM?" },
    {
      from: "ai",
      text: "Eight thirty p.m. Minnesota time isn't an open slot. The closest I have is nine p.m. your time on Monday. Would that work?",
      note: { title: "It didn't just say yes", text: "That time wasn't open, so it offered the closest one." },
    },
    { from: "me", text: "Yeah. Sure." },
    {
      from: "ai",
      text: "You're booked for Monday, December twenty-first at nine p.m. Minnesota time. That's seven p.m. Los Angeles time.",
      note: { title: "Booked", text: "The call went straight onto my calendar." },
    },
  ] as { from: "ai" | "me"; text: string; note?: { title: string; text: string } }[],
  brokeTitle: "What broke when I tested it.",
  broke: [
    {
      title: "It booked the wrong day",
      text: "The chat was changing the time zone before booking. Now it books the exact slot the calendar gave it.",
    },
    {
      title: "It asked too many questions",
      text: "The first voice version wanted to know all about your business. Now it only asks what you need help with.",
    },
    {
      title: "It couldn't cancel",
      text: "My calendar won't cancel without a reason, and I'd told the chat not to ask. Now it asks once, and any short answer works.",
    },
  ],
  cta: "Want one that answers for your business?",
};

/* ---------- Privacy page (/privacy) ---------- */

export const PRIVACY = {
  title: "Privacy",
  updated: "December 24, 2026",
  description: "What laurencemaligaya.com collects when you book a call, chat or use the voice demo, and how to have it deleted.",
  intro: "Short version: I only use what you send me to reply to you and run our call. I don't sell it.",
  sections: [
    {
      title: "What I collect",
      text: [
        "Booking a call: your name, contact details, the time you pick and anything you write in the form.",
        "Using the chat: your messages and any contact details you share.",
        "Talking to the voice demo: your browser asks before it turns on the microphone. Calls through the widget aren't recorded, but a written transcript or summary may be saved, along with any booking details you give.",
        "Emailing or messaging me: whatever you send.",
      ],
    },
    {
      title: "How I use it",
      text: [
        "To reply to you, prepare for our call, send booking confirmations and reminders, and do the work if you hire me.",
        "The chat and voice demo are answered by AI agents I set up. I may read those conversations to follow up with you and to fix mistakes the agents make.",
      ],
    },
    {
      title: "Who else handles it",
      text: [
        "The calendar, chat and voice demo run on HighLevel, so what you enter there is stored in my HighLevel account. HighLevel uses its own service providers to run them.",
        "The site is hosted on GitHub Pages and loads its fonts from Google. Like most web services, they can see your IP address and browser type.",
        "I don't run ads or my own analytics on this site. The HighLevel tools may store cookies or similar data in your browser so they work.",
      ],
    },
    {
      title: "How long I keep it",
      text: ["For as long as I need it to talk or work with you, or to keep business records. Ask me to delete it sooner and I will, unless the law says I have to keep it."],
    },
    {
      title: "Your choices",
      text: ["You can ask to see, correct or delete what I have about you. I'm based in the Philippines, so your details may be handled there and in the countries where these tools run."],
    },
  ],
};

/* ---------- About + questions (homepage, laid out like a GHL contact record) ---------- */

export const ABOUT = {
  title: "You check your leads. Check me too.",
  tags: ["Funnels", "Workflows"],
  /** black tag after the others */
  status: "Open for builds",
  fields: [
    { label: "Role", value: "GoHighLevel specialist" },
    { label: "Based in", value: PROFILE.location },
    { label: "Before GHL", value: "3 years in conversational sales" },
    { label: "Studied", value: "BS Information Technology, PUP" },
    { label: "Replies", value: CONTACT.replyTime },
    { label: "Upwork", value: "Top Rated Plus, 100% Job Success" },
  ] satisfies Spec[],
  noteLabel: "Pinned note",
  note: "I'm Laurence. I build GoHighLevel funnels and follow-up from Santa Rosa, Laguna, in the Philippines. Before this I spent three years in conversational sales, talking to leads all day. I learned what gets a reply and what makes people go quiet. I also have an IT degree, so I like knowing why something broke.",
  questions: [
    {
      q: "Whose account is it built in?",
      a: "Yours. Your funnels, workflows and contacts stay in your GHL account, and you keep all of it.",
    },
    {
      q: "How do you charge?",
      a: "Fixed price or hourly, whichever fits the job. Either way, you see the scope and the cost before I start.",
    },
    {
      q: "How long does a build take?",
      a: "It depends on the scope: how many pages, workflows and fixes you need. I give you a date once we've talked it through.",
    },
    {
      q: "What do you need from me?",
      a: "Access to your GHL account, your offer, and your logo and photos. If something's missing, we sort it out on the call.",
    },
    {
      q: "How do you test it?",
      a: "I run every path myself first: forms, emails, texts, bookings. Then a real lead gets to touch it.",
    },
    { q: "What happens after launch?", a: "You get written notes on what I built and how to change it. If something I built breaks in the first 30 days, I fix it for free." },
    {
      q: "You're in the Philippines. Does that work?",
      a: "Yes. I usually reply within 4 hours, and the calendar shows call times in your time zone.",
    },
  ],
};

/* ---------- Section headings on the homepage ---------- */

export const SECTIONS = {
  work: "Client work first. Then complete demo builds.",
  moreClientWork: "More client work",
  demos: "Demo builds",
  demosNote: "Complete systems built end to end, not client work",
  process: "How a build runs.",
  reviewsGhl: "GoHighLevel client reviews · Upwork",
  reviewsEarlier: "Earlier freelance work · Upwork",
  contact: "Leads going cold? Let's talk.",
  contactIntro:
    "Message me wherever suits you. Tell me what you use GoHighLevel for and where leads are slipping, and I'll tell you what I'd fix first.",
};

/* ---------- How a build runs ---------- */

export const PROCESS = [
  { title: "Scope", text: "We map how leads reach you today and where they stall." },
  { title: "Build in your account", text: "Funnel, pipeline and workflows, all inside your GHL. You own it." },
  { title: "Test every path", text: "Test leads go through every branch before a real one does." },
  { title: "Launch", text: "We go live, and everything stays in your account." },
];

/* ---------- Reviews ---------- */

export const REVIEWS = {
  ghl: [
    {
      text: "Laurence is a talented, knowledgeable, and resourceful professional who is an absolute pleasure to work with. I particularly appreciate his technical expertise, intelligence, and ability to find practical solutions. I highly recommend him and look forward to continuing our professional relationship.",
      source: "The French Perspective · VSL page update",
      rating: 5,
    },
    {
      text: "Working with Laurence has been refreshing. He was able to audit my previous funnel, clean up the issues, and fix the mess left behind. I really appreciate his attention to detail and professionalism.",
      source: "The French Perspective · Funnel A repair & cleanup",
      rating: 5,
    },
    {
      text: "Was able to produce a great website even with my less than perfect guidance. Really able to look at the big picture!",
      source: "Desert Flour Desserts · Website design & build",
      rating: 5,
    },
    {
      text: "I'm very satisfied with Laurence's work. He was thorough, detail-oriented, and professional throughout the entire process. He identified issues that had been overlooked, fixed them carefully, and provided clear documentation of what was done. I'm planning to keep Laurence as one of my go-to people for future technical work. I highly recommend him to anyone looking for quality work, reliability, and professionalism.",
      source: "The French Perspective · GHL funnel QA audit",
      rating: 5,
    },
  ],
  earlier: [
    { text: "Responsive, proactive, protective of your brand. Very good at what he does.", source: "Upwork client" },
    {
      text: "Very attentive and flexible. I highly recommend him and will be hiring him again!",
      source: "Upwork client",
    },
    { text: "Amazing to work with! Would highly recommend.", source: "Upwork client" },
  ],
};

/* ---------- Homepage (LM Pipeline design) ---------- */

export const HOME = {
  badge: "GHL specialist · open for builds",
  headlineLead: "I turn leads into",
  headlineAccent: "booked jobs",
  intro:
    "GoHighLevel funnels, pipelines and follow-up for home service businesses and the agencies behind them. Built in your account. Tested before a real lead touches it.",
  /** the strip under the hero, styled like pipeline stages. `won` = the orange last stage */
  stages: [
    { label: "Stage 1 · Upwork hours", value: "7,000+" },
    { label: "Stage 2 · Upwork jobs", value: "25" },
    { label: "Stage 3 · Reply time", value: "< 4 hrs" },
    { label: "Won · GHL reviews", value: "5.0 × 4", won: true },
  ],
};

/** "Who I've built for." One block of color per client on the homepage.
    To add a client: copy a block, pick a `color`, and save a tall phone screenshot of the page
    (538 x 2600) as public/images/work-<name>.webp. The order here is the order on the site. */
export interface WorkItem {
  name: string;
  text: string;
  /** short note under the text */
  note: string;
  color: string;
  /** true = dark text, for light colors */
  darkText?: boolean;
  image: string;
  /** project page from PROJECTS, or */
  slug?: string;
  /** a link to the live site, for a client without a project page */
  href?: string;
}

export const WORK: { title: string; items: WorkItem[]; next: { name: string; title: string; button: string } } = {
  title: "Who I've built for",
  items: [
    {
      name: "The French Perspective",
      text: "I checked the tracking, repaired the funnel, then built this sales page and tested it against the old one.",
      note: "Repeat client, 5.0 on Upwork",
      color: "#B40418",
      image: "/images/work-the-french-perspective.webp",
      slug: "the-french-perspective",
    },
    {
      name: "Desert Flour Desserts",
      text: "A bakery website with one order form for cakes, cupcakes and cookies.",
      note: "5.0 on Upwork",
      color: "#F2B3CA",
      darkText: true,
      image: "/images/work-desert-flour-desserts.webp",
      slug: "desert-flour-desserts",
    },
    {
      name: "Bemunchie",
      text: "I fixed the broken buttons and phone layouts on three funnel pages, plus the SEO titles.",
      note: "Funnel repair",
      color: "#F58A2E",
      darkText: true,
      image: "/images/work-bemunchie.webp",
      slug: "bemunchie",
    },
    {
      name: "CH Construction",
      text: "A full website for an Arizona design-build contractor, with a blog, a gallery and one consultation form behind every button.",
      note: "Launching soon",
      color: "#1D2070",
      image: "/images/work-ch-construction.webp",
      slug: "ch-construction",
    },
  ],
  /** the last block, which always stays at the end */
  next: { name: "Yours next?", title: "Your project goes here.", button: "Book a call" },
};

/** "Read it like a workflow." Oldest first. */
export const HISTORY = [
  { date: "Aug 2026", title: "Funnel repair + SEO", client: "Bemunchie" },
  { date: "Sep 2026", title: "Funnel QA audit", client: "The French Perspective" },
  { date: "Oct 2026", title: "Funnel repair & cleanup", client: "The French Perspective" },
  { date: "Oct 2026", title: "Website + order form", client: "Desert Flour Desserts" },
  { date: "Nov 2026", title: "Website build", client: "CH Construction" },
  { date: "Dec 2026", title: "Course funnel", client: "The French Perspective" },
];

export const STACK = ["Funnels", "Workflows", "Pipelines", "Calendars", "Meta Pixel & CAPI", "Zapier", "Apollo"];

/* ---------- Projects ----------
   Order here = order on the site.
   kind: "client" for paid work, "demo" for demo builds.
   featured: true puts a client project in a big case on the homepage.
   Images: paste any image link, or put the file in /public/images and use "/images/name.webp".
*/

export const PROJECTS: Project[] = [
  {
    slug: "the-french-perspective",
    code: "C-01",
    kind: "client",
    featured: true,
    name: "The French Perspective",
    title: "The French Perspective: audit, repair, rebuild",
    category: "Repeat client · VSL funnel",
    system: "Audit, repair + new VSL page",
    inside: "Pixel QA · funnel fixes · A/B test",
    badge: "Repeat client · 4 projects",
    summary:
      "Four projects for an author who sells books through a VSL funnel: a tracking audit, a funnel repair, a new VSL page split-tested against the original, and a course funnel.",
    thumbnail: "/images/tfp-vsl.webp",
    images: [
      {
        src: "/images/tfp-vsl.webp",
        caption: "“The French Way Back to Desire” 5-book bundle VSL page",
        frame: "thefrenchperspective.com/vsl-v2-page",
      },
    ],
    primaryLink: {
      label: "View the VSL page",
      href: "https://thefrenchperspective.com/vsl-v2-page",
      note: "thefrenchperspective.com",
    },
    links: [
      { label: "VSL page (rebuilt)", href: "https://thefrenchperspective.com/vsl-v2-page" },
      { label: "Opt-in funnel (audited)", href: "https://thefrenchperspective.com/10-relationship-lessons" },
    ],
    specs: [
      { label: "Client", value: "The French Perspective" },
      { label: "Sells", value: "Books, through a VSL funnel" },
      { label: "Period", value: "Sep – Dec 2026" },
      { label: "Rating", value: "5.0 · 3 reviews", stars: true },
      { label: "Platform", value: "GoHighLevel" },
    ],
    timeline: {
      title: "Four projects, one client.",
      intro: "It started with an audit. The fixes came next, then a new VSL page and a course funnel.",
      items: [
        {
          date: "Sep 21–22",
          title: "Funnel QA audit",
          text: "Checked the Meta Pixel events (Lead, InitiateCheckout, Purchase) across the “10 Relationship Lessons” opt-in and checkout funnels, and documented every issue.",
          result: "★ 5.0",
        },
        {
          date: "Oct 1–2",
          title: "Funnel A repair & cleanup",
          text: "Fixed the opt-in redirect, Purchase event mapping and post-purchase redirect.",
          result: "★ 5.0",
        },
        {
          date: "Oct 2026",
          title: "New VSL page + A/B test",
          text: "Built the 5-book bundle page from the client's design, then split-tested it against the existing VSL.",
          result: "★ 5.0",
        },
        {
          date: "Dec 2026",
          title: "Course funnel",
          text: "Built a course funnel with a 2-payment checkout and a 7-email sequence.",
          result: "Built",
        },
      ],
    },
    quotes: [
      {
        text: "Laurence is a talented, knowledgeable, and resourceful professional who is an absolute pleasure to work with. I particularly appreciate his technical expertise, intelligence, and ability to find practical solutions. I highly recommend him and look forward to continuing our professional relationship.",
        source: "The French Perspective · VSL page update",
        rating: 5,
      },
      {
        text: "Working with Laurence has been refreshing. He was able to audit my previous funnel, clean up the issues, and fix the mess left behind. I really appreciate his attention to detail and professionalism.",
        source: "The French Perspective · Funnel A repair & cleanup",
        rating: 5,
      },
      {
        text: "I'm very satisfied with Laurence's work. He was thorough, detail-oriented, and professional throughout the entire process. He identified issues that had been overlooked, fixed them carefully, and provided clear documentation of what was done. I'm planning to keep Laurence as one of my go-to people for future technical work. I highly recommend him to anyone looking for quality work, reliability, and professionalism.",
        source: "The French Perspective · GHL funnel QA audit",
        rating: 5,
      },
    ],
    ctaLine: "Need your funnel audited or fixed?",
  },
  {
    slug: "desert-flour-desserts",
    code: "C-02",
    kind: "client",
    featured: true,
    name: "Desert Flour Desserts",
    title: "Desert Flour Desserts: website design & build",
    category: "Website design & build",
    system: "Website + custom order form",
    inside: "3 pages · order form · GHL",
    badge: "Paid client project",
    summary:
      "A full website for a dessert business: designed first, approved by the client, then built in GoHighLevel around a custom order form.",
    thumbnail: "/images/dfd-home.webp",
    images: [
      {
        src: "/images/dfd-home.webp",
        caption: "The live homepage, built in GoHighLevel",
        frame: "Desert Flour Desserts · Home",
      },
    ],
    gallery: {
      title: "Designed first, then built in GoHighLevel.",
      intro:
        "Every page was designed and approved before anything was built, so the client knew exactly what they were getting.",
    },
    primaryLink: {
      label: "View the site",
      href: "https://api.chhomeservices.com/preview/5UrNGwVIQeQ1riEuJZQw",
      note: "BUILT IN GOHIGHLEVEL",
    },
    specs: [
      { label: "Client", value: "Desert Flour Desserts" },
      { label: "Scope", value: "Full design + build" },
      { label: "Pages", value: "Home · Custom Order · Thank You" },
      { label: "Period", value: "Sep – Oct 2026" },
      { label: "Rating", value: "5.0", stars: true },
      { label: "Platform", value: "GoHighLevel" },
    ],
    caseSpecs: [
      { label: "Scope", value: "Full design + build" },
      { label: "Pages", value: "Home · Custom Order · Thank You" },
      { label: "Key feature", value: "Custom order form" },
      { label: "Process", value: "Mockups approved, then built" },
      { label: "Period", value: "Sep – Oct 2026" },
      { label: "Rating", value: "5.0", stars: true },
    ],
    orderForm: {
      title: "One form for every kind of order.",
      intro:
        "Built from the client's pricing guide, so customers pick exactly what they want and the request lands in GoHighLevel ready to quote.",
      items: [
        { title: "Cakes" },
        { title: "Cupcakes" },
        { title: "Decorated cookies" },
        { title: "Gourmet cookies", text: "Baked or take-and-bake, picked by flavor and quantity" },
        { title: "Thank-you page", text: "Confirms the request after submit" },
      ],
    },
    steps: {
      title: "How it ran.",
      items: [
        { title: "Design mockups", text: "Homepage and order form designed first." },
        { title: "Client approval", text: "Changes made at the mockup stage, where they're cheap." },
        { title: "Build in GoHighLevel", text: "Pages and form built to match the approved design." },
        { title: "Launch", text: "Live on the client's site." },
      ],
    },
    quotes: [
      {
        text: "Was able to produce a great website even with my less than perfect guidance. Really able to look at the big picture!",
        source: "Desert Flour Desserts · Website design & build",
        rating: 5,
      },
    ],
    ctaLine: "Need a website that takes orders?",
  },
  {
    slug: "bemunchie",
    code: "C-03",
    kind: "client",
    name: "Bemunchie",
    title: "Bemunchie: funnel repair & SEO fix",
    category: "Funnel repair + SEO",
    system: "Funnel repair + SEO fix",
    inside: "3 pages · responsive · SEO titles",
    badge: "Paid client project",
    summary:
      "An SEO agency's GoHighLevel funnel had broken buttons, layouts that fell apart on tablet and mobile, and sections that didn't match the brand. I rebuilt all three pages.",
    thumbnail: "/images/bem-lp1.webp",
    images: [
      {
        src: "https://vibe.filesafe.space/1786158431853345748/assets/7e9389cc-71e0-45ea-b05f-109620fa1d15.gif",
        caption: "SEO landing page, before and after the rebuild",
        frame: "offer.bemunchie.co.uk/lp-seo",
      },
      { src: "/images/bem-lp1.webp", caption: "SEO landing page", frame: "offer.bemunchie.co.uk/lp-seo" },
      {
        src: "/images/bem-rankings.webp",
        caption: "Guaranteed rankings page",
        frame: "offer.bemunchie.co.uk/guaranteed-rankings",
      },
    ],
    primaryLink: { label: "View live page", href: "https://offer.bemunchie.co.uk/lp-seo" },
    links: [
      { label: "SEO landing page", href: "https://offer.bemunchie.co.uk/lp-seo" },
      { label: "SEO jobs page", href: "https://offer.bemunchie.co.uk/seo-jobs-1k" },
      { label: "Guaranteed rankings page", href: "https://offer.bemunchie.co.uk/guaranteed-rankings" },
    ],
    specs: [
      { label: "Client", value: "Bemunchie" },
      { label: "Date", value: "August 2026" },
      { label: "Scope", value: "3 funnel pages" },
      { label: "Fixed", value: "Buttons · responsive layout · brand · slugs · SEO titles" },
      { label: "Platform", value: "GoHighLevel" },
    ],
    problem: "Broken buttons, layouts that fell apart on tablet and mobile, and sections that didn't match the brand.",
    solution:
      "Rebuilt the responsive layout on all three pages, fixed every broken element, redesigned sections to match the brand, cleaned up the slugs and wrote SEO titles and descriptions.",
    quotes: [{ text: "Thanks for the improvements so far.", source: "Bemunchie" }],
    ctaLine: "Funnel broken on mobile?",
  },
  {
    slug: "ch-construction",
    code: "C-04",
    kind: "client",
    name: "CH Construction",
    title: "CH Construction: contractor website",
    category: "Contractor website",
    system: "Full website + consultation form",
    inside: "4 main pages · blog · form · local SEO",
    badge: "Repeat client · launching soon",
    summary:
      "A new GoHighLevel website for a design-build contractor in Arizona. The company outgrew its home repair brand, so the new site had to speak to owners planning much bigger projects.",
    thumbnail: "/images/ch-home.webp",
    images: [
      {
        src: "/images/ch-home.webp",
        caption: "Homepage. License numbers, Google rating and typical budget sit right under the main buttons",
        frame: "copelandheritageconstruction.com/home",
        tag: "Launching soon",
      },
      {
        src: "/images/ch-services.webp",
        caption: "Services page, with remodel packages and pricing",
        frame: "copelandheritageconstruction.com/services",
        tag: "Launching soon",
      },
      {
        src: "/images/ch-gallery.webp",
        caption: "Project gallery. Tap a photo to see it full size",
        frame: "CH Construction · Gallery",
        tag: "Launching soon",
      },
      {
        src: "/images/ch-blog.webp",
        caption: "Blog, sorted by topic",
        frame: "copelandheritageconstruction.com/blog",
        tag: "Launching soon",
      },
    ],
    primaryLink: {
      label: "View the site",
      href: "https://copelandheritageconstruction.com/home",
      note: "Full launch waits on the final photos",
    },
    links: [
      { label: "Homepage", href: "https://copelandheritageconstruction.com/home" },
      { label: "Services", href: "https://copelandheritageconstruction.com/services" },
      { label: "About", href: "https://copelandheritageconstruction.com/about" },
      { label: "Blog", href: "https://copelandheritageconstruction.com/blog" },
    ],
    specs: [
      { label: "Client", value: "CH Construction" },
      { label: "Industry", value: "Design-build contractor, Arizona" },
      { label: "Pages", value: "Home · Services · About · Blog · legal" },
      { label: "Started", value: "Nov 2026" },
      { label: "Status", value: "Built, launching soon" },
      { label: "Platform", value: "GoHighLevel" },
    ],
    problem:
      "CH started with small repairs and remodels. Now it takes on renovations and additions that typically run $80K to $300K+, and it needed a website for the new brand without losing the reviews and articles it already had.",
    solution:
      "I designed mockups for approval, then built the full site in GoHighLevel. I moved over 8 blog posts and 30 Google reviews, and wrote the local SEO titles, descriptions and schema.",
    orderForm: {
      title: "One form behind every button.",
      intro:
        "Every “Request a consultation” button leads to the same form. By the first call, CH already knows what the project is, the budget and when it should start.",
      items: [
        { title: "Contact details", text: "Name, phone, email and the project address" },
        { title: "Project type", text: "One or more, picked from a list" },
        { title: "Budget + timeline", text: "Both required, so the first call starts with real numbers" },
        { title: "Photos + plans", text: "Optional uploads, including PDFs and spreadsheets" },
        { title: "Text consent", text: "Separate boxes for project texts and marketing texts" },
      ],
    },
    steps: {
      title: "How it ran.",
      items: [
        { title: "Design mockups", text: "The client approved the look before I built anything." },
        { title: "Coming soon page", text: "It holds the main address while the full site gets finished." },
        { title: "Build in GoHighLevel", text: "Pages, blog, gallery and form, with the old posts and reviews moved over." },
        { title: "Launch", text: "Next up, once the client's final photos are in." },
      ],
    },
    ctaLine: "Need a website for your trade?",
  },
  {
    slug: "apex-roofing",
    code: "D-01",
    kind: "demo",
    name: "Apex Roofing",
    title: "Apex Roofing",
    category: "Lead gen + inspection booking",
    system: "Lead gen + inspection booking",
    inside: "2 workflows · 6-stage pipeline · calendar",
    badge: "Demo build",
    summary:
      "A lead-generation system that captures roofing leads, sorts them in the CRM, follows up by email and turns them into booked roof inspections.",
    thumbnail: "/images/demo-apex.webp",
    images: [
      {
        src: "/images/demo-apex.webp",
        caption: "Landing page with the free roofing guide offer",
        frame: "apex-roofing-guide.laurencemaligaya.com",
      },
    ],
    primaryLink: { label: "View live site", href: "https://apex-roofing-guide.laurencemaligaya.com/" },
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Industry", value: "Roofing" },
      { label: "Workflows", value: "2" },
      { label: "Pipeline", value: "6 stages" },
      { label: "Booking", value: "GHL calendar" },
      { label: "Built with", value: "Funnel · Forms · Tags · Email" },
    ],
    workflows: [
      {
        title: "Lead nurture",
        intro:
          "Every new lead is tagged, put in the pipeline and followed up until they book an inspection. The moment they book, the emails stop.",
        diagram: "apex-lead-nurture",
        steps: [
          { kind: "trigger", label: "Form submitted" },
          { kind: "action", label: "Email: free roofing guide" },
          { kind: "action", label: "Tag: roofing-lead", note: 1 },
          { kind: "action", label: "Pipeline: New Lead" },
          { kind: "wait", label: "Wait 1 day" },
          { kind: "check", label: "Booked yet?", detail: "Yes → stop. No → keep going.", note: 2 },
          { kind: "action", label: "Pipeline: Nurturing", note: 3 },
          { kind: "action", label: "Email: 2nd follow-up" },
          { kind: "wait", label: "Wait 3 days" },
          { kind: "check", label: "Booked yet?", detail: "Yes → stop. No → keep going." },
          { kind: "action", label: "Email: 3rd follow-up" },
          { kind: "end", label: "End" },
        ],
        notes: [
          { title: "Tagged on entry", text: "The roofing-lead tag segments the lead from minute one." },
          { title: "A check after every wait", text: "If the inspection-booked tag is there, the sequence ends." },
          { title: "The pipeline moves with the lead", text: "Unbooked leads move to Nurturing automatically." },
        ],
      },
      {
        title: "Booking & reminders",
        intro:
          "Once a lead books, the system confirms it, alerts the team and sends two reminders so the inspection actually happens.",
        steps: [
          { kind: "trigger", label: "Appointment booked" },
          { kind: "action", label: "Tag: inspection-scheduled" },
          { kind: "action", label: "Pipeline: Inspection Booked" },
          { kind: "action", label: "Email: confirmation" },
          { kind: "action", label: "Internal notification" },
          { kind: "wait", label: "Wait 1 day" },
          { kind: "action", label: "Reminder: day before" },
          { kind: "wait", label: "Wait until inspection day" },
          { kind: "action", label: "Reminder: day of" },
          { kind: "end", label: "End" },
        ],
      },
    ],
    pipeline: ["New Lead", "Nurturing", "Inspection Booked", "Inspection Completed", "Estimate Sent", "Won"],
    ctaLine: "Want a system like this?",
  },
  {
    slug: "truecare-dental",
    code: "D-02",
    kind: "demo",
    name: "TrueCare Dental",
    title: "TrueCare Dental",
    category: "Appointments + reminders",
    system: "Appointments + reminders",
    inside: "1 workflow · 6-stage pipeline · reminders",
    badge: "Demo build",
    summary:
      "An appointment funnel that takes patients from choosing a service to a booked consultation, with reminders and follow-up built in.",
    thumbnail: "/images/demo-truecare.webp",
    images: [
      {
        src: "https://vibe.filesafe.space/1786158431853345748/assets/d74953d9-28b4-40ac-aecc-d3b8092cc5a5.png",
        caption: "Consultation landing page, full length",
        scroll: true,
        frame: "truecare-dental.laurencemaligaya.com",
      },
    ],
    primaryLink: { label: "View live site", href: "https://truecare-dental.laurencemaligaya.com/" },
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Industry", value: "Dental" },
      { label: "Workflows", value: "1" },
      { label: "Pipeline", value: "6 stages" },
      { label: "Reminders", value: "2 per booking" },
      { label: "Built with", value: "Funnel · Service booking · Email" },
    ],
    workflows: [
      {
        title: "Consultation booking & reminders",
        intro:
          "When a patient books, they get a confirmation, land in the pipeline, and get two reminders before the consultation.",
        steps: [
          { kind: "trigger", label: "Service booked", detail: "Booked by the customer, TrueCare Dental service" },
          { kind: "action", label: "Email: confirmation" },
          { kind: "action", label: "Tag: consultation-booked" },
          { kind: "action", label: "Pipeline: New Booking" },
          { kind: "wait", label: "Wait until 1 day before" },
          { kind: "action", label: "Reminder: 1 day before" },
          { kind: "wait", label: "Wait until 2 hours before" },
          { kind: "action", label: "Reminder: 2 hours before" },
          { kind: "end", label: "End" },
        ],
      },
    ],
    pipeline: ["New Booking", "Appointment Confirmed", "Consultation Completed", "Scheduled", "Won", "Lost"],
    ctaLine: "Want a booking system like this?",
  },
  {
    slug: "vantage-product-systems",
    code: "D-03",
    kind: "demo",
    name: "Vantage Product Systems",
    title: "Vantage Product Systems",
    category: "Sales funnel + delivery",
    system: "Sales funnel + delivery",
    inside: "checkout · delivery · 4-stage pipeline",
    badge: "Demo build",
    summary:
      "A sales funnel that takes customers from product page to checkout, delivers the product automatically and follows up after the purchase.",
    thumbnail: "/images/demo-vantage.webp",
    images: [
      {
        src: "/images/demo-vantage.webp",
        caption: "Sales page",
        frame: "product-launch-systems.laurencemaligaya.com",
      },
    ],
    primaryLink: { label: "View live site", href: "https://product-launch-systems.laurencemaligaya.com/" },
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Offer", value: "Digital product" },
      { label: "Workflows", value: "1" },
      { label: "Pipeline", value: "4 stages" },
      { label: "Checkout", value: "Payment + delivery" },
      { label: "Built with", value: "Sales page · Checkout · Email" },
    ],
    workflows: [
      {
        title: "Purchase & follow-up",
        intro:
          "After checkout the buyer gets a confirmation, moves into the order pipeline and receives tips on using the product.",
        steps: [
          { kind: "trigger", label: "Order form submitted" },
          { kind: "action", label: "Email: purchase confirmation" },
          { kind: "action", label: "Pipeline: New Order" },
          { kind: "action", label: "Tag: customer-digital-product" },
          { kind: "wait", label: "Wait 1 day" },
          { kind: "action", label: "Email: product tips" },
          { kind: "wait", label: "Wait 2 days" },
          { kind: "action", label: "Email: more tips" },
          { kind: "end", label: "End" },
        ],
      },
    ],
    pipeline: ["New Order", "Payment Received", "Product Delivered", "Completed"],
    ctaLine: "Selling a product online?",
  },
  {
    slug: "funnelup",
    code: "D-04",
    kind: "demo",
    name: "FunnelUp",
    title: "FunnelUp",
    category: "Lead source + referrals",
    system: "Lead source + referrals",
    inside: "2 workflows · webhooks · source tags",
    badge: "Demo build",
    summary:
      "A lead-generation system that tags every lead by where they came from, and sends referrers their voucher automatically through webhooks.",
    thumbnail: "/images/demo-funnelup.webp",
    images: [
      {
        src: "https://vibe.filesafe.space/1786158431853345748/assets/e9d7a745-987c-4126-ab96-73ddfdf38314.png",
        caption: "Free training registration page, full length",
        scroll: true,
        frame: "funnel-up.laurencemaligaya.com",
      },
    ],
    primaryLink: { label: "View live site", href: "https://funnel-up.laurencemaligaya.com/" },
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Offer", value: "Free training" },
      { label: "Workflows", value: "2" },
      { label: "Lead sources", value: "3 tracked" },
      { label: "Referrals", value: "Voucher by webhook" },
      { label: "Built with", value: "AI Studio form · Tags · Webhooks" },
    ],
    workflows: [
      {
        title: "Lead source follow-up",
        intro: "Every new lead is tagged by where they came from, so follow-up and reporting match the source.",
        steps: [
          { kind: "trigger", label: "AI Studio form submitted" },
          {
            kind: "check",
            label: "Where did the lead come from?",
            branches: [
              { when: "Social media", then: "Tag: social-media" },
              { when: "Website form", then: "Tag: website-form" },
              { when: "Referral", then: "Tag: referral, then webhook to the referral flow" },
              { when: "None", then: "End" },
            ],
          },
          { kind: "end", label: "End" },
        ],
      },
      {
        title: "Send voucher to referrer",
        intro: "When a referral comes in, the referrer is found in the CRM and gets their voucher by email.",
        steps: [
          { kind: "trigger", label: "Inbound webhook", detail: "Gets the referrer's email" },
          { kind: "action", label: "Find contact" },
          { kind: "check", label: "Contact found?", detail: "Yes → send voucher. No → stop." },
          { kind: "action", label: "Email: referral voucher" },
          { kind: "end", label: "End" },
        ],
      },
    ],
    ctaLine: "Want to know where your leads come from?",
  },
  {
    slug: "apex-dashboard",
    code: "D-05",
    kind: "demo",
    name: "Lead Dashboard",
    title: "Apex Roofing: lead to won job",
    category: "Demo build · Custom GHL dashboard",
    system: "Custom GHL dashboard",
    inside: "Lead funnel · pipeline value · lead sources",
    badge: "Demo build",
    summary:
      "One GoHighLevel screen that shows a roofing company how many leads came in, what the open jobs are worth, and which step leads stall at. Demo build, filled with 64 sample leads.",
    thumbnail: "/images/demo-apex-dashboard.webp",
    images: [
      {
        src: "/images/demo-apex-dashboard-full.webp",
        caption: "The full dashboard in GoHighLevel, with sample data",
        frame: "Apex Roofing · Lead to won job",
        tag: "Sample data",
      },
    ],
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Industry", value: "Roofing" },
      { label: "Data", value: "64 sample leads" },
      { label: "Tracks", value: "New leads · open value · won value" },
      { label: "Reports", value: "Funnel · stages · lead sources" },
      { label: "Built with", value: "GHL custom dashboard" },
    ],
    steps: {
      title: "What it answers.",
      items: [
        { title: "How many leads came in?", text: "New leads for the last 30 days, at the top of the screen." },
        { title: "What is the open work worth?", text: "The dollar value of every job still in play." },
        { title: "Where do leads stall?", text: "A funnel from new lead to won job, with the conversion at each step." },
        { title: "Which source wins jobs?", text: "Leads, open, won and lost for every lead source." },
      ],
    },
    ctaLine: "Want to see your pipeline on one screen?",
  },
  {
    slug: "kettle-creek",
    code: "D-06",
    kind: "demo",
    name: "Kettle Creek",
    title: "Kettle Creek: missed call to booked visit",
    category: "Demo build · AC and heating funnel",
    system: "AC and heating funnel",
    inside: "4 pages · booking calendar · 5 workflows",
    badge: "Demo build",
    summary:
      "A GoHighLevel funnel for an AC and heating company. A homeowner says what's wrong, picks a two-hour window, and the reminders are ready to go. Demo build for a made-up company.",
    thumbnail: "/images/demo-kettle-creek.webp",
    images: [
      { src: "/images/demo-kettle-creek.webp", caption: "Sales page. The headline changes with the button: too hot, too cold, or a tune-up", frame: "Kettle Creek · Sales page", tag: "Demo build" },
      { src: "/images/demo-kettle-creek-texts.webp", caption: "How the missed-call text works, shown on the page", frame: "Missed call", tag: "Demo build" },
      { src: "/images/demo-kettle-creek-booking.webp", caption: "Booking page with a GHL calendar", frame: "Book a visit", tag: "Demo build" },
      { src: "/images/demo-kettle-creek-plan.webp", caption: "The monthly care plan offer", frame: "Care plan", tag: "Demo build" },
    ],
    primaryLink: { label: "Open the demo", href: "https://kettle-creek-ac.laurencemaligaya.com/", note: "Made-up company, real funnel" },
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Industry", value: "AC and heating" },
      { label: "Pages", value: "Sales · booking · thank you · care plan" },
      { label: "Workflows", value: "5" },
      { label: "Follow-up", value: "Email + text" },
      { label: "Built with", value: "GHL funnel · calendar · form · workflows" },
    ],
    problem:
      "On the hottest day of the year, every line is busy. The homeowner hangs up and calls the next company on the list.",
    solution:
      "A page where they can book on their own, a text back when a call is missed, reminders before the visit, and a care plan that brings them back twice a year.",
    workflows: [
      {
        title: "Visit booked",
        intro: "Confirms the visit, then reminds the homeowner twice so the tech isn't knocking on an empty house.",
        steps: [
          { kind: "trigger", label: "Visit booked", detail: "On the home visit calendar" },
          { kind: "action", label: "Email: you're on the schedule", detail: "The time, the $89 visit fee and a link to move it" },
          { kind: "wait", label: "Wait until 1 day before" },
          { kind: "action", label: "Text: your tech is coming tomorrow" },
          { kind: "wait", label: "Wait until 2 hours before" },
          { kind: "action", label: "Text: visit window coming up" },
          { kind: "end", label: "End" },
        ],
      },
      {
        title: "Missed call",
        intro: "The caller gets a text instead of voicemail, so the conversation keeps going.",
        steps: [
          { kind: "trigger", label: "Incoming call missed", detail: "Busy or no answer" },
          { kind: "action", label: "Text: sorry we missed your call", detail: "Asks if it's the AC or the heat" },
          { kind: "end", label: "End" },
        ],
      },
      {
        title: "After the visit",
        intro: "One check-in the next day. Two more workflows cover missed visits and care plan signups, each with its own email.",
        steps: [
          { kind: "trigger", label: "Visit marked as showed" },
          { kind: "wait", label: "Wait 1 day" },
          { kind: "action", label: "Text: is the house comfortable again?" },
          { kind: "end", label: "End" },
        ],
      },
    ],
    ctaLine: "Losing jobs to missed calls?",
  },
  {
    slug: "odette-skin-studio",
    code: "D-07",
    kind: "demo",
    name: "Odette",
    title: "Odette: first look to free consult",
    category: "Demo build · Med spa funnel",
    system: "Med spa funnel",
    inside: "4 pages · booking calendar · 3 workflows",
    badge: "Demo build",
    summary:
      "A GoHighLevel funnel for a med spa. Visitors tap the part of the face they care about, see the treatment and price, then book a free consult. Demo build for a made-up studio.",
    thumbnail: "/images/demo-odette.webp",
    images: [
      { src: "/images/demo-odette.webp", caption: "Sales page", frame: "Odette · Sales page", tag: "Demo build" },
      { src: "/images/demo-odette-face.webp", caption: "Tap a spot on the face to see the treatment, visit length and starting price", frame: "Where do you want to start?", tag: "Demo build" },
      { src: "/images/demo-odette-booking.webp", caption: "Booking page with a GHL calendar", frame: "Book a consult", tag: "Demo build" },
      { src: "/images/demo-odette-membership.webp", caption: "The monthly membership page", frame: "Membership", tag: "Demo build" },
    ],
    primaryLink: { label: "Open the demo", href: "https://odette-skin-studio.laurencemaligaya.com/", note: "Made-up studio, real funnel" },
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Industry", value: "Med spa" },
      { label: "Pages", value: "Sales · booking · thank you · membership" },
      { label: "Workflows", value: "3" },
      { label: "Follow-up", value: "Email" },
      { label: "Built with", value: "GHL funnel · calendar · form · workflows" },
    ],
    problem:
      "Someone new to injectables has questions, but most med spa pages open with a long treatment menu and leave them to guess.",
    solution:
      "A page that starts with their face and shows a price up front, a free consult they can book in a minute, and a membership for the people who come back.",
    workflows: [
      {
        title: "Consult booked",
        intro: "Tells the client how to get ready, then reminds them the day before.",
        steps: [
          { kind: "trigger", label: "Consult booked", detail: "On the skin consult calendar" },
          { kind: "action", label: "Email: see you soon", detail: "The time, what to bring and a link to move it" },
          { kind: "wait", label: "Wait until 1 day before" },
          { kind: "action", label: "Email: your consult is tomorrow" },
          { kind: "end", label: "End" },
        ],
      },
      {
        title: "Missed consult",
        intro: "A no-show gets a friendly way back in.",
        steps: [
          { kind: "trigger", label: "Consult marked as no-show" },
          { kind: "action", label: "Email: want to pick another time?" },
          { kind: "end", label: "End" },
        ],
      },
      {
        title: "Membership signup",
        intro: "Explains the plan and points the new member to their first booking.",
        steps: [
          { kind: "trigger", label: "Membership form submitted" },
          { kind: "action", label: "Email: your Odette membership" },
          { kind: "end", label: "End" },
        ],
      },
    ],
    ctaLine: "Want more consults on the calendar?",
  },
  {
    slug: "easy-mile",
    code: "D-08",
    kind: "demo",
    name: "Easy Mile",
    title: "Easy Mile: free signup to first 5K",
    category: "Demo build · Course funnel",
    system: "Course funnel",
    inside: "4 pages · 24 lessons · 3 workflows",
    badge: "Demo build",
    summary:
      "A GoHighLevel course and the funnel that fills it. Someone signs up free, week 1 opens right away, and a new week unlocks every 7 days with an email to bring them back. Demo build for a made-up running coach.",
    thumbnail: "/images/demo-easy-mile.webp",
    images: [
      { src: "/images/demo-easy-mile.webp", caption: "Sales page", frame: "Easy Mile · Sales page", tag: "Demo build" },
      { src: "/images/demo-easy-mile-plan.webp", caption: "All eight weeks on one chart. Every dash is running, every gap is walking", frame: "The plan", tag: "Demo build" },
      { src: "/images/demo-easy-mile-lesson.webp", caption: "The sales page shows what a lesson looks like before anyone signs up", frame: "Inside a lesson", tag: "Demo build" },
      { src: "/images/demo-easy-mile-thanks.webp", caption: "Thank-you page, with what to do before the first run", frame: "Thank you", tag: "Demo build" },
    ],
    primaryLink: { label: "Open the demo", href: "https://easy-mile-5k.laurencemaligaya.com/", note: "Made-up coach, real funnel" },
    specs: [
      { label: "Type", value: "Demo build" },
      { label: "Industry", value: "Online course" },
      { label: "Pages", value: "Sales · signup · thank you · login" },
      { label: "Course", value: "8 weeks, 24 lessons" },
      { label: "Workflows", value: "3" },
      { label: "Built with", value: "GHL funnel · form · course · workflows" },
    ],
    problem:
      "Someone signs up for a course, gets busy and forgets about it. Handing them every lesson on day one doesn't help.",
    solution:
      "A course that opens one week at a time, an email each time a new week unlocks, and one short lesson to read before each run.",
    workflows: [
      {
        title: "Open the course",
        intro: "The signup form gives the student access on its own, so nobody has to add them by hand.",
        steps: [
          { kind: "trigger", label: "Signup form submitted" },
          { kind: "action", label: "Tag: easy-mile-student" },
          { kind: "action", label: "Give access to the course" },
          { kind: "end", label: "End" },
        ],
      },
      {
        title: "Weekly emails",
        intro: "Each email goes out after its week has unlocked, so the button always leads to something new.",
        steps: [
          { kind: "trigger", label: "Course access given" },
          { kind: "action", label: "Email: week 1 is open" },
          { kind: "wait", label: "Wait 8 days", detail: "One extra day, so the email never beats the unlock" },
          { kind: "action", label: "Email: week 2 is open" },
          { kind: "wait", label: "Wait 7 days", detail: "Repeats with a new email up to week 8" },
          { kind: "end", label: "End" },
        ],
      },
      {
        title: "Finished the course",
        intro: "The last lesson gets a proper send-off.",
        steps: [
          { kind: "trigger", label: "Course completed" },
          { kind: "action", label: "Email: you ran a 5K" },
          { kind: "end", label: "End" },
        ],
      },
    ],
    ctaLine: "Got a course people don't finish?",
  },
];

/* ---------- 02 / Demos on the homepage ----------
   One player, one list. Add a demo here by its project slug.
   No video yet? Leave `video` out: the player shows the picture and links to the demo.
   To add one, put the .mp4 in /public/videos and fill in `video`.
   Demos left out of this list show up under "More demo builds". */

export interface DemoItem {
  slug: string;
  business: string;
  /** headline under the player */
  headline: string;
  /** shown in the player while there's no video, and in the list if there's no thumb */
  image: string;
  /** small 480 x 300 picture for the list, so phones don't download the big one */
  thumb?: string;
  /** which part of the picture to keep when it's cropped, e.g. "0% 60%" */
  imagePosition?: string;
  video?: { src: string; poster: string; length: string };
}

export const DEMOS: { title: string; intro: string; items: DemoItem[] } = {
  title: "See how it's built.",
  intro: "Working GoHighLevel builds for made-up companies. Watch one, or open it and click around yourself.",
  items: [
    {
      slug: "kettle-creek",
      business: "AC and heating",
      headline: "From a missed call to a booked visit",
      image: "/images/demo-kettle-creek.webp",
      thumb: "/images/thumb-kettle-creek.webp",
      video: { src: "/videos/kettle-creek.mp4", poster: "/images/demo-kettle-creek-video.webp", length: "1:04" },
    },
    {
      slug: "odette-skin-studio",
      business: "Med spa",
      headline: "From a first look to a free consult",
      image: "/images/demo-odette-face.webp",
      thumb: "/images/thumb-odette.webp",
      imagePosition: "0% 60%",
      video: { src: "/videos/odette.mp4", poster: "/images/demo-odette-video.webp", length: "1:06" },
    },
    {
      slug: "apex-roofing",
      business: "Roofing",
      headline: "From a free roof guide to a booked inspection",
      image: "/images/demo-apex.webp",
      thumb: "/images/thumb-apex.webp",
      video: { src: "/videos/apex-roofing-built.mp4", poster: "/images/demo-apex-built-video.webp", length: "1:02" },
    },
    {
      slug: "truecare-dental",
      business: "Cosmetic dentist",
      headline: "From one simple question to a booked visit",
      image: "/images/demo-truecare.webp",
      thumb: "/images/thumb-truecare.webp",
      video: { src: "/videos/truecare-dental.mp4", poster: "/images/demo-truecare-video.webp", length: "1:00" },
    },
    {
      slug: "easy-mile",
      business: "Online course",
      headline: "From a free signup to a first 5K",
      image: "/images/demo-easy-mile.webp",
      thumb: "/images/thumb-easy-mile.webp",
      video: { src: "/videos/easy-mile.mp4", poster: "/images/demo-easy-mile-video.webp", length: "1:01" },
    },
  ],
};

/* ---------- Helpers (no need to edit) ---------- */

export const featuredProjects = PROJECTS.filter((p) => p.featured);
export const moreClientProjects = PROJECTS.filter((p) => p.kind === "client" && !p.featured);
export const demoProjects = PROJECTS.filter((p) => p.kind === "demo");
export const getProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
export const nextProject = (slug: string) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
