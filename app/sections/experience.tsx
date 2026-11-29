import Image from "next/image";

const ROLES = [
  {
    when: "jun 2026 – aug 2026",
    title: "software development intern",
    org: "general dynamics mission systems",
    where: "chantilly, va",
    points: [
      "modernized and refactored legacy c#/.net applications backed by sqlite, reducing technical debt with $14k in projected operational cost savings.",
      "built a rag pipeline and integrated mcp servers for phase 1 of an internal ai software recommendation assistant as one of two developers, projected to save $300k+ annually.",
      "evaluated retrieval quality against ~80 test cases, iterating on queries with guidance from project architects.",
      "deployed and maintained containerized enterprise applications on azure kubernetes service (aks).",
      "authored documentation for the rewrite (features, database connection, authentication) so the team can maintain it.",
    ],
    tech: ["c#", ".net", "sqlite", "rag", "mcp", "azure aks", "claude code"],
  },
  {
    when: "jan 2026 – may 2026",
    title: "software engineering intern",
    org: "civic",
    where: "remote",
    points: [
      "resolved production bugs and shipped features for revere, an ai-powered inbox management system serving 13,000+ government organizations and 340m+ residents.",
      "built rich-text editing with plate.js and react, improving ai-assisted messaging workflows.",
      "designed a proposal for a context-aware threat detection pipeline, evaluating ml approaches to classify malicious messages.",
    ],
    tech: ["python", "react", "plate.js", "ml"],
  },
  {
    when: "sep 2025 – may 2026",
    title: "mobile app developer, ux designer",
    org: "hack the future",
    where: "west lafayette, in",
    points: [
      "led end-to-end design and development of a mobile app for a chicago food pantry, giving 4,000+ community members real-time restock updates.",
      "designed user flows and high-fidelity prototypes in figma, iterating with stakeholders on accessibility and usability.",
      "built the frontend in react native with secure firebase authentication, matching community records to verified accounts.",
    ],
    tech: ["react native", "firebase", "figma"],
  },
];

const PROJECTS = [
  {
    name: "dance judge simulator",
    when: "jun 2026 – present",
    icon: "/home/icon-star.svg",
    border: "border-[#E5D072]",
    points: [
      "full-stack app that scores hip-hop dance videos with mediapipe pose estimation and librosa beat detection.",
      "computes joint angles in numpy to grade downbeat bounce, isolations, and freeze/locking accuracy.",
      "weak supervision pipeline with yt-dlp and a regression model scoring quality at ~70% accuracy.",
      "async fastapi, celery, and redis backend with a next.js dashboard for uploads and live scores.",
    ],
    tech: [
      "next.js",
      "python",
      "fastapi",
      "celery",
      "mediapipe",
      "scikit-learn",
    ],
  },
  {
    name: "boilergains",
    when: "aug 2026 – dec 2026",
    icon: "/home/icon-triangle.svg",
    border: "border-[#98B5E8]",
    links: [
      {
        label: "view on github",
        href: "https://github.com/mneruganti/BoilerGains",
      },
    ],
    points: [
      "all-in-one fitness tracker built in a team of 4 with meal plans, workout suggestions, and buddy matching.",
      "set up the supabase postgresql database and auth, connected to a fastapi backend and next.js frontend.",
      "built workout logging, scheduling, preferences, notifications, and progress charts, tested with pytest.",
    ],
    tech: ["python", "typescript", "next.js", "fastapi", "supabase", "pytest"],
  },
  {
    name: "pointpath",
    when: "smart credit card rewards optimization",
    icon: "/home/icon-circle.svg",
    border: "border-[#0F2FD0]",
    links: [
      {
        label: "view on github",
        href: "https://github.com/AndresL230/PointPath",
      },
    ],
    points: [
      "recommends which of your cards earns the most rewards for any purchase, based on amount and spending category.",
      "suggests the top 3 new cards to apply for using an engagement score (0.55 × spend + 0.25 × frequency + 0.20 × consistency), ranked by net value after annual fees.",
      "breaks down spending by category, with an ai chatbot powered by the anthropic claude api for personalized insights.",
      "fastapi backend with recommender services and json storage, plus a next.js + typescript frontend styled with tailwind.",
    ],
    tech: [
      "python",
      "fastapi",
      "next.js",
      "typescript",
      "react",
      "tailwind css",
      "claude api",
    ],
  },
  {
    name: "click&cart",
    when: "spring 2025 · team of 5",
    icon: "/home/icon-star.svg",
    border: "border-[#E5D072]",
    points: [
      "java client–server online marketplace for buying and selling items, with carts, checkout, account balances, and seller ratings.",
      "multithreaded socket server handles each client concurrently, with a swing gui for login, search, listings, and messaging between users.",
      "users stored in a self-balancing avl tree; items, messages, and transactions managed with hashmaps and persisted to text files.",
      "unit tested with junit; presented the project and materials for the team.",
    ],
    tech: ["java", "swing", "sockets", "multithreading", "avl tree", "junit"],
  },
  {
    name: "ipod desktop widget",
    when: "summer 2025",
    icon: "/home/icon-triangle.svg",
    border: "border-[#98B5E8]",
    links: [
      {
        label: "view on github",
        href: "https://github.com/nchshri/ipod-desktop-widget",
      },
    ],
    points: [
      "custom desktop widget that shows what you're currently listening to on spotify, styled to look like a retro ipod.",
      "built with electron and react on vite, pulling the current track from the spotify web api using a refresh-token oauth flow.",
    ],
    tech: ["electron", "react", "javascript", "vite", "css", "spotify api"],
  },
  {
    name: "ml@purdue websites",
    when: "ml@purdue",
    icon: "/home/icon-circle.svg",
    border: "border-[#0F2FD0]",
    links: [
      { label: "mlpurdue.com", href: "https://www.mlpurdue.com" },
      {
        label: "club site github",
        href: "https://github.com/ML-Purdue/ml-purdue.github.io",
      },
      {
        label: "catapult github",
        href: "https://github.com/ML-Purdue/catapult",
      },
    ],
    points: [
      "the official website for ml@purdue, purdue's machine learning club, built with astro and typescript.",
      "the website for catapult, ml@purdue's hackathon (spring 2026), built with next.js and react, with interactive 3d scenes in three.js / react three fiber and lottie animations.",
      "both styled with tailwind css.",
    ],
    tech: [
      "next.js",
      "react",
      "three.js",
      "react three fiber",
      "lottie",
      "astro",
      "typescript",
      "tailwind css",
    ],
  },
];

