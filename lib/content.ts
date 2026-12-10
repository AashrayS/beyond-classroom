/**
 * All page copy lives here so it can be edited without touching layout code.
 * Photos live in /public/images (real photos from Polygnan's programmes).
 */

export const camp = {
  name: "Beyond Classroom",
  org: "Polygnan",
  orgTagline: "Empowering young minds through creativity, compassion and confidence.",
  whatsappUrl: "", // e.g. https://wa.me/91XXXXXXXXXX (shown after sign-up when set)
  email: "", // e.g. hello@beyondclassroom.in
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Themes", href: "#themes" },
  { label: "What they gain", href: "#outcomes" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Beyond Classroom by Polygnan",
  titleTop: "Learn by",
  titleEnd: "doing.",
  sub: "Hands-on learning where kids take on real problems, make real things, test them with real people, and grow the confidence school can't teach.",
  ribbon: ["Problem solving", "Creativity", "Confidence", "Curiosity", "Resilience", "Real-world skills", "Learning by doing"],
  sideImage: "/images/fair-diyas.jpg",
  sideImageAlt: "Kids at their stall at Polygnan's Kids Business Fair",
  image: "/images/fair-candles.jpg",
  imageAlt: "Three girls behind their scented-candle stall, Lighted Surroundings, at Polygnan's Kids Business Fair",
  link: { label: "How it works", href: "#how-it-works" },
};

export const fact = {
  stat: "39%",
  statLabel: "of workers’ core skills are expected to change by 2030.",
  source: "World Economic Forum, Future of Jobs Report 2025",
  sourceUrl:
    "https://www.weforum.org/publications/the-future-of-jobs-report-2025/digest/",
  title: "AI can write the plan.",
  titleAccent: "Kids learn to run it.",
  body: "Creative thinking, resilience and curiosity are the skills rising fastest. They are learned by doing, not by memorising.",
};

export const about = {
  eyebrow: "About Beyond Classroom",
  title: "Where learning",
  titleAccent: "meets doing.",
  body: [
    "Beyond Classroom is Polygnan's hands-on, theme-based learning space. Each theme is built around a real-world challenge, with real people and real stakes.",
    "The theme changes. The way of learning stays the same: notice a problem, explore ideas, make something and try it for real.",
  ],
  image: "/images/fair-pitch.jpg",
  imageAlt: "Four girls talking with a Polygnan mentor in front of the Polygnan banner at the Kids Business Fair",
  facts: [
    { k: "Who", v: "Curious young minds" },
    { k: "What", v: "Real-world themes, start to finish" },
    { k: "How", v: "Hands-on, with real people" },
  ],
};

export const problems = {
  title: "School teaches answers.",
  titleAccent: "Life asks questions.",
  sub: "Kids are brilliant. They just rarely get to try something real, with real stakes.",
  items: [
    {
      problem: "Kids learn answers, not how to find problems.",
      fix: "They learn to notice everyday problems worth solving.",
    },
    {
      problem: "Screens mean scrolling, not making.",
      fix: "They design, test and build with their own hands.",
    },
    {
      problem: "Learning stays on paper.",
      fix: "They take their ideas out into the real world, with real people.",
    },
    {
      problem: "AI risks doing the thinking for them.",
      fix: "AI is their brainstorm buddy. The decisions stay theirs.",
    },
  ],
};

export const days = {
  title: "Every theme.",
  titleAccent: "One way of learning.",
  sub: "Whatever the theme, kids learn the same way: by doing it for real.",
  items: [
    {
      step: 1,
      title: "Spot a problem",
      body: "Look around with fresh eyes and find a real problem worth solving.",
      tags: ["Curiosity", "Observation"],
    },
    {
      step: 2,
      title: "Explore ideas",
      body: "Research, brainstorm with mentors and AI, and pick the idea worth trying.",
      tags: ["Research", "AI brainstorm"],
    },
    {
      step: 3,
      title: "Make it real",
      body: "Design it, build it and test a first version with their own hands.",
      tags: ["Making", "Design thinking"],
    },
    {
      step: 4,
      title: "Try it for real",
      body: "Take it out into the world and see how real people respond.",
      tags: ["Confidence", "Feedback"],
    },
    {
      step: 5,
      title: "Reflect & grow",
      body: "Look back at what worked, what didn't, and what to do better next time.",
      tags: ["Reflection", "Resilience", "Growth"],
    },
  ],
  countdown: ["Where it starts", "Think it", "Make it", "Try it for real", "Grow from it"],
};

export const outcomes = {
  title: "What kids",
  titleAccent: "take away.",
  sub: "Four big shifts that stay with them long after.",
  items: [
    {
      word: "Understand",
      line: "They see problems as chances to help.",
      skills: ["Problem spotting", "Empathy", "Curiosity"],
      takeaway: "They start noticing what people need, not just what they want.",
      tone: "sage",
    },
    {
      word: "Build",
      line: "They turn an idea into something real.",
      skills: ["Design thinking", "Testing", "Resilience"],
      takeaway: "They learn a first try is a draft, and they get better on purpose.",
      tone: "teal",
    },
    {
      word: "Speak up",
      line: "They share their ideas with confidence.",
      skills: ["Presenting", "Storytelling", "Collaboration"],
      takeaway: "They find their voice in front of real people.",
      tone: "sun",
    },
    {
      word: "Own it",
      line: "They make real decisions and stand by them.",
      skills: ["Decision making", "Responsibility", "Reflection"],
      takeaway: "They learn that what they do matters, and that they can do it.",
      tone: "orange",
    },
  ],
};

/** The themes under Beyond Classroom. Business & Entrepreneurship is the first. */
export const themes = {
  eyebrow: "The themes",
  title: "Many themes.",
  titleAccent: "Business first.",
  sub: "Each theme is a real-world challenge. Business & Entrepreneurship is open for the waitlist now, and more themes are on the way.",
  featured: {
    status: "Waitlist open",
    name: "Business & Entrepreneurship",
    body: "Kids spot a problem, turn it into a product, price it and take it to real customers. Profit isn't magic: it's maths, creativity and grit.",
    href: "/business-entrepreneurship",
    image: "/images/fair-cards.jpg",
    imageAlt: "Kids at their stall at Polygnan's Kids Business Fair",
  },
};

/** Proof: photos from Polygnan's last Kids Business Fair. */
export const marketDay = {
  eyebrow: "It has happened before",
  title: "Our last fair,",
  titleAccent: "in pictures.",
  sub: "At Polygnan's Kids Business Fair, kids ran their own stalls and sold what they made. Real customers, real sales.",
  photos: [
    {
      src: "/images/fair-diyas.jpg",
      alt: "Kids at their stall at Polygnan's Kids Business Fair",
      w: 1600,
      h: 900,
    },
    {
      src: "/images/fair-cards.jpg",
      alt: "Kids at their stall at Polygnan's Kids Business Fair",
      w: 1600,
      h: 900,
    },
    {
      src: "/images/fair-parent.jpg",
      alt: "Visitors at Polygnan's Kids Business Fair",
      w: 1400,
      h: 1072,
    },
  ],
};

/** The organisation behind the programme: Polygnan's wider work with kids. */
export const org = {
  eyebrow: "The people behind it",
  title: "Built by",
  titleAccent: "Polygnan.",
  body: "Polygnan works with kids in schools and communities on hands-on learning. Beyond Classroom brings that experience into one hands-on programme.",
  tagline: "Empowering young minds through creativity, compassion and confidence.",
  photos: [
    { src: "/images/polygnan-classroom.jpg", alt: "Students at a Polygnan workshop", w: 1800, h: 1013 },
    { src: "/images/polygnan-fieldtrip.jpg", alt: "Students on a Polygnan field trip", w: 1100, h: 1467 },
    { src: "/images/polygnan-mask.jpg", alt: "A student at a Polygnan art session", w: 373, h: 667 },
  ],
};

export const faq = {
  title: "Questions,",
  titleAccent: "answered.",
  // TODO: the team will update these answers
  items: [
    {
      q: "Who is behind Beyond Classroom?",
      a: "Polygnan, an organisation that runs hands-on learning programmes for kids in schools and communities.",
    },
    {
      q: "What does Beyond Classroom cover?",
      a: "Hands-on themes, each built around a real-world challenge. Business & Entrepreneurship is the first, and more themes are on the way.",
    },
    {
      q: "Are kids supervised throughout?",
      a: "Answer coming soon.",
    },
    {
      q: "How do we join?",
      a: "Join the waitlist and we will keep you posted.",
    },
  ],
};

export const waitlist = {
  title: "Ready?",
  titleAccent: "Let's begin.",
  sub: "Join the waitlist and we will keep you posted.",
  perks: [
    "Early access, before anyone else",
    "The full programme plan by email",
    "A free ‘spot a problem’ activity to try",
  ],
  sources: ["Instagram", "WhatsApp", "School", "A friend", "Google", "Other"],
};

export const statement = {
  kicker: "Real ideas. Real people. Real learning.",
  line1: "Think it.",
  line2: "Make it!",
  cta: "Join the waitlist",
  image: "/images/fair-candles.jpg",
};

/** The Business & Entrepreneurship theme page (/business-entrepreneurship). */
export const business = {
  nav: [
    { label: "Overview", href: "#problems" },
    { label: "How it works", href: "#how-it-works" },
    { label: "The fair", href: "#market-day" },
    { label: "What they gain", href: "#outcomes" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "Beyond Classroom · Business & Entrepreneurship",
    titleTop: "Think like",
    titleEnd: "a founder.",
    sub: "Kids spot a real problem, turn it into a product, price it and take it to real customers. Profit isn't magic: it's maths, creativity and grit.",
    ribbon: ["Problem solving", "Creativity", "Confidence", "Pitching", "Real customers", "Money skills", "Learning by doing"],
    sideImage: "/images/fair-pitch.jpg",
    sideImageAlt: "Four girls talking with a Polygnan mentor at the Kids Business Fair",
    image: "/images/fair-candles.jpg",
    imageAlt: "Three girls behind their scented-candle stall, Lighted Surroundings, at Polygnan's Kids Business Fair",
    link: { label: "How it works", href: "#how-it-works" },
  },
  problems: {
    title: "Why business?",
    titleAccent: "Because it's real.",
    sub: "Running something real teaches what no textbook can.",
    items: [
      {
        problem: "Kids learn answers, not how to find problems.",
        fix: "It starts in the neighbourhood: spotting everyday problems worth solving.",
      },
      {
        problem: "Screens mean scrolling, not making.",
        fix: "They design, test and build a product with their own hands.",
      },
      {
        problem: "Money feels like numbers in an app.",
        fix: "Real money, real prices, real change in the cash box.",
      },
      {
        problem: "AI risks doing the thinking for them.",
        fix: "AI is their brainstorm buddy. The decisions stay theirs.",
      },
    ],
  },
  days: {
    title: "One idea.",
    titleAccent: "Five real steps.",
    sub: "From noticing a problem to seeing their idea work in the real world.",
    items: [
      {
        step: 1,
        title: "Spot a problem",
        body: "Look around with fresh eyes and find everyday problems worth solving.",
        tags: ["Curiosity", "Problem spotting"],
      },
      {
        step: 2,
        title: "Pitch it",
        body: "Research, choose a product, pitch the idea, plan the budget and make a test batch.",
        tags: ["AI brainstorm", "Pitching", "Budgeting"],
      },
      {
        step: 3,
        title: "Make & price",
        body: "Pick the winning version, make the full batch and work out a price that makes a profit.",
        tags: ["Making", "Pricing"],
      },
      {
        step: 4,
        title: "Brand & promote",
        body: "Name it, design it, package it, spread the word and practise the sales pitch.",
        tags: ["Branding", "Marketing"],
      },
      {
        step: 5,
        title: "Sell & earn",
        body: "Sell to real customers, get feedback from mentors, improve on the spot and keep the profit.",
        tags: ["Selling", "Feedback", "Profit"],
      },
    ],
    countdown: [
      "4 steps to the first sale",
      "3 steps to the first sale",
      "2 steps to the first sale",
      "Next up: the first sale",
      "First sale!",
    ],
  },
  outcomes: {
    title: "What kids",
    titleAccent: "take away.",
    sub: "Four big shifts that stay with them long after.",
    items: [
      {
        word: "Understand",
        line: "They see problems as chances to help.",
        skills: ["Problem spotting", "Customer empathy", "AI brainstorming"],
        takeaway: "They start noticing what people need, not just what they want.",
        tone: "sage",
      },
      {
        word: "Build",
        line: "They turn an idea into something real.",
        skills: ["Design thinking", "Testing", "Resilience"],
        takeaway: "They learn a first try is a draft, and they get better on purpose.",
        tone: "teal",
      },
      {
        word: "Sell",
        line: "They talk to strangers with confidence.",
        skills: ["Pitching", "Marketing", "Storytelling"],
        takeaway: "They find their voice in front of real customers.",
        tone: "sun",
      },
      {
        word: "Earn",
        line: "They earn real money and decide what to do with it.",
        skills: ["Pricing", "Budgeting", "Responsibility"],
        takeaway: "Money becomes something they earn and manage, not just spend.",
        tone: "orange",
      },
    ],
  },
  faq: {
    title: "Questions,",
    titleAccent: "answered.",
    // TODO: the team will update these answers
    items: [
      { q: "Is the money real?", a: "Yes. Kids work with real money to buy materials, and sell to real customers." },
      { q: "What if they make a loss?", a: "Answer coming soon." },
      { q: "Are kids supervised throughout?", a: "Answer coming soon." },
      { q: "What do kids need to bring?", a: "Answer coming soon." },
    ],
  },
};
