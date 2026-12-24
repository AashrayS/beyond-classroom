/**
 * All page copy lives here so it can be edited without touching layout code.
 * Photos live in /public/images (real photos from Polygnan's programmes).
 *
 * Voice (brand kit v2): real, not hyped. Say "young founders" or "kids"; never "kidpreneurs"
 * or "little CEOs". Never promise earnings. Digits for numbers. A source for every statistic.
 * Kids make a DIY product and sell it. They do not build solutions to real-world problems.
 */

export const camp = {
  name: "Founderlings",
  org: "Polygnan",
  whatsappUrl: "", // e.g. https://wa.me/91XXXXXXXXXX (shown after sign-up when set)
};

const report = { href: "/report/first-fair-report.pdf", label: "See the first wave report" };

export const nav = [
  { label: "What it is", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Skills", href: "#learn" },
  { label: "Why early", href: "#why" },
  { label: "First wave", href: "#impact" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Founderlings by Polygnan",
  titleTop: "Your child’s",
  titleEnd: "first business.",
  sub: "A business and entrepreneurship programme where kids set up a mini company, make their own DIY product and sell it to real customers.",
  proof: "34 young founders made ₹22.2K in real sales in our first wave.",
  ribbon: ["Business fundamentals", "Pitching to a bank", "Budgeting", "Making", "Pricing", "Branding", "Marketing", "Selling"],
  sideImage: "/images/fair-engraving.jpg",
  sideImageAlt: "Three boys arranging products on their engraving stall at the fair",
  image: "/images/fair-candles.jpg",
  imageAlt: "Three girls behind their scented-candle stall, Lighted Surroundings, at Polygnan’s Kids Business Fair",
};

export const about = {
  eyebrow: "What it is",
  title: "A mini company,",
  titleAccent: "run by kids.",
  image: "/images/report-group.jpg",
  imageAlt: "The 34 young founders of the first wave with Polygnan mentors, together on the steps",
  facts: [
    { k: "Who it’s for", v: "Kids who love making things, and kids who have never tried. No business idea needed." },
    { k: "What they do", v: "Register a mini company, pitch to a mock bank, make their own DIY product and sell it at a fair." },
    { k: "How they learn", v: "By running each part themselves, with mentors beside them." },
    { k: "What they leave with", v: "A product they have sold, a grasp of business fundamentals, branding, marketing and finances, and the habit of spotting problems a business could solve." },
  ],
};

export const days = {
  title: "From company name",
  titleAccent: "to first sale.",
  sub: "It starts with a name and ends with real customers. In between, there’s a loan to repay.",
  items: [
    {
      step: 1,
      title: "Start a company",
      body: "They form a team, pick something people would buy, and give the company a name and logo. A virtual CA helps them register it, and they get a mock PAN card.",
      tags: ["Business fundamentals"],
    },
    {
      step: 2,
      title: "Pitch to the bank",
      body: "But raw materials cost money. So they plan a budget, pitch to a mock bank and take a loan. It has to be repaid with interest.",
      tags: ["Finance", "Pitching"],
    },
    {
      step: 3,
      title: "Make and price",
      body: "Now the product has to earn back the loan. They make their DIY product, add up the cost, study the market and set a price.",
      tags: ["Making", "Pricing"],
    },
    {
      step: 4,
      title: "Brand and market",
      body: "But nobody has heard of the company yet. So they design flyers and packaging, decorate their stall and practise the sales pitch.",
      tags: ["Branding", "Marketing"],
    },
    {
      step: 5,
      title: "Sell and settle up",
      body: "At the fair, real customers decide. The kids sell, repay the loan and work out their profit or loss. Any profit is theirs.",
      tags: ["Selling", "Profit and loss"],
    },
  ],
};

/** What kids learn, in broad everyday words, so it still fits as the programme grows for older kids. */
export const learn = {
  title: "What kids",
  titleAccent: "will learn.",
  sub: "The basics of business, learned by running a mini company.",
  groups: [
    { name: "Business", topics: ["How a business starts", "Making a product", "Branding", "Marketing and selling"] },
    { name: "Money", topics: ["How a bank works", "Borrowing and paying back", "Planning a budget", "Looking after money"] },
    { name: "Everyday maths", topics: ["Adding up costs", "Setting a price", "Profit and loss"] },
    { name: "People skills", topics: ["Speaking with confidence", "Working as a team", "Being creative", "Hearing “no” and trying again"] },
  ],
};

export const outcomes = {
  title: "What they",
  titleAccent: "take away.",
  sub: "The business fundamentals and acumen they practise while running a company.",
  items: [
    {
      word: "Understand",
      line: "How a business spots what people need.",
      takeaway: "They start noticing real problems around them, and ask how a business could solve one.",
      tone: "sage",
    },
    {
      word: "Build",
      line: "How an idea becomes a product.",
      takeaway: "They make a sample, find what’s wrong with it and fix it before making the rest.",
      tone: "teal",
    },
    {
      word: "Manage",
      line: "How to budget, borrow and price.",
      takeaway: "They can work out what a candle costs to make and what to sell it for.",
      tone: "sun",
    },
    {
      word: "Sell and earn",
      line: "How to brand it, market it and earn from it.",
      takeaway: "They can explain a product to a stranger, and hear “no” without giving up.",
      tone: "orange",
    },
  ],
};

/** Big-type moment with the dotted circles and a waitlist button. */
export const statement = {
  kicker: "Real products.\nReal customers.",
  line1: "Make it.",
  line2: "Sell it!",
  cta: "Join the waitlist",
  image: "/images/fair-candles.jpg",
};

/** Why kids should meet business early: three things they practise, plus one sourced number. */
export const why = {
  eyebrow: "Why start early",
  title: "Why learn business",
  titleAccent: "this early?",
  sub: "Kids get better at budgeting and selling through hands-on practice. In a mini company, a wrong price costs them a few sales at one fair.",
  stat: {
    // Rosendahl Huber, Sloof & van Praag (2012): 9 self-reported skills tested, 7 rose significantly more than in the control group.
    n: "7 of 9",
    label: "skills grew more in kids who ran a mini company than in kids who didn’t, including persistence, creativity and self-belief.",
    source: "University of Amsterdam study of 2,751 primary school pupils and a similar programme, 2012",
    href: "https://www.econstor.eu/bitstream/10419/58654/1/715986090.pdf",
  },
  items: [
    { title: "They make things people buy.", body: "Our first 34 young founders made 450 DIY products, including candles, coasters and resin art.", image: "/images/report-coasters.jpg", alt: "Hand-painted coasters made by the kids", position: "40% 50%" },
    { title: "They handle money.", body: "They budget a loan, set prices, take payments and give the right change.", image: "/images/report-stall-sale.jpg", alt: "Girls at their stall handing a product to a customer", position: "40% 50%" },
    { title: "They make the decisions.", body: "AI can help them brainstorm. The kids choose the product, the price and the pitch.", image: "/images/report-workshop-table.jpg", alt: "Kids planning on paper around a table with a mentor", position: "50% 55%" },
  ],
};

/** Results from the first wave, taken from Polygnan's event report, plus press coverage. */
export const impact = {
  eyebrow: "Our first wave",
  title: "They made it.",
  titleAccent: "People bought it.",
  intro: "In April 2025, 9 mini companies had DIY products to sell and a loan to repay. Then Polygnan’s Kids Business Fair opened.",
  stats: [
    { n: "34", label: "young founders" },
    { n: "9", label: "mini companies, each with its own name and logo" },
    { n: "450", label: "DIY products made by the kids" },
    { n: "600+", label: "visitors at the fair" },
    { n: "₹22.2K", label: "in real sales" },
  ],
  report,
  statsSource: "Source: Polygnan’s first wave event report",
  /** What the press wrote. Note: the TOI site shows "Access Denied" to some visitors. */
  press: [
    {
      outlet: "The Hindu",
      logo: { src: "/press/the-hindu.svg", w: 660, h: 62 },
      quote: "…subjects rarely covered in traditional classrooms but essential for life, from understanding how businesses are built, how banks work, creating, marketing, and selling their products.",
      date: "28 April 2025",
      url: "https://www.thehindu.com/news/national/karnataka/a-summer-camp-with-a-difference/article69501450.ece",
    },
    {
      outlet: "The Times of India",
      logo: { src: "/press/toi.png", w: 153, h: 85 },
      quote: "More than just business, the camp instilled confidence, communication skills, and financial awareness.",
      date: "28 April 2025",
      url: "https://timesofindia.indiatimes.com/city/mysuru/kids-business-fair-ignites-entrepreneurship-skills-in-children/articleshow/120704605.cms",
    },
  ],
};

/**
 * Parent and kid quotes. The section stays hidden until there is at least one.
 * Add only real quotes with consent: first name plus role, e.g.
 * { quote: "…", name: "Asha", role: "Parent, first wave" }
 */
export const testimonials = {
  title: "In their",
  titleAccent: "own words.",
  items: [] as { quote: string; name: string; role: string }[],
  /**
   * Layout samples, NOT real quotes. They only show on a computer that sets SHOW_SAMPLE_TESTIMONIALS=1
   * in .env.local, never on Vercel, and they disappear once `items` has a real quote.
   */
  samples: [
    { quote: "Sample text. A parent says what changed at home after the programme, in two or three sentences.", name: "Parent’s first name", role: "Parent, first wave" },
    { quote: "Sample text. A young founder says what they made, what went wrong and what they sold.", name: "Kid’s first name", role: "Young founder, first wave" },
    { quote: "Sample text. A parent says what surprised them when they saw their child selling at the fair.", name: "Parent’s first name", role: "Parent, first wave" },
  ],
};

/** Photo gallery from the first wave: workshop, products, fair. */
export const gallery = {
  title: "Workshop table",
  titleAccent: "to market stall.",
  sub: "Every product here was made by the kids. Tap a photo to see it larger.",
  photos: [
    { src: "/images/report-workshop-table.jpg", alt: "Kids planning on paper around a table with a Polygnan mentor", w: 1125, h: 1316 },
    { src: "/images/workshop-sewing.jpg", alt: "Kids watching a sewing machine in use at a workshop table covered in materials", w: 1600, h: 1200 },
    { src: "/images/report-workshop-floor.jpg", alt: "Kids sitting in a circle with a mentor and a box of craft materials", w: 1800, h: 643 },
    { src: "/images/report-coasters.jpg", alt: "Hand-painted coasters made by the kids", w: 1590, h: 1063 },
    { src: "/images/report-resin.jpg", alt: "Resin art and decorated trays made by the kids", w: 1337, h: 1033 },
    { src: "/images/fair-engraving.jpg", alt: "Three boys arranging products on their engraving stall at the fair", w: 1600, h: 1332 },
    { src: "/images/fair-candles.jpg", alt: "Three girls behind their scented-candle stall, Lighted Surroundings", w: 1200, h: 1600 },
    { src: "/images/report-stall-sale.jpg", alt: "Girls at their stall handing a product to a customer", w: 1194, h: 819 },
    { src: "/images/fair-diyas.jpg", alt: "Kids talking to visitors at their stall", w: 1600, h: 900 },
    { src: "/images/report-stall-browse.jpg", alt: "Visitors browsing handmade products at a stall", w: 1473, h: 1220 },
    { src: "/images/fair-cards.jpg", alt: "Kids serving visitors at a busy stall", w: 1600, h: 900 },
    { src: "/images/report-group.jpg", alt: "The first wave of young founders with Polygnan mentors", w: 1800, h: 915 },
  ],
};

/** Who runs it. Facts and photo from polygnan.org/about-us. */
export const founders = {
  title: "Meet the",
  titleAccent: "founders.",
  image: "/images/founders.jpg",
  imageAlt: "Prajwal and Chandana smiling in Polygnan T-shirts",
  story: [
    "Chandana and Prajwal worked in tech in the US. They also volunteered with students, there and in India, and saw a gap: kids abroad were encouraged to explore and experiment, but many talented kids back home didn’t get the exposure or the guidance.",
    "So they left their tech careers, came back to India and started Polygnan.",
  ],
  people: [
    { name: "Chandana Shivanand", role: "CEO and founder", bio: "Previously at Meta and Microsoft." },
    { name: "Prajwal R Prasad", role: "CTO and founder", bio: "Previously at Oracle." },
  ],
};

export const faq = {
  title: "Questions,",
  titleAccent: "answered.",
  groups: [
    {
      label: "Programme",
      items: [
        {
          q: "What is Founderlings?",
          a: ["Founderlings is Polygnan’s business and entrepreneurship programme for kids. They set up a mini company, make their own DIY product and sell it to real customers."],
        },
        {
          q: "What do kids make?",
          a: ["DIY products. The kids make them themselves and sell them at a stall. Our first young founders made candles, coasters, greeting cards, resin art, bookmarks, keychains, scrunchies and more."],
        },
        {
          q: "Does my child need a business idea before joining?",
          a: ["No. We help kids look at what people need, explore what they enjoy making and choose a product. If your child already has an idea, they can develop it further."],
        },
        {
          q: "Do kids work alone or in teams?",
          a: ["In teams. Each team runs its own mini company and shares the work. In our first wave, 34 kids ran 9 companies."],
        },
        {
          q: "Is it only for kids who want to become entrepreneurs?",
          a: ["No. Kids practise talking to strangers, handling money and finishing what they started. They can use those in any career."],
        },
        {
          q: "Who runs it?",
          a: ["Polygnan, a non-profit founded by Chandana Shivanand and Prajwal R Prasad. Polygnan mentors guide the kids at every step."],
        },
      ],
    },
    {
      label: "Business",
      items: [
        {
          q: "What will my child learn about business?",
          a: ["Business fundamentals: how a company starts, budgeting, loans and interest, pricing, branding, marketing, selling, and profit and loss. They use each one in their own company."],
        },
        {
          q: "How does the bank work?",
          a: ["We run a mock bank as part of the programme. Kids plan a budget, pitch their idea and take a loan to buy raw materials. After the fair they repay it with interest."],
        },
        {
          q: "Who buys the products?",
          a: ["Visitors to the fair. That can include family, friends, neighbours and the wider public. Our first fair had more than 600 visitors."],
        },
        {
          q: "Who keeps the profit?",
          a: ["The kids do. Once the loan is repaid with interest, any profit belongs to the young founders who made it. We don’t promise a profit, because a real business can’t either."],
        },
        {
          q: "What if my child doesn’t sell much?",
          a: ["It happens to real businesses too. Kids go over what customers said and decide what to change next time: the product, the price or the pitch. We don’t measure success by sales alone."],
        },
      ],
    },
    {
      label: "Joining",
      items: [
        {
          q: "How do I sign my child up?",
          a: ["Join the waitlist on this page. We’ll contact you when the next wave opens."],
          waitlist: true,
        },
        {
          q: "When and where is the next one?",
          a: ["We’ll send the dates and the place to families on the waitlist first."],
        },
      ],
    },
  ] as { label: string; items: { q: string; a: string[]; waitlist?: boolean }[] }[],
};

export const waitlist = {
  eyebrow: "The next wave",
  title: "Join the",
  titleAccent: "waitlist.",
  sub: "Leave your details and we’ll contact you when the next wave of Founderlings opens.",
  /** Only list what we really deliver: both of these work today. */
  perks: ["You hear first when places open", "You get the first wave report as soon as you sign up"],
  report,
  sources: ["Instagram", "WhatsApp", "School", "A friend", "Google", "Other"],
};
