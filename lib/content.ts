/**
 * All page copy lives here so it can be edited without touching layout code.
 * Photos live in /public/images (real photos from Polygnan's programmes).
 */

export const camp = {
  name: "Beyond Classroom",
  org: "Polygnan",
  orgTagline: "Empowering young minds through creativity, compassion and confidence.",
  ages: "Ages 10–14",
  length: "5-day day camp",
  // TODO: replace with the real city / venue
  city: "Venue announced soon",
  datesNote: "Dates announced soon",
  whatsappUrl: "", // e.g. https://wa.me/91XXXXXXXXXX (shown after sign-up when set)
  email: "", // e.g. hello@beyondclassroom.in
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Market day", href: "#market-day" },
  { label: "What they gain", href: "#outcomes" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  titleTop: "Five days.",
  titleMid: "One real",
  titleEnd: "business.",
  sub: "Kids run it. You watch them earn.",
  promise:
    "In 5 days your child spots problems, pitches to a bank, makes a product, markets a real event, sells to real customers, pays back a loan, and comes home with profit they earned.",
  image: "/images/fair-candles.jpg",
  imageAlt: "Three girls behind their scented-candle stall, Lighted Surroundings, at Polygnan's Kids Business Fair",
  imageCaption: "A real stall from our last Kids Business Fair",
};

/** The hopscotch path in the hero. Matches the 5-day plan. */
export const path = [
  { day: 1, title: "Team up", meta: "Spot problems", kind: "team", done: true },
  { day: 2, title: "Pitch & borrow", meta: "Real bank loan", kind: "money", done: true },
  { day: 3, title: "Make & price", meta: "Pick the winner", kind: "build", done: true, today: true },
  { day: 4, title: "Brand it", meta: "Promote & practise", kind: "sell", done: false },
  { day: 5, title: "Market day", meta: "Sell & repay", kind: "sell", done: false },
] as const;

export const legend = [
  { label: "Team", color: "bg-sage" },
  { label: "Money", color: "bg-sun" },
  { label: "Build", color: "bg-green" },
  { label: "Sell", color: "bg-cream-2 ring-1 ring-ink/40" },
  { label: "Up next", color: "border-2 border-ink" },
];

export const fact = {
  stat: "39%",
  statLabel: "of workers’ core skills are expected to change by 2030.",
  source: "World Economic Forum, Future of Jobs Report 2025",
  sourceUrl:
    "https://www.weforum.org/publications/the-future-of-jobs-report-2025/digest/",
  title: "AI can write the plan.",
  titleAccent: "Your child learns to run it.",
  body: "Creative thinking, resilience and curiosity are the skills rising fastest. They are learned by doing, not by memorising.",
};

export const about = {
  eyebrow: "About the camp",
  title: "Where learning",
  titleAccent: "meets earning.",
  body: [
    "Beyond Classroom is a 5-day day camp by Polygnan where kids aged 10 to 14 start and run a real small business, with real money and real customers.",
    "They team up through games, use AI to brainstorm, borrow from a bank, make a product, and sell it at a public market day. Then they pay the loan back and keep the profit.",
  ],
  image: "/images/fair-pitch.jpg",
  imageAlt: "Four girls wearing Polygnan badges talking about their business with a mentor",
  imageCaption: "Kids explaining their business at the last fair",
  facts: [
    { k: "Who", v: "Kids aged 10–14" },
    { k: "How long", v: "5 days, daytime" },
    { k: "Where", v: camp.city },
    { k: "When", v: camp.datesNote },
  ],
};

export const problems = {
  title: "School teaches answers.",
  titleAccent: "Life asks questions.",
  sub: "Our kids are brilliant. They just rarely get to try something real, with real stakes.",
  items: [
    {
      problem: "Kids learn answers, not how to find problems.",
      fix: "Day 1 starts in the neighbourhood: spotting everyday problems worth solving.",
    },
    {
      problem: "Screens mean scrolling, not making.",
      fix: "They design, test and build a product with their own hands.",
    },
    {
      problem: "Money feels like numbers in an app.",
      fix: "A real loan, real prices, real change in the cash box.",
    },
    {
      problem: "AI risks doing the thinking for them.",
      fix: "AI is their brainstorm buddy. The decisions stay theirs.",
    },
  ],
};

export const days = {
  title: "Five days.",
  titleAccent: "One path to market.",
  sub: "Each day moves the coin one box closer to market day.",
  items: [
    {
      day: 1,
      title: "Become a team",
      body: "Games that turn strangers into a team. Then a walk to spot everyday problems.",
      tags: ["Teamwork", "Problem spotting"],
    },
    {
      day: 2,
      title: "Pitch & borrow",
      body: "Research, choose a product from the DIY menu, pitch to a bank, borrow, shop once and make a test batch.",
      tags: ["AI brainstorm", "Pitching", "Loan"],
    },
    {
      day: 3,
      title: "Make & price",
      body: "Pick the winning version, make the full batch and work out a price that makes a profit.",
      tags: ["Making", "Pricing"],
    },
    {
      day: 4,
      title: "Brand & promote",
      body: "Name it, design it, package it, promote the market day and practise the sales pitch.",
      tags: ["Branding", "Marketing"],
    },
    {
      day: 5,
      title: "Market day",
      body: "Sell to real customers, get mentored mid-market, improve, repay the loan and keep the profit.",
      tags: ["Selling", "Repay", "Profit"],
    },
  ],
};

export const outcomes = {
  title: "What happens to",
  titleAccent: "your child.",
  sub: "Four big shifts in five days. Here is what you will notice when they come home.",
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
      skills: ["Design thinking", "Testing", "Teamwork"],
      takeaway: "They learn a first try is a draft, and they get better on purpose.",
      tone: "green",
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
      line: "They repay a loan and keep the profit.",
      skills: ["Pricing", "Budgeting", "Responsibility"],
      takeaway: "Money becomes something they earn and manage, not just spend.",
      tone: "cream",
    },
  ],
};

