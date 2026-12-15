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
  { label: "Results", href: "#impact" },
  { label: "How it works", href: "#how-it-works" },
  { label: "The fair", href: "#market-day" },
  { label: "What they gain", href: "#outcomes" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Beyond Classroom by Polygnan",
  titleTop: "Learn by",
  titleEnd: "doing.",
  sub: "A hands-on programme where kids spot real problems, create, pitch and test ideas with real people, and grow the confidence school can't teach.",
  ribbon: ["Problem solving", "Creativity", "Confidence", "Pitching", "Real customers", "Money skills", "Learning by doing"],
  sideImage: "/images/fair-diyas.jpg",
  sideImageAlt: "Kids at their stall at Polygnan's Kids Business Fair",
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
  titleAccent: "Kids learn to run it.",
  body: "Creative thinking, resilience and curiosity are the skills rising fastest. They are learned by doing, not by memorising.",
};

export const about = {
  eyebrow: "About Beyond Classroom",
  title: "Where learning",
  titleAccent: "meets doing.",
  body: [
    "Beyond Classroom is a hands-on programme by Polygnan, where kids learn by doing real things, with real people and real stakes.",
    "They spot a problem, brainstorm with AI, design and make something, and test it in the real world. Taking it to real customers is one part of the journey.",
  ],
  image: "/images/report-group.jpg",
  imageAlt: "The kids and Polygnan mentors from the first wave of Beyond Classroom, together on the steps",
  facts: [
    { k: "Who", v: "Curious young minds" },
    { k: "What", v: "Real-world projects, start to finish" },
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
};

export const outcomes = {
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
};

/** Proof: photos from Polygnan's last Kids Business Fair. */
export const marketDay = {
  eyebrow: "It has happened before",
  title: "Our first wave,",
  titleAccent: "in pictures.",
  sub: "Kids made their own products, ran their own stalls and sold to real customers at Polygnan's Kids Business Fair.",
  photos: [
    { src: "/images/fair-diyas.jpg", alt: "Kids at their stall at Polygnan's Kids Business Fair", w: 1600, h: 900 },
    { src: "/images/report-stall-sale.jpg", alt: "Girls at their stall handing a product to a customer at Polygnan's Kids Business Fair", w: 1194, h: 819 },
    { src: "/images/fair-cards.jpg", alt: "Kids at their stall at Polygnan's Kids Business Fair", w: 1600, h: 900 },
    { src: "/images/report-coasters.jpg", alt: "Hand-painted coasters made by the kids", w: 1590, h: 1063 },
    { src: "/images/report-stall-browse.jpg", alt: "Visitors browsing handmade products at a stall at the Kids Business Fair", w: 1473, h: 1220 },
    { src: "/images/fair-parent.jpg", alt: "Visitors at Polygnan's Kids Business Fair", w: 1400, h: 1072 },
    { src: "/images/report-resin.jpg", alt: "Resin art pieces made by the kids", w: 1337, h: 1033 },
    { src: "/images/report-workshop-table.jpg", alt: "Kids planning their business around a table with a Polygnan mentor", w: 1125, h: 1316 },
  ],
};

/** Results from the first fair, taken from Polygnan's event report, plus press coverage. */
export const impact = {
  eyebrow: "Our first wave",
  title: "Real kids.",
  titleAccent: "Real results.",
  intro: "What 34 kids made and sold at our first fair, straight from the event report.",
  stats: [
    { n: "34", label: "young founders" },
    { n: "9", label: "mock companies, each with its own name and logo" },
    { n: "450", label: "handmade products" },
    { n: "600+", label: "visitors at the stalls" },
    { n: "₹22.2K", label: "in real sales" },
    { n: "100%", label: "of profits donated to an old-age home" },
  ],
  quote: "More than just business, the camp instilled confidence, communication skills, and financial awareness.",
  quoteBy: "The Times of India, April 2025",
  quoteHref:
    "https://timesofindia.indiatimes.com/city/mysuru/kids-business-fair-ignites-entrepreneurship-skills-in-children/articleshow/120704605.cms",
  press: [
    {
      outlet: "The Hindu",
      logo: { src: "/press/the-hindu.svg", w: 660, h: 62 },
      headline: "A summer camp with a difference!",
      date: "28 April 2025",
      url: "https://www.thehindu.com/news/national/karnataka/a-summer-camp-with-a-difference/article69501450.ece",
    },
    {
      outlet: "The Times of India",
      logo: { src: "/press/toi.png", w: 153, h: 85 },
      headline: "Kids’ business fair ignites entrepreneurship skills in children",
      date: "April 2025",
      url: "https://timesofindia.indiatimes.com/city/mysuru/kids-business-fair-ignites-entrepreneurship-skills-in-children/articleshow/120704605.cms",
    },
  ],
  report: { href: "/report/first-fair-report.pdf", label: "View the first wave report", note: "The full story in 11 pages · PDF, 2 MB" },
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
  groups: [
    {
      label: "The basics",
      items: [
        {
          q: "What is Beyond Classroom?",
          a: [
            "Beyond Classroom is an experiential learning initiative that empowers young minds to explore entrepreneurship through real-world experiences. Students discover their interests, identify opportunities, interact with entrepreneurs, build their own ideas to take it to the market and experience what it takes to become a founder."
          ]
        },
        {
          q: "Who can participate in Beyond Classroom?",
          a: [
            "Our current entrepreneurship programs are open to school students. Students from all educational backgrounds and levels of exposure are welcome."
          ]
        },
        {
          q: "Is Beyond Classroom only for children who want to become entrepreneurs?",
          a: [
            "Not at all. Our objective is not to make every child a business owner, but to help children develop an entrepreneurial mindset, the ability to identify opportunities, take initiative, solve problems, experiment and turn ideas into action."
          ]
        },
        {
          q: "What skills will my child develop through Beyond Classroom?",
          a: [
            "Beyond business knowledge, students will have opportunities to develop creativity, critical thinking, problem-solving, communication, financial literacy, leadership, teamwork, decision-making, confidence, adaptability and resilience.",
            "These are skills that remain valuable irrespective of the career they choose in the future."
          ]
        },
        {
          q: "How can I register my child?",
          a: [
            "Parents of students can register their interest by joining the waitlist on this page. Details about upcoming programs, schedules, locations, formats and fees will be communicated as they become available."
          ],
          waitlist: true
        }
      ]
    },
    {
      label: "What they build",
      items: [
        {
          q: "What exactly will my child be doing during the program?",
          a: [
            "Students will explore the world of entrepreneurship through hands-on activities, founder interactions, customer conversations, brainstorming, DIY product development, branding, financial literacy, marketing and selling to the public.",
            "Depending on their interests, they may build a product, develop a service, explore a digital business, begin a content creation journey or work on solving a real-world problem."
          ]
        },
        {
          q: "What kind of businesses can students build?",
          a: [
            "The possibilities are open-ended! Young students can create handmade products such as bookmarks, scrunchies, greeting cards, jewellery, artwork, educational charts, fridge magnets and electronic items.",
            "They can also explore technology-based solutions, digital businesses, content creation, games, food and beverages, social enterprises, creative ventures and sustainable businesses.",
            "We encourage students to explore ideas that genuinely excite them rather than restricting them to a predefined set of projects."
          ]
        },
        {
          q: "Will all students be working on the same project?",
          a: [
            "No. Every child brings a different set of interests, experiences, skills and ideas.",
            "While students are introduced to common entrepreneurship fundamentals, what they choose to build and the complexity of their projects can vary. Our approach is flexible and adaptable to each child's learning journey."
          ]
        },
        {
          q: "Can younger students work on advanced business ideas?",
          a: [
            "Absolutely! We do not restrict business ideas purely based on a student's age or class.",
            "If a student demonstrates interest in technology, digital products or solving a complex real-world problem, we are happy to explore and guide them based on their readiness, feasibility and the support available."
          ]
        },
        {
          q: "Does my child need to have a business idea before joining?",
          a: [
            "Not at all. Students will be guided through discovering their interests, observing problems, exploring opportunities and brainstorming ideas.",
            "Children who already have an idea are equally welcome to develop it further."
          ]
        }
      ]
    },
    {
      label: "What they learn",
      items: [
        {
          q: "Will students get to interact with real entrepreneurs?",
          a: [
            "Yes! Understanding entrepreneurship from people who have experienced it firsthand is an important part of our learning approach.",
            "Depending on the program, students may interact with founders and business owners, interview them, ask questions and understand their day-to-day responsibilities, challenges, failures and decision-making processes."
          ]
        },
        {
          q: "Will students learn how to identify real-world problems?",
          a: [
            "Yes. Students are encouraged to observe their surroundings, speak to people, ask meaningful questions and understand everyday challenges.",
            "They learn that entrepreneurship is not just about creating something to sell, but also about identifying needs and building solutions that create value for others."
          ]
        },
        {
          q: "Will my child learn about money and business finances?",
          a: [
            "Yes. Students will be introduced to practical financial concepts such as investment, banking, loans, interest, repayment, budgeting, expenses, pricing, revenue, profit and loss.",
            "They will understand these concepts by applying them to their own ventures rather than learning them solely through theory."
          ]
        },
        {
          q: "Can my child explore content creation as a business?",
          a: [
            "Yes. Students interested in storytelling, art, education, technology or other creative areas can explore content creation and understand how creators build an audience, communicate ideas and create value through digital platforms.",
            "Activities will be designed with age-appropriate digital safety and parental involvement wherever necessary."
          ]
        }
      ]
    },
    {
      label: "Selling",
      items: [
        {
          q: "Will students get to sell their products to real customers?",
          a: [
            "Yes! Programs that include our marketplace experience give students the opportunity to set up their own stalls, showcase their products or services, interact with customers and experience real-world selling.",
            "Students learn how to communicate the value of their products, handle customer questions, manage transactions and understand customer feedback."
          ]
        },
        {
          q: "Who can visit and purchase from the students' businesses?",
          a: [
            "Depending on the program and venue, parents, friends, family members, neighbours, members of the local community and the wider public may be invited to explore and purchase from student-led businesses.",
            "The objective is to give children exposure to real customers in a supervised and supportive environment."
          ]
        },
        {
          q: "What if my child's idea is not a physical product that can be sold at a stall?",
          a: [
            "Not every business needs to have a physical product. Students working on digital products, content creation, services or technology-based solutions can showcase their work through demonstrations, presentations, prototypes, customer testing or other suitable formats.",
            "We adapt the final experience based on the nature of the student's venture."
          ]
        },
        {
          q: "What happens if my child does not make any sales or profit?",
          a: [
            "Entrepreneurship is about experimenting, learning and improving. Not making a sale or profit can be just as valuable a learning experience.",
            "Students are encouraged to reflect on their decisions, understand customer feedback and explore what they could do differently.",
            "Success is not measured solely by financial outcomes."
          ]
        }
      ]
    },
    {
      label: "Format & schools",
      items: [
        {
          q: "How long is the Beyond Classroom program?",
          a: [
            "The duration varies depending on the program, its learning objectives and the participating cohort.",
            "We may conduct short workshops, weekend programs, holiday camps or longer entrepreneurship experiences. The specific duration and schedule will be communicated for each program."
          ]
        },
        {
          q: "Are the programs conducted online or in person?",
          a: [
            "Beyond Classroom can be delivered through online, in-person or hybrid formats, depending on the program requirements, location and participating students.",
            "Hands-on activities, founder interactions and marketplace experiences will be adapted accordingly."
          ]
        },
        {
          q: "Does Beyond Classroom partner with schools and institutions?",
          a: [
            "Yes! We welcome collaborations with schools, educational institutions, learning centres, residential communities and other organisations interested in bringing experiential entrepreneurship education to children."
          ]
        },
        {
          q: "Can the program be customised for our school or community?",
          a: [
            "Yes. We understand that every institution and student community has different needs.",
            "We are happy to explore customised programs based on students' interests, existing exposure, learning objectives, available resources, duration and preferred mode of delivery."
          ]
        }
      ]
    }
  ] as { label: string; items: { q: string; a: string[]; waitlist?: boolean }[] }[],
};

export const waitlist = {
  title: "Ready?",
  titleAccent: "Let's begin.",
  sub: "Join the waitlist and we will keep you posted.",
  perks: [
    "Early access, before anyone else",
    "The first wave report, right after you sign up",
    "The full programme plan by email",
    "A free ‘spot a problem’ activity to try",
  ],
  report: { href: "/report/first-fair-report.pdf", label: "Download the first wave report", size: "PDF, 2 MB" },
  sources: ["Instagram", "WhatsApp", "School", "A friend", "Google", "Other"],
};

export const statement = {
  kicker: "Real ideas. Real people. Real learning.",
  line1: "Think it.",
  line2: "Make it!",
  cta: "Join the waitlist",
  image: "/images/fair-candles.jpg",
};