const LINK_BUTTON =
  "inline-flex items-center gap-2 rounded-full border-[3px] border-[#0F2FD0] px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-[#0F2FD0] hover:text-white focus-visible:bg-[#0F2FD0] focus-visible:text-white focus-visible:outline-none md:text-[clamp(12px,0.9vw,16px)]";

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2 text-sm md:text-[clamp(11px,0.8vw,14px)]">
      {items.map((t) => (
        <li key={t} className="rounded-full bg-[#E3E9FB] px-3 py-1">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full bg-white px-6 py-16 font-mono text-[#0F2FD0] md:px-[5.1vw] md:py-[6vw]"
    >
      <h2 id="experience-heading" className="w-fit">
        <Image
          src="/home/nav-experience.svg"
          alt="experience"
          width={310}
          height={58}
          className="h-14 w-auto md:h-[5.5vw]"
        />
      </h2>

      <ol className="mt-10 border-l-[3px] border-[#98B5E8] pl-8 md:ml-[1.4vw] md:mt-[3vw] md:pl-[2.5vw]">
        {ROLES.map((role) => (
          <li key={role.org} className="relative pb-12 last:pb-0 md:pb-[3.5vw]">
            <span
              aria-hidden="true"
              className="absolute -left-[calc(2rem+9.5px)] top-1 h-4 w-4 rounded-full bg-[#0F2FD0] ring-4 ring-white md:-left-[calc(2.5vw+9.5px)]"
            />
            <p className="text-sm text-[#5F80C8] md:text-[clamp(12px,0.9vw,16px)]">
              {role.when} · {role.where}
            </p>
            <h3 className="mt-1 text-xl font-semibold md:text-[clamp(18px,1.5vw,28px)]">
              {role.title}
            </h3>
            <p className="text-lg text-[#B8962A] md:text-[clamp(15px,1.15vw,21px)]">
              @ {role.org}
            </p>
            <ul className="mt-3 max-w-4xl list-disc space-y-1.5 pl-5 leading-relaxed marker:text-[#98B5E8] md:text-[clamp(13px,0.95vw,17px)]">
              {role.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <Chips items={role.tech} />
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-2xl font-semibold md:mt-[5vw] md:text-[clamp(22px,2vw,36px)]">
        projects
      </h3>
      <ul className="mt-6 grid gap-6 md:mt-[2vw] md:grid-cols-2 md:gap-[2vw] xl:grid-cols-3">
        {PROJECTS.map((p) => (
          <li
            key={p.name}
            className={`rounded-3xl border-[3px] bg-white p-6 md:p-[1.8vw] ${p.border}`}
          >
            <div className="flex items-center gap-3">
              <Image
                src={p.icon}
                alt=""
                width={56}
                height={56}
                className="h-10 w-10 md:h-[2.8vw] md:w-[2.8vw]"
              />
              <div>
                <h4 className="text-xl font-semibold md:text-[clamp(16px,1.4vw,26px)]">
                  {p.name}
                </h4>
                <p className="text-sm text-[#5F80C8] md:text-[clamp(11px,0.85vw,15px)]">
                  {p.when}
                </p>
              </div>
            </div>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-[#98B5E8] md:text-[clamp(13px,0.95vw,17px)]">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <Chips items={p.tech} />
            {p.links && (
              <div className="mt-5 flex flex-wrap gap-3">
                {p.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_BUTTON}
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