/** Proof: photos from Polygnan's last Kids Business Fair (the camp's market day). */
export const marketDay = {
  eyebrow: "It has happened before",
  title: "Last market day,",
  titleAccent: "in pictures.",
  sub: "At Polygnan's Kids Business Fair, teams of kids ran their own stalls: scented candles, hand-painted diyas, handmade cards and art. Real customers, real sales.",
  photos: [
    {
      src: "/images/fair-diyas.jpg",
      alt: "Three girls at their stall showing a hand-painted clay diya to a customer",
      caption: "Pitching hand-painted diyas to a customer",
      w: 1600,
      h: 900,
    },
    {
      src: "/images/fair-cards.jpg",
      alt: "Boys selling handmade cards, bookmarks and portraits to a buyer at their stall",
      caption: "Handmade cards, bookmarks and portraits",
      w: 1600,
      h: 900,
    },
    {
      src: "/images/fair-parent.jpg",
      alt: "Parents talking with a Polygnan team member in front of the fair banner",
      caption: "Families came out to shop and cheer",
      w: 1400,
      h: 1072,
    },
  ],
};

/** Who runs the camp: Polygnan's wider work with kids. */
export const org = {
  eyebrow: "Who runs the camp",
  title: "Built by",
  titleAccent: "Polygnan.",
  body: "Polygnan works with kids in schools and communities on hands-on learning. Beyond Classroom brings that experience into five focused days.",
  tagline: "Empowering young minds through creativity, compassion and confidence.",
  photos: [
    { src: "/images/polygnan-classroom.jpg", alt: "A class of students holding up a giant pair of paper wings covered in their drawings", caption: "Classroom workshops" },
    { src: "/images/polygnan-fieldtrip.jpg", alt: "Children studying trays of insect specimens on a museum field trip", caption: "Field trips" },
    { src: "/images/polygnan-mask.jpg", alt: "A girl proudly holding up a mask she decorated", caption: "Art projects" },
  ],
};

export const faq = {
  title: "Questions from",
  titleAccent: "parents.",
  // TODO: the team will update these answers
  items: [
    {
      q: "Who runs the camp?",
      a: "Polygnan, an organisation that runs hands-on learning programmes for kids in schools and communities. The camp's market day grew out of Polygnan's Kids Business Fair.",
    },
    {
      q: "Is the loan real money?",
      a: "Yes. Each team pitches for a small real-money loan, uses it to buy materials, and repays it on market day.",
    },
    {
      q: "What if a team makes a loss?",
      a: "Answer coming soon.",
    },
    {
      q: "Is my child supervised all day?",
      a: "Answer coming soon.",
    },
    {
      q: "What should my child bring?",
      a: "Answer coming soon.",
    },
    {
      q: "When are the camp dates?",
      a: "We are finalising dates now. Join the waitlist and you will hear first.",
    },
  ],
};

export const waitlist = {
  title: "Ready?",
  titleAccent: "Open shop.",
  sub: "Dates drop soon. Join the waitlist and we will message you first, before seats open to everyone.",
  perks: [
    "First pick of camp dates",
    "The full day-by-day plan in your inbox",
    "A free ‘spot a problem’ activity to try at home",
  ],
  ages: [10, 11, 12, 13, 14],
  sources: ["Instagram", "WhatsApp", "School", "A friend", "Google", "Other"],
};
