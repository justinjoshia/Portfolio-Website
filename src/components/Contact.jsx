import { profile } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function ContactCard({ item }) {
  const isDisabled = item.disabled;
  const textClassName = item.compact
    ? "whitespace-normal break-all text-[0.82rem] font-semibold leading-snug text-invert-text sm:whitespace-nowrap sm:break-normal xl:text-[0.88rem]"
    : "break-words text-[clamp(0.9rem,1.12vw,1.08rem)] font-semibold leading-snug text-invert-text";

  const content = (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="text-invert-text">{item.icon}</div>
        {!item.noArrow && <ArrowIcon />}
      </div>
      <div>
        <div className="mb-4 text-[0.95rem] font-semibold text-invert-text/58">
          {item.label}
        </div>
        <div className={textClassName}>{item.text}</div>
      </div>
    </>
  );

  const className = `group flex min-h-[230px] flex-col justify-between rounded-lg border border-[#d8d6cf] bg-white px-6 py-8 transition-colors xl:px-8 ${
    isDisabled ? "cursor-not-allowed opacity-55" : "hover:bg-[#eeeeea]"
  }`;

  if (isDisabled) {
    return <div className={className}>{content}</div>;
  }

  return (
    <a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      className={className}
    >
      {content}
    </a>
  );
}

export default function Contact() {
  const headerRef = useReveal();
  const titleRef = useReveal();
  const descRef = useReveal();
  const cardsRef = useReveal();
  const email =
    profile.social.email ||
    profile.social.Email ||
    "banjarnahorjustin@gmail.com";
  const githubUrl = profile.social.github || profile.social.GitHub;
  const linkedinUrl = profile.social.linkedin || profile.social.Linkedin;

  const contacts = [
    {
      label: "Email",
      text: email,
      href: `mailto:${email}`,
      icon: <MailIcon />,
      noArrow: true,
      compact: true,
    },
    {
      label: "LinkedIn",
      text: "Always open to a chat",
      href: linkedinUrl,
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg"
          alt=""
          className="h-7 w-7"
        />
      ),
      external: true,
    },
    {
      label: "GitHub",
      text: "Peek at my code",
      href: githubUrl,
      icon: (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
          alt=""
          className="h-7 w-7"
        />
      ),
      external: true,
    },
    {
      label: "Resume",
      text: "Grab a copy",
      href: "https://drive.google.com/drive/folders/1T50Lnvp3aOWNuKwvAfdomWsbzZ8GyOBH?usp=drive_link",
      icon: <DownloadIcon />,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden rounded-t-[64px] bg-invert-bg px-6 py-[120px] text-invert-text md:px-16"
    >
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0b0b0c 1px, transparent 1px), linear-gradient(90deg, #0b0b0c 1px, transparent 1px)",
          backgroundSize: "58px 58px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1656px]">
        <div className="mx-auto mb-12 max-w-[880px] text-center">
          <div
            ref={headerRef}
            className="reveal mb-[18px] flex items-center justify-center gap-[10px] font-mono text-[0.75rem] uppercase tracking-[0.08em] text-invert-text/45"
          ></div>

          <h2
            ref={titleRef}
            className="reveal mb-5 font-display text-[clamp(2rem,4.5vw,3.2rem)]"
          >
            Let's build
            <br />
            something together.
          </h2>
          <p
            ref={descRef}
            className="reveal mx-auto max-w-[480px] text-invert-text/58"
          >
            Open to internship opportunities in web and mobile development. Feel
            free to reach out.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="reveal grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {contacts.map((item) => (
            <ContactCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
