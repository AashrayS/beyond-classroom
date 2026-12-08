/**
 * All page copy lives here so it can be edited without touching layout code.
 * Photos live in /public/images (real photos from Polygnan's programmes).
 */

export const camp = {
  name: "Beyond Classroom",
  org: "Polygnan",
  orgTagline: "Empowering young minds through creativity, compassion and confidence.",
  ages: "Ages 10–14",
  // TODO: replace with the real city / venue
  city: "Venue announced soon",
  datesNote: "Dates announced soon",
  whatsappUrl: "", // e.g. https://wa.me/91XXXXXXXXXX (shown after sign-up when set)
  email: "", // e.g. hello@beyondclassroom.in
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "The fair", href: "#market-day" },
  { label: "What they gain", href: "#outcomes" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Ages 10–14 · Dates announced soon",
  titleTop: "Their first",
  titleEnd: "real business.",
  sub: "Your child spots a real problem, builds a product and sells it to real customers. You watch them earn.",
  ribbon: ["Real customers", "Real money", "Real profit", "Problem solving", "Pitching", "Teamwork", "Confidence"],
  sideImage: "/images/fair-diyas.jpg",
  sideImageAlt: "Three girls at their stall showing a hand-painted clay diya to a customer",
  image: "/images/fair-candles.jpg",
  imageAlt: "Three girls behind their scented-candle stall, Lighted Surroundings, at Polygnan's Kids Business Fair",
};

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
  eyebrow: "About the programme",
  title: "Where learning",
  titleAccent: "meets earning.",
  body: [
    "Beyond Classroom is a hands-on programme by Polygnan where kids aged 10 to 14 start and run a real small business, with real money and real customers.",
    "They team up through games, use AI to brainstorm, make a product and sell it to real people. The profit they earn is theirs to keep.",
  ],
  image: "/images/fair-pitch.jpg",
  imageAlt: "Four girls talking with a Polygnan mentor in front of the Polygnan banner at the Kids Business Fair",
  facts: [
    { k: "Who", v: "Kids aged 10–14" },
    { k: "What", v: "Their own small business" },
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
};

export const days = {
  title: "One idea.",
  titleAccent: "One path to market.",
  sub: "Every step moves them closer to their first real customer.",
  items: [
    {
      step: 1,
      title: "Become a team",
      body: "Games that turn strangers into a team. Then a walk to spot everyday problems.",
      tags: ["Teamwork", "Problem spotting"],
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
};

export const outcomes = {
  title: "What happens to",
  titleAccent: "your child.",
  sub: "Four big shifts. Here is what you will notice when they come home.",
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
};

/** Proof: photos from Polygnan's last Kids Business Fair. */
export const marketDay = {
  eyebrow: "It has happened before",
  title: "Our last fair,",
  titleAccent: "in pictures.",
  sub: "At Polygnan's Kids Business Fair, teams of kids ran their own stalls: scented candles, hand-painted diyas, handmade cards and art. Real customers, real sales.",
  photos: [
    {
      src: "/images/fair-diyas.jpg",
      alt: "Three girls at their stall showing a hand-painted clay diya to a customer",
      title: "Hand-painted diyas", tag: "Kids Business Fair", text: "Three girls show a customer the clay diyas they painted. Talking to strangers about something you made is exactly what the programme practises.",
      w: 1600,
      h: 900,
    },
    {
      src: "/images/fair-cards.jpg",
      alt: "Boys selling handmade cards, bookmarks and portraits to a buyer at their stall",
      title: "Cards, bookmarks and portraits", tag: "Kids Business Fair", text: "A team sells handmade cards, bookmarks and portraits to a buyer at their stall.",
      w: 1600,
      h: 900,
    },
    {
      src: "/images/fair-parent.jpg",
      alt: "Parents talking with a Polygnan team member in front of the fair banner",
      title: "Families came too", tag: "Kids Business Fair", text: "Parents chat with the Polygnan team at the fair. At the fair, families are customers as well.",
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
  body: "Polygnan works with kids in schools and communities on hands-on learning. Beyond Classroom brings that experience to running a real business.",
  tagline: "Empowering young minds through creativity, compassion and confidence.",
  photos: [
    { src: "/images/polygnan-classroom.jpg", alt: "A class of students holding up a giant pair of paper wings covered in their drawings", title: "Classroom workshops", tag: "Polygnan programme", text: "A class holds up a giant pair of paper wings covered in their own drawings.", w: 1800, h: 1013 },
    { src: "/images/polygnan-fieldtrip.jpg", alt: "Children studying trays of insect specimens on a museum field trip", title: "Field trips", tag: "Polygnan programme", text: "Students study trays of insect specimens on a museum visit.", w: 1100, h: 1467 },
    { src: "/images/polygnan-mask.jpg", alt: "A girl proudly holding up a mask she decorated", title: "Art projects", tag: "Polygnan programme", text: "A girl shows off the mask she decorated.", w: 373, h: 667 },
  ],
};

export const faq = {
  title: "Questions from",
  titleAccent: "parents.",
  // TODO: the team will update these answers
  items: [
    {
      q: "Who is behind Beyond Classroom?",
      a: "Polygnan, an organisation that runs hands-on learning programmes for kids in schools and communities. Beyond Classroom grew out of Polygnan's Kids Business Fair.",
    },
    {
      q: "Is the money real?",
      a: "Yes. Teams work with real money to buy materials, and sell to real customers.",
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
      q: "When are the dates?",
      a: "We are finalising dates now. Join the waitlist and you will hear first.",
    },
  ],
};

export const waitlist = {
  title: "Ready?",
  titleAccent: "Open shop.",
  sub: "Dates drop soon. Join the waitlist and we will message you first, before seats open to everyone.",
  perks: [
    "First pick of dates",
    "The full programme plan in your inbox",
    "A free ‘spot a problem’ activity to try at home",
  ],
  ages: [10, 11, 12, 13, 14],
  sources: ["Instagram", "WhatsApp", "School", "A friend", "Google", "Other"],
};

export const statement = {
  kicker: "Real ideas. Real customers. Real profit.",
  line1: "Make it.",
  line2: "Sell it!",
  cta: "Join the waitlist",
  image: "/images/fair-candles.jpg",
};
