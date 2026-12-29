export type CaseStudyImage = {
  src: string;
  width: number;
  height: number;
  caption?: string;
};

// Which shelf a project sits on in Featured Builds.
export type Category = "websites" | "store" | "apps" | "others";

// Before/after comparison shown at the top of a case study.
export type Compare = {
  before: CaseStudyImage;
  after: CaseStudyImage;
  note?: string; // What changed and why it matters
};

export type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  category: Category;
  status?: "live" | "in-progress";
  liveUrl?: string;
  repoUrl?: string;

  // Case study (optional, only the strongest projects have one)
  slug?: string;
  featured?: boolean;
  client?: string;
  year?: string;
  role?: string;
  // Short one-liner shown under the case-study hero
  tagline?: string;
  problem?: string;
  approach?: string[];
  outcome?: string[];
  highlights?: string[];
  gallery?: CaseStudyImage[];
  // Play-Store-style horizontal rail of app screens
  screens?: CaseStudyImage[];
  // Before/after comparison (stores, redesigns)
  compare?: Compare;
};

export const projects: Project[] = [
  {
    title: "SimplyFit Muslims: Website Rebuild",
    description:
      "A full redesign of a Muslim fitness coaching brand's website, moving it off a Kajabi template onto a custom site where the owner can edit the words and courses himself.",
    image: "/projects/simplyfit/cover.webp",
    stack: ["Next.js", "React", "TypeScript", "Sanity", "Netlify"],
    category: "websites",
    status: "in-progress",
    slug: "simplyfit-muslims",
    featured: true,
    client: "SimplyFit Muslims",
    year: "2026",
    role: "Design & full-stack development",
    tagline:
      "A coaching brand with a clear message, on a template that didn't show it. I redesigned the site page by page and rebuilt it as a custom site the owner can edit himself.",
    problem:
      "SimplyFit Muslims coaches busy Muslims to lose weight in a way that fits their faith. Their website ran on Kajabi: a stock template with long pages of plain text, so the site looked like many others and the brand did not stand out.",
    approach: [
      "Started with mockups and agreed the look before writing any code: navy, orange and warm cream, with bold headlines.",
      "Rebuilt the site one page at a time: home, about, programs, contact, free guides, a quiz, and the free courses.",
      "Gave the free masterclass and 7-day challenge their own one-screen sign-up pages, and a course player with progress and a journal.",
      "Added a simple editor (Sanity), so the owner can change words, lessons and videos without a developer.",
      "Designed every page for phones and computers together, and checked it on both sizes.",
    ],
    outcome: [
      "A custom site with one clear path: start free, then choose a program.",
      "The owner can edit the page words and courses himself.",
      "Still in progress: the new site is finished page by page and is not public yet.",
    ],
    highlights: [
      "Full redesign, from mockups to working site",
      "Course player with lessons, progress and a journal",
      "A short quiz and a chooser that point visitors to the right start",
      "Owner edits words and courses himself (Sanity)",
    ],
    compare: {
      before: {
        src: "/projects/simplyfit/before.webp",
        width: 1280,
        height: 800,
        caption: "The original site, on a Kajabi template.",
      },
      after: {
        src: "/projects/simplyfit/after.webp",
        width: 1440,
        height: 900,
        caption: "The custom redesign.",
      },
      note:
        "The old homepage opened with a question and one button. The new one says what the coaching does, shows the free 7-day challenge right away, and gives visitors two clear next steps.",
    },
    gallery: [
      {
        src: "/projects/simplyfit/cover.webp",
        width: 1600,
        height: 1000,
        caption: "The new homepage, on a computer and a phone.",
      },
      {
        src: "/projects/simplyfit/challenge-lessons.webp",
        width: 1440,
        height: 900,
        caption: "The 7-day challenge: lessons, progress and a daily journal in one place.",
      },
      {
        src: "/projects/simplyfit/about.webp",
        width: 1440,
        height: 900,
        caption: "The About page, telling the founders' story.",
      },
      {
        src: "/projects/simplyfit/quiz.webp",
        width: 1440,
        height: 900,
        caption: "A two-minute quiz that shows visitors where to start.",
      },
    ],
    screens: [
      { src: "/projects/simplyfit/phone-1-home.webp", width: 540, height: 1169, caption: "The homepage." },
      { src: "/projects/simplyfit/phone-2-about.webp", width: 540, height: 1169, caption: "The story behind the brand." },
      { src: "/projects/simplyfit/phone-3-challenge-signup.webp", width: 540, height: 1169, caption: "Joining the free challenge, all on one screen." },
      { src: "/projects/simplyfit/phone-4-challenge-lessons.webp", width: 540, height: 1169, caption: "Watching a lesson." },
      { src: "/projects/simplyfit/phone-5-quiz.webp", width: 540, height: 1169, caption: "The two-minute quiz." },
    ],
  },
  {
    title: "Nafiis Syukri: Strength & Mobility Coaching",
    description:
      "A coaching website designed to turn Instagram followers into booked clients, with the owner able to edit every word, photo, and price themselves without a developer.",
    image: "/projects/nafiis.png",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Sanity"],
    category: "websites",
    status: "live",
    liveUrl: "https://sfm-nafiis.vercel.app/",
    slug: "nafiis",
    featured: true,
    client: "Self-initiated spec build",
    year: "2026",
    role: "Design & full-stack development",
    tagline:
      "A custom-designed coaching site that's easy to run yourself and built to bring in enquiries. I built it end to end as a self-directed project, to practise the kind of work I'd love to do for clients.",
    problem:
      "Nafiis is a strength & mobility coach with a growing Instagram following, but no website to turn that attention into bookings. So I built the kind of site I'd want to make for a client like him: one that looks professional, helps turn visitors into enquiries, shows up on Google, and, most importantly, that he could update himself anytime, without paying a developer for every small change.",
    approach: [
      "Studied his Instagram to capture his real voice and look, including the faith-and-fitness angle that sets him apart, so the site feels unmistakably his.",
      "Designed every page around one goal: getting visitors to book. Clear headline, simple program options, real testimonials, an FAQ, and 'message on WhatsApp / book a call' buttons throughout.",
      "Set it up so the owner can edit any part of the site himself (text, photos, prices, testimonials) through a simple editor, with a 'preview before it goes live' safety net.",
      "Built it to be found on Google: the technical SEO groundwork so the business can show up in search and look polished when shared on WhatsApp or Instagram.",
      "Designed mobile-first, since that's where his audience is, so it looks sharp on a phone every time.",
    ],
    outcome: [
      "A professional marketing site with the essentials a small business needs: custom design, full owner control, and SEO built in.",
      "The owner runs it himself: change wording, swap photos, add a testimonial, or reorder programs in minutes, no developer needed.",
      "Built to be discovered, with the SEO groundwork in place and a polished preview when someone shares the link.",
    ],
    highlights: [
      "Edit every section yourself, no developer needed (Sanity CMS)",
      "Preview changes safely before they go live (draft → publish)",
      "Built so Google can find and feature the business (structured data)",
      "Looks polished when shared on WhatsApp & social (social cards)",
      "Set up to be discovered in search (sitemap + Search Console)",
      "Designed to turn phone visitors into bookings (mobile-first)",
    ],
    gallery: [
      {
        src: "/projects/nafiis-home.png",
        width: 1920,
        height: 9427,
        caption: "The full site, built around one job: helping turn visitors into booked clients.",
      },
      {
        src: "/projects/nafiis-studio.png",
        width: 1897,
        height: 863,
        caption:
          "Behind the scenes: the owner edits every section here himself, and previews before publishing.",
      },
      {
        src: "/projects/nafiis.png",
        width: 1200,
        height: 630,
        caption: "How the site looks when shared on WhatsApp or social: polished, not a bare link.",
      },
    ],
  },
  {
    title: "Kettlebell Strength for Brothers",
    description:
      "A landing page for an online kettlebell coach, built to book discovery calls. Calm, considered design aimed at busy Muslim men who want to get back in shape.",
    image: "/projects/kettlebell.webp",
    stack: ["Next.js", "TypeScript", "Tailwind", "Veo"],
    category: "websites",
    status: "live",
    liveUrl: "https://kettlebell-landing.vercel.app/",
  },
  {
    title: "Stampede Stompers: Teacher Stamp Store",
    description:
      "A rebuilt online store for a teacher-stamp brand, moved off Shopify onto a custom storefront with Stripe, so there's no monthly platform fee to keep it running.",
    image: "/projects/stampede.webp",
    stack: ["Next.js", "Sanity", "Stripe", "Tailwind", "Resend"],
    category: "store",
    status: "live",
    liveUrl: "https://stampede-stompers.vercel.app/",
    slug: "stampede-stompers",
    featured: true,
    client: "Stampede Stompers",
    year: "2026",
    role: "Design & full-stack development",
    tagline:
      "The old store ran on Shopify: a monthly fee whether or not anything sold, on a template that looked like every other store. I rebuilt it as a custom storefront on Stripe that costs almost nothing to keep online in a quiet month.",
    problem:
      "The business sold teacher stamps on Shopify. That meant a monthly platform fee that had to be paid even in quiet months, and a theme that looked like every other Shopify store. For a small brand with school-term seasonality, paying fixed rent on a store that isn't selling is the worst kind of cost.",
    approach: [
      "Rebuilt the storefront from scratch in Next.js, so the design is the brand's own instead of a recognisable template.",
      "Moved payments to Stripe, which charges per sale rather than a fixed monthly fee, so the store costs almost nothing to keep online when things are quiet.",
      "Set the product catalogue up in a simple editor (Sanity), so the owner can add products, change prices, and update copy without touching code.",
      "Wired up automatic order emails to both the buyer and the owner (Resend), so every sale is confirmed without any manual work.",
      "Designed it mobile-first, so it works well on the phones most buyers use.",
    ],
    outcome: [
      "A custom store that looks like the brand, not a template.",
      "No fixed monthly platform fee: Stripe charges per sale, so a quiet month costs almost nothing.",
      "The owner manages products, prices, and copy themselves, and every order confirms itself by email.",
    ],
    highlights: [
      "No monthly platform fee, pay per sale instead (Stripe)",
      "Custom design that looks like the brand, not a Shopify theme",
      "Owner edits products, prices, and copy themselves (Sanity)",
      "Order confirmation emails send automatically (Resend)",
      "Designed mobile-first for the phones most buyers use",
    ],
    compare: {
      before: {
        src: "/projects/stampede-before.webp",
        width: 1440,
        height: 900,
        caption: "The original Shopify store, on a stock theme.",
      },
      after: {
        src: "/projects/stampede-after.webp",
        width: 1440,
        height: 900,
        caption: "The custom rebuild, with the brand's own voice and art direction.",
      },
      note:
        "The old store paid a monthly Shopify fee regardless of sales and used a stock theme, right down to the hero overlapping the logo. The rebuild is a custom design on Stripe: it looks like the brand, and the running cost drops to per-sale fees instead of fixed monthly rent.",
    },
  },
  {
    title: "Trainer Tracking App",
    description:
      "A coaching app where trainees follow their program, log workouts, and snap a meal to get an AI calorie estimate, while the coach keeps track and gives feedback.",
    image: "/projects/trainer-screens/01-today.webp",
    stack: ["React", "TypeScript", "Tailwind", "Supabase", "Gemini", "Resend", "Lucide"],
    category: "apps",
    status: "in-progress",
    liveUrl: "",
    slug: "trainer-tracker",
    featured: true,
    client: "Built for personal trainers",
    year: "2026",
    role: "Design & full-stack development",
    tagline:
      "A two-sided coaching app: trainees follow their plan and log workouts and meals with AI calorie estimates, while the coach tracks progress and gives feedback.",
    problem:
      "Coaching a client between sessions gets messy. Progress lives in scattered notes, food tracking is a chore that gets dropped, and clients rarely get steady feedback. The app needed to make daily logging effortless for the trainee and give the coach a clear, current picture without extra admin.",
    approach: [
      "Built the trainee side around the day: today's session from their program, set-by-set workout logging, and a one-tap meal log.",
      "Added AI calorie estimates, so the trainee snaps a meal, the app reads the photo and suggests the calories with a confidence level, and they accept or edit before saving.",
      "Gave the coach a program to assign and a view of what each client actually did, with feedback on their meals and workouts.",
      "Set up automatic email updates so a finished session reaches the client without the coach lifting a finger.",
      "Kept everything fast and mobile-first, since trainees log on their phones through the day.",
    ],
    outcome: [
      "Trainees log workouts and meals in seconds, with AI taking the friction out of calorie tracking.",
      "Coaches see current progress and give feedback in context, without chasing updates.",
      "Automatic emails keep clients in the loop and make the coaching feel consistent.",
    ],
    highlights: [
      "Snap a meal and AI estimates the calories",
      "Follow your program and log every set",
      "Coach feedback on your meals and workouts",
      "An automatic email update after each session",
    ],
    screens: [
      {
        src: "/projects/trainer-screens/01-today.webp",
        width: 540,
        height: 1169,
        caption: "The trainee's home: today's session, meals, and journal in one place.",
      },
      {
        src: "/projects/trainer-screens/02-log-meal.webp",
        width: 540,
        height: 1169,
        caption: "Snap a meal and let AI estimate the calories.",
      },
      {
        src: "/projects/trainer-screens/03-journal.webp",
        width: 540,
        height: 1169,
        caption: "Every meal logged, with the coach's feedback.",
      },
      {
        src: "/projects/trainer-screens/04-workout.webp",
        width: 540,
        height: 1169,
        caption: "Log each set as you train.",
      },
      {
        src: "/projects/trainer-screens/05-program.webp",
        width: 540,
        height: 1169,
        caption: "The full multi-week plan, laid out.",
      },
    ],
  },
  {
    title: "Math Arcade",
    description:
      "An app that replaces a teacher's paper stamp chart, so they can find any student's reward stamps in seconds, across every class and year level, instead of flipping through pages.",
    image: "/projects/math-arcade.png",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Firebase"],
    category: "others",
    liveUrl: "",
    slug: "math-arcade",
    featured: true,
    client: "Built for classroom teachers",
    year: "2026",
    role: "Design & full-stack development",
    tagline:
      "Built for real teachers, turning the paper chore of tracking reward stamps into something you can search in seconds.",
    problem:
      "Teachers give students reward stamps but track them on paper, so it's slow and frustrating to check who's earned what across different classes and year levels. They needed a simple, fast tool that makes finding and updating that information effortless.",
    approach: [
      "Designed the whole app around the one thing teachers do most: quickly finding and updating a student's stamps.",
      "Made it searchable and filterable by class and year level, so the right student comes up in seconds instead of a page-flip.",
      "Built it to update instantly and stay fast to load, with secure sign-in for teachers (Firebase).",
    ],
    outcome: [
      "A working app teachers can use every day in place of paper.",
      "Finding a student now takes seconds, not minutes of searching.",
    ],
    highlights: [
      "Find any student in seconds (search & filter by class and level)",
      "Updates instantly, with secure teacher sign-in (Firebase)",
      "Simple enough for any teacher, no tech skills needed",
    ],
    gallery: [
      {
        src: "/projects/math-arcade.png",
        width: 875,
        height: 742,
        caption: "The teacher's dashboard: find and update any student's stamps in seconds.",
      },
    ],
  },
  {
    title: "Tenzies",
    description:
      "A fast-paced dice game where you lock in matching numbers to win, built as a React state-management exercise.",
    image: "/projects/tenzies.png",
    stack: ["HTML", "CSS", "React"],
    category: "others",
    liveUrl: "https://tenzies-afif.netlify.app/",
    repoUrl: "https://github.com/Afifrifaie/tenzies",
  },
  {
    title: "Hangman",
    description:
      "A word-guessing game with a programming-language twist: guess letters before the language goes extinct.",
    image: "/projects/hangman.png",
    stack: ["HTML", "CSS", "React"],
    category: "others",
    liveUrl: "https://hangman-afif.netlify.app/",
    repoUrl: "https://github.com/Afifrifaie/hangman",
  },
  {
    title: "Asset Health Monitor",
    description:
      "A real-time dashboard for tracking the health and status of physical assets, with AWS-powered telemetry.",
    image: "/projects/asset-health.png",
    stack: ["React", "TypeScript", "Tailwind", "AWS"],
    category: "others",
    liveUrl: "https://assethealth.netlify.app/",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCaseStudies(): Project[] {
  return projects.filter((p) => p.slug);
}

export function getByCategory(category: Category): Project[] {
  return projects.filter((p) => p.category === category);
}
