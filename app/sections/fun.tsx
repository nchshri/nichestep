// Dance videos from the hip-hop team. Paste a YouTube link into `href` and the
// card picks up the video's thumbnail; other links get a plain wave card.
// Videos whose href is still empty are hidden.
const TEAM = "2XS Purdue";

const VIDEOS: { title: string; when: string; href: string }[] = [
  {
    title: "2Xplore",
    when: "fall 2025 · urbanite urbana-champaign",
    href: "https://www.youtube.com/watch?v=Ta1pYnR8Zrc",
  },
  {
    title: "2XSHotMess",
    when: "fall 2025 · advnt jxn",
    href: "https://www.youtube.com/watch?v=3SL9cw2aksQ",
  },
  {
    title: "2X16",
    when: "fall 2026 · advnt showcase",
    href: "https://www.youtube.com/watch?v=gAeCSjP-Ulc",
  },
  {
    title: "2XSimulation",
    when: "spring 2026 · urbanite chicago",
    href: "https://www.youtube.com/watch?v=N1WaATsBwNI",
  },
  {
    title: "2XrockStar",
    when: "spring 2026 · barnite",
    href: "https://www.youtube.com/watch?v=On-JCRvZeNQ",
  },
  {
    title: "they don't care about us",
    when: "spring 2026 · concept video",
    href: "https://www.youtube.com/watch?v=Pg82fTZQ8FE",
  },
];

const ACCENTS = [
  "border-[#E5D072]",
  "border-[#98B5E8]",
  "border-[#0F2FD0]",
];

function youtubeId(href: string) {
  const m = href.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/,
  );
  return m?.[1];
}

export default function Fun() {
  const videos = VIDEOS.filter((v) => v.href);

  return (
    <section
      id="fun"
      aria-labelledby="fun-heading"
      className="w-full bg-[#EAF0FB] px-6 py-16 font-mono text-[#0F2FD0] md:px-[5.1vw] md:py-[6vw]"
    >
      <h2
        id="fun-heading"
        className="text-4xl font-bold md:text-[clamp(36px,4vw,72px)]"
      >
        for fun
      </h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed md:text-[clamp(15px,1.25vw,22px)]">
        when i&apos;m not coding, i&apos;m dancing! i&apos;m the{" "}
        <span className="font-semibold text-[#B8962A]">artistic director</span>{" "}
        of <span className="font-semibold">{TEAM}</span>, a hip-hop dance
        team. here are a few of our sets:
      </p>

      {videos.length > 0 && (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-[3vw] md:gap-[2vw] lg:grid-cols-3">
          {videos.map((v, i) => {
            const id = youtubeId(v.href);
            return (
              <li key={v.href}>
                <a
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group block overflow-hidden rounded-3xl border-[3px] bg-white transition-transform duration-200 hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2FD0] ${ACCENTS[i % ACCENTS.length]}`}
                >
                  <div className="relative aspect-video bg-[linear-gradient(160deg,#98B5E8_0%,#98B5E8_45%,#0F2FD0_45%)]">
                    {id && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E5D072] pl-1 text-2xl text-[#0F2FD0] shadow-lg transition-transform duration-200 group-hover:scale-110"
                    >
                      ▶
                    </span>
                  </div>
                  <div className="p-5 md:p-[1.4vw]">
                    <p className="text-lg font-semibold md:text-[clamp(15px,1.2vw,22px)]">
                      {v.title}
                    </p>
                    {v.when && (
                      <p className="text-sm text-[#5F80C8] md:text-[clamp(11px,0.85vw,15px)]">
                        {v.when}
                      </p>
                    )}
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
