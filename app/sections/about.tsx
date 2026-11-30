import Image from "next/image";

// The wave continues from the bottom of the hero and tapers off to the right
// around the middle of this section. Its top edge meets the hero's bottom edge
// at the same x positions (395 / 633 of 1639), with matching tangents.
function WaveTail({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1639 1000"
      preserveAspectRatio="none"
    >
      {/* Shifted toward the right edge (x' = 245.85 + 0.85x) */}
      <g transform="translate(245.85 0) scale(0.85 1)">
        <path
          d="M395.018 0C396.6 130 430 290 640 380C880 480 1250 470 1639 610V0H395.018Z"
          fill="#98B5E8"
        />
        <g
          fill="none"
          stroke="white"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        >
          <path
            className="wave-current"
            d="M466.4 0C457.9 154 517 293 736 365C976 444 1304 431 1639 556"
            pathLength={1000}
            strokeWidth={2.5}
            strokeDasharray="70 45 12 45"
            strokeOpacity={0.7}
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="wave-current"
            d="M542.6 0C523.3 179.6 609.8 296.2 838.4 349C1078.4 405.6 1361.6 389.4 1639 498.4"
            pathLength={1000}
            strokeWidth={2}
            strokeDasharray="40 60 90 50"
            strokeOpacity={0.5}
            vectorEffect="non-scaling-stroke"
            style={{ animationDuration: "26s" }}
          />
        </g>
        <path
          d="M633 0C601 210 720 300 960 330C1200 360 1430 340 1639 430V0H633Z"
          fill="#0F2FD0"
        />
      </g>
    </svg>
  );
}

const SKILLS = [
  {
    icon: "/home/icon-star.svg",
    title: "languages",
    color: "text-[#B8962A]",
    border: "border-[#E5D072]",
    chip: "bg-[#FBF4D2]",
    items: [
      "python",
      "java",
      "javascript",
      "typescript",
      "c++",
      "c",
      "c#",
      "sql",
      "r",
    ],
  },
  {
    icon: "/home/icon-circle.svg",
    title: "frameworks",
    color: "text-[#0F2FD0]",
    border: "border-[#0F2FD0]",
    chip: "bg-[#E3E9FB]",
    items: [
      "react",
      "react native",
      "next.js",
      "node.js",
      "fastapi",
      "flask",
      "asp.net",
      "flutter",
      "vite",
      "junit",
    ],
  },
  {
    icon: "/home/icon-triangle.svg",
    title: "ai/ml & cloud",
    color: "text-[#5F80C8]",
    border: "border-[#98B5E8]",
    chip: "bg-[#EAF0FB]",
    items: [
      "rag",
      "mcp",
      "mediapipe",
      "scikit-learn",
      "pytorch",
      "tensorflow",
      "numpy",
      "pandas",
      "azure",
      "aks",
      "docker",
      "redis",
      "firebase",
      "aws",
    ],
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full bg-white md:flex md:min-h-[125vh] md:flex-col"
    >
      <WaveTail className="absolute inset-x-0 top-0 h-[45vh] w-full md:h-full" />

      <div className="relative z-10 flex flex-col px-6 pb-16 pt-[48vh] md:flex-1 md:px-[5.1vw] md:pb-[5vw] md:pt-[5vw]">
        <h2 id="about-heading" className="w-fit">
          <Image
            src="/home/nav-about.svg"
            alt="about"
            width={190}
            height={58}
            className="h-14 w-auto md:h-[5.5vw]"
          />
        </h2>

        {/* Intro: in normal flow on mobile, inside the dark-blue wave on desktop */}
        <div className="mt-8 max-w-xl font-mono text-[#0F2FD0] md:absolute md:right-[3%] md:top-[12%] md:mt-0 md:w-[45%] md:text-right md:max-w-none md:text-white">
          <p className="text-2xl leading-snug text-pretty md:text-[clamp(19px,1.95vw,36px)] md:leading-[1.5]">
            hi, i&apos;m shriya! a computer science student at purdue who loves
            to learn and build constantly!
          </p>
        </div>

        {/* Education sits in the white space left of the wave on desktop */}
        <div className="mt-10 font-mono text-[#0F2FD0] md:mt-[2.5vw] md:w-[26vw]">
          <p className="flex items-center gap-2 text-base font-semibold text-[#B8962A] md:text-[clamp(14px,1.1vw,20px)]">
            <Image
              src="/home/icon-star.svg"
              alt=""
              width={56}
              height={56}
              className="h-5 w-5 md:h-[1.4vw] md:w-[1.4vw]"
            />
            education
          </p>
          <p className="mt-3 text-xl font-semibold md:text-[clamp(18px,1.7vw,30px)]">
            purdue university
          </p>
          <p className="mt-1 text-lg leading-relaxed md:text-[clamp(14px,1.2vw,21px)]">
            b.s. computer science
            <br />
            software engineering track
            <br />
            <span className="text-[#5F80C8]">
              may 2028 · west lafayette, in
            </span>
          </p>
          <p className="mt-3 text-lg leading-relaxed md:text-[clamp(14px,1.2vw,21px)]">
            certificate in applications of data science
          </p>
          <p className="mt-3 text-base leading-relaxed text-[#5F80C8] md:text-[clamp(13px,1.05vw,19px)]">
            coursework: data structures &amp; algorithms, object-oriented
            programming, systems programming, computer architecture,
            database-driven web development, software engineering
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:mt-auto md:grid-cols-3 md:gap-[2vw] md:pt-[4vw]">
          {SKILLS.map((card) => (
            <li
              key={card.title}
              className={`rounded-3xl border-[3px] bg-white p-6 md:p-[1.8vw] ${card.border}`}
            >
              <div className="flex items-center gap-3">
                <Image
                  src={card.icon}
                  alt=""
                  width={56}
                  height={56}
                  className="h-10 w-10 md:h-[2.8vw] md:w-[2.8vw]"
                />
                <h3
                  className={`font-mono text-xl font-semibold md:text-[clamp(16px,1.4vw,26px)] ${card.color}`}
                >
                  {card.title}
                </h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2 font-mono text-sm text-[#0F2FD0] md:text-[clamp(12px,0.9vw,16px)]">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className={`rounded-full px-3 py-1 ${card.chip}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
