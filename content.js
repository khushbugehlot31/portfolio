/* ------------------------------------------------------------------
   ALL SITE CONTENT LIVES HERE. Edit the words, save, publish.

   STILL TO FILL IN: leave "" and the site shows a clearly marked
   placeholder. Fill it and the placeholder disappears.
------------------------------------------------------------------- */
window.CONTENT = {

  fillIns: {
    school: "",        // e.g. "School name, City, 1998 to 2010"
    childhood: "",     // one line: favourite subject, hobby or early dream
    linkedin: "",      // full URL, starting https://
    whyCMU: "",        // 1 to 2 sentences, in her own words
    targetRole: "",    // what she wants next
    photo: "",         // e.g. "photo.jpg", placed next to index.html
    resume: ""         // e.g. "resume.pdf", placed next to index.html
  },

  person: {
    name: "Sanghmitra Wankhade",
    role: "Product Manager",
    email: "sanghmitraw24@gmail.com"
  },

  opening: {
    hook: "Every product has an origin story. So does the person who builds them.",
    sub: "Product Manager. 7+ years. 2 countries. 8 levels.",
    start: "Start the journey",
    quick: "I have 60 seconds",
    dot: "Pull the dot"
  },

  levels: {
    1: {
      nav: "The first spark", title: "The first spark", where: "",
      story: "Every roadmap starts somewhere. Hers starts in a notebook.",
      unlock: "Curiosity", unlockLine: "The one tool that never needs an upgrade.",
      teaser: "Next, the doodles learn to code."
    },
    2: {
      nav: "Learning to build", title: "Learning to build", where: "Indore, 2011 to 2015",
      story: "Four years of computer science. The doodles start to compile.",
      chips: ["Python", "Java", "SQL"],
      unlock: "Technical foundation", unlockLine: "Python, Java and SQL.",
      teaser: "Next, the house lights go down in Rohtak.",
      button: "Open the degree",
      details: [{ h: "B.E. Computer Science", sub: "Rajiv Gandhi Technical University, Indore, 2011 to 2015", items: ["Technical foundation in Python, Java and SQL"] }]
    },
    3: {
      nav: "Learning the business", title: "Learning the business", where: "Rohtak, 2016 to 2018",
      story: "An MBA in Marketing and IT, and one very bright stage to run.",
      unlock: "Business strategy", unlockLine: "Event Management Head, TEDxIIMRohtak.",
      teaser: "Next, stand clear. The Mumbai local is arriving.",
      button: "Open the MBA years",
      details: [
        { h: "MBA in Marketing and IT", sub: "IIM Rohtak, 2016 to 2018", items: ["Event Management Head, TEDxIIMRohtak"] },
        { h: "Side quest: Digital Marketing Trainee", sub: "AeroSoft Corp, Indore, 2017", items: ["Search rankings up 12%", "Click-through rate up 1.5%"] }
      ]
    },
    4: {
      nav: "The proving ground", title: "The proving ground", where: "Mumbai, 2018 to 2022",
      story: "Aditya Birla Group. Four years, two stations, one fast train.",
      stationA: {
        sign: "Strategy", role: "Product Strategy Manager, 2018 to 2020",
        big: "$1.2M", line: "additional revenue from tiered pricing across 10 territories",
        button: "See all four wins",
        details: [{ h: "Product Strategy Manager", sub: "Aditya Birla Group, Mumbai, 2018 to 2020", items: [
          "$1.2M additional revenue from tiered pricing across 10 territories",
          "18% sales increase in 6 months, with go-to-market across 10 cities",
          "15% better revenue coverage, planning for a 30+ person sales team",
          "12% increase in NPS/customer satisfaction"] }]
      },
      stationB: {
        sign: "Product", role: "Product Lead, 2020 to 2022",
        line: "Clear the clutter. Watch sign-ups climb.",
        note: "Simplified illustration",
        friction: ["Type password twice", "Ten-field form", "Surprise survey", "Mystery error"],
        steps: [17, 22, 27, 31, 36],
        done: "17% to 36% new user sign-ups after an onboarding revamp.",
        button: "See all Product Lead wins",
        details: [{ h: "Product Lead", sub: "Aditya Birla Group, Mumbai, 2020 to 2022", items: [
          "New user sign-ups from 17% to 36% after an onboarding revamp",
          "5% uplift in payment success",
          "10% fewer abandoned checkouts",
          "20% of non-performing customers revived"] }]
      },
      unlock: "Product leadership", unlockLine: "Four years of shipping. Then the train slows down.",
      teaser: "Next, an envelope."
    },
    leap: {
      nav: "The leap",
      hush: "The train stops. Something slides under the door.",
      open: "Open the envelope",
      letterTop: "Carnegie Mellon University.", letterBig: "You\u2019re in.",
      passTitle: "Boarding pass", from: "BOM", fromCity: "Mumbai", to: "PIT", toCity: "Pittsburgh",
      passenger: "S. Wankhade", klass: "2023", tear: "Tear to board",
      sky: "Everything she has learned comes along.",
      why: "Why Carnegie Mellon?",
      land: "New continent. New level."
    },
    5: {
      nav: "Levelling up", title: "Levelling up", where: "Pittsburgh, 2023",
      story: "MS in Product Management (STEM) at Carnegie Mellon. She teaches, too.",
      bossTitle: "Boss level: Honda Research Institute",
      boss: "A 0-to-1 concept for an AI-powered travel platform, presented to Honda stakeholders.",
      unlock: "0-to-1 product thinking", unlockLine: "Blank page in, concept out.",
      teaser: "Next, three doors in New Jersey.",
      button: "Open the CMU chapter",
      details: [
        { h: "MS in Product Management (STEM)", sub: "Carnegie Mellon University, Pittsburgh, 2023", items: ["Teaching Assistant"] },
        { h: "Side quest: Product Marketing Intern", sub: "Energizer, St. Louis", items: ["Campaigns for Kroger and Target", "2% increase in e-commerce marketplace sales"] },
        { h: "Boss level: capstone", sub: "Honda Research Institute", items: ["A 0-to-1 concept for an AI-powered travel platform", "Presented to Honda stakeholders"] }
      ]
    },
    6: {
      nav: "The scale-up", title: "The scale-up", where: "New Jersey, 2024 to 2026",
      story: "Tech Product Manager, KATBOTZ. Three doors, any order.",
      doors: [
        { name: "Product", big: "8%", small: "more lead generation", items: ["20+ page website owned end to end", "8% more lead generation"] },
        { name: "Enterprise", big: "$7.5M", small: "cost-reduction potential identified", items: ["4 ERP initiatives and 60+ workshops", "$7.5M in cost-reduction potential identified", "96%+ on-time delivery", "Zero critical defects at go-live on a major ERP implementation"] },
        { name: "Growth", big: "35+", small: "interns in the program", items: ["LinkedIn from 942 to 4,800+ followers in 14 months", "Internship program for 35+ interns", "Podcast with 4+ industry leaders", "Presence at SAP Sapphire 2025 and SAP Insider 2026"] }
      ],
      crowd: { from: 942, to: 4800, line: "LinkedIn followers, in 14 months" },
      unlock: "Scale", unlockLine: "From 942 people to a full house.",
      teaser: "Next, a bigger map."
    },
    7: {
      nav: "The global stage", title: "The global stage", where: "Carmel, Indiana, April 2026 to present",
      story: "Project Manager (Technical Product Management), GyanSys. One transformation, 4 regions.",
      now: "Now playing",
      unlock: "Global transformation", unlockLine: "5,000+ users readied for access.",
      teaser: "Next, the trophy room.",
      button: "Open the current mission",
      details: [{ h: "Project Manager (Technical Product Management)", sub: "GyanSys, Carmel, Indiana, April 2026 to present", items: [
        "PMO execution for an M&A-driven transformation across 4 regions",
        "Access readiness for 5,000+ users",
        "Phased data migration and cutover planning through go-live"] }]
    },
    8: {
      nav: "Unlocking next", title: "Unlocking next",
      story: "The road stops here. Look back for a second.",
      reveal: "It was a growth curve all along."
    }
  },

  trophies: {
    title: "The trophy room",
    line: "Five wins. Pick one up.",
    teaser: "One level left. Nobody has drawn it yet.",
    items: [
      { art: "tiers", big: "$1.2M", small: "additional revenue",
        challenge: "Grow revenue across 10 territories.",
        did: "Introduced tiered pricing as Product Strategy Manager at Aditya Birla Group.",
        result: "$1.2M additional revenue." },
      { art: "lens", big: "$7.5M", small: "cost-reduction potential identified",
        challenge: "Find where cost could come down across 4 ERP initiatives.",
        did: "Ran 60+ workshops as Tech Product Manager at KATBOTZ.",
        result: "$7.5M in cost-reduction potential identified." },
      { art: "door", big: "17% to 36%", small: "sign-ups",
        challenge: "New user sign-ups stood at 17%.",
        did: "Revamped onboarding as Product Lead at Aditya Birla Group.",
        result: "Sign-ups went from 17% to 36%." },
      { art: "horn", big: "942 to 4,800+", small: "followers",
        challenge: "A LinkedIn page with 942 followers.",
        did: "Grew the KATBOTZ page over 14 months.",
        result: "4,800+ followers." },
      { art: "key", big: "5,000+", small: "users readied for access",
        challenge: "An M&A-driven transformation across 4 regions.",
        did: "Runs access readiness as Project Manager at GyanSys.",
        result: "5,000+ users readied for access." }
    ]
  },

  closing: {
    headline: "Level 8 is unwritten. Want to build it together?",
    want: "What I want next",
    email: "Email me", linkedin: "LinkedIn", resume: "Download resume",
    doneTitle: "Journey complete",
    doneLine: "All eight stamps. Keep the page, or send it to someone who is hiring."
  },

  // Three hidden coral paper planes
  planes: [
    "Found one. She is a certified Microsoft Technology Associate in HTML5 and Software Development Fundamentals.",
    "Found one. She volunteered as Corporate Relations Head for Every Child in School.",
    "Found one. She is certified in Advanced Java through Oracle Workforce Development."
  ],

  skills: [
    { h: "Technical", t: "Python, Java, SQL, SPSS, LightSide (AI/ML)" },
    { h: "Design and web", t: "Figma, WordPress, Canva" },
    { h: "Data", t: "Power BI, Tableau" },
    { h: "Enterprise and delivery", t: "SAP, MS Project, Smartsheet" },
    { h: "Certifications", t: "Microsoft Technology Associate (HTML5, Software Development Fundamentals), Advanced Java (Oracle Workforce Development)" },
    { h: "Volunteering", t: "Corporate Relations Head, Every Child in School" }
  ],

  // "I have 60 seconds"
  recruiter: {
    line: "Product Manager with 7+ years across India and the US. Now on a 4-region, M&A-driven transformation at GyanSys.",
    wins: [
      ["$1.2M", "additional revenue from tiered pricing"],
      ["$7.5M", "cost-reduction potential identified"],
      ["17% to 36%", "new user sign-ups"],
      ["942 to 4,800+", "LinkedIn followers in 14 months"],
      ["5,000+", "users readied for access"]
    ],
    jobs: [
      ["2026 to present", "Project Manager (Technical Product Management)", "GyanSys, Carmel, Indiana"],
      ["2024 to 2026", "Tech Product Manager", "KATBOTZ, New Jersey"],
      ["2020 to 2022", "Product Lead", "Aditya Birla Group, Mumbai"],
      ["2018 to 2020", "Product Strategy Manager", "Aditya Birla Group, Mumbai"]
    ],
    study: [
      ["2023", "MS in Product Management (STEM)", "Carnegie Mellon University"],
      ["2016 to 2018", "MBA in Marketing and IT", "IIM Rohtak"],
      ["2011 to 2015", "B.E. Computer Science", "Rajiv Gandhi Technical University"]
    ]
  }
};
