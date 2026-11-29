import Image from "next/image";

const LINKS = [
  {
    label: "email",
    value: "snichena@purdue.edu",
    href: "mailto:snichena@purdue.edu",
  },
  {
    label: "linkedin",
    value: "linkedin.com/in/nshriya",
    href: "https://www.linkedin.com/in/nshriya",
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#0F2FD0] px-6 py-16 md:px-[5.1vw] md:py-[6vw]"
    >
      <h2 id="contact-heading" className="w-fit">
        <Image
          src="/home/nav-contact.svg"
          alt="contact"
          width={238}
          height={58}
          className="h-14 w-auto md:h-[5.5vw]"
        />
      </h2>

      <p className="mt-6 max-w-2xl font-mono text-lg text-white md:text-[clamp(16px,1.4vw,26px)]">
        reach out to me about any opportunities or to just chat! :3
      </p>

      <ul className="mt-10 flex flex-col gap-4 font-mono md:mt-[3vw] md:flex-row md:gap-[2vw]">
        {LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex flex-col rounded-3xl border-[3px] border-[#98B5E8] px-6 py-4 transition-colors hover:bg-[#98B5E8] focus-visible:bg-[#98B5E8] focus-visible:outline-none"
            >
              <span className="text-sm text-[#E5D072] group-hover:text-[#0F2FD0] group-focus-visible:text-[#0F2FD0]">
                {link.label}
              </span>
              <span className="text-white group-hover:text-[#0F2FD0] group-focus-visible:text-[#0F2FD0]">
                {link.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
