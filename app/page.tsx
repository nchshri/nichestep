import Image from "next/image";
import CodeRain from "./code-rain";
import About from "./sections/about";
import Contact from "./sections/contact";
import Experience from "./sections/experience";
import Fun from "./sections/fun";

// Sizes are taken from the 1639×934 Figma frame and expressed in vw
// (1vw ≈ 16.39 design px) so the page scales like the original design.
const navItems = [
  { href: "#about", label: "about", src: "/home/nav-about.svg", width: 190 },
  {
    href: "#experience",
    label: "experience",
    src: "/home/nav-experience.svg",
    width: 310,
  },
  {
    href: "#contact",
    label: "contact",
    src: "/home/nav-contact.svg",
    width: 238,
  },
];

const NAV_HEIGHT = 58;

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-white">
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden"
      >
        {/* Waves */}
        <svg
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[45%] w-full md:inset-0 md:h-full"
          viewBox="0 0 1639 934"
          preserveAspectRatio="none"
        >
          {/* Shifted toward the right edge (x' = 245.85 + 0.85x); matches the about section */}
          <g transform="translate(245.85 0) scale(0.85 1)">
            <path
              d="M395.018 934C393.485 804.991 491.593 558.03 896.289 507.48C1300.99 456.929 1392.96 173.767 1388.36 0H1639V934H395.018Z"
              fill="#98B5E8"
            />
            {/* Flowing currents through the light-blue band */}
            <g
              fill="none"
              stroke="white"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            >
              <path
                className="wave-current"
                d="M466.4 934C474.9 780.7 610.8 585 973.3 523.2C1336.6 461.2 1416.3 173.8 1412.2 0"
                pathLength={1000}
                strokeWidth={2.5}
                strokeDasharray="70 45 12 45"
                strokeOpacity={0.7}
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="wave-current"
                d="M542.6 934C561.8 754.8 738 613.8 1055.4 540C1374.6 465.7 1441.3 173.8 1437.6 0"
                pathLength={1000}
                strokeWidth={2}
                strokeDasharray="40 60 90 50"
                strokeOpacity={0.5}
                vectorEffect="non-scaling-stroke"
                style={{ animationDuration: "26s" }}
              />
            </g>
            <path
              d="M633 934C665 724 889 648 1153 560C1419.68 471.107 1470.89 173.767 1467.74 0H1639V934H633Z"
              fill="#0F2FD0"
            />
          </g>
        </svg>

        {/* Typing code inside the dark-blue wave */}
        <CodeRain className="absolute inset-x-0 bottom-0 h-[45%] w-full md:inset-0 md:h-full" />

        <div className="relative z-10 px-6 pt-10 md:px-0 md:pt-[3.9vw] md:pl-[3.9vw]">
          <h1>
            <Image
              src="/home/title.svg"
              alt="Shriya Nichenametla"
              width={796}
              height={242}
              priority
              className="h-auto w-full max-w-[796px] md:w-[48.6vw] md:max-w-none"
            />
          </h1>

          <nav
            aria-label="Main"
            className="mt-12 flex flex-col gap-4 md:mt-[3.6vw] md:ml-[1.2vw] md:gap-[1.1vw]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="w-fit transition-transform duration-200 hover:translate-x-1.5 focus-visible:translate-x-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2FD0]"
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  width={item.width}
                  height={NAV_HEIGHT}
                  className="h-11 w-auto md:h-[3.54vw]"
                />
              </a>
            ))}
          </nav>
        </div>
      </section>

      <About />
      <Experience />
      <Fun />
      <Contact />
    </main>
  );
}
