import { profile, navItems } from "../data/content";

export default function Sidebar({ activeSection, mobileOpen, onNavClick }) {
  const githubUrl = profile.social.github || profile.social.GitHub;
  const linkedinUrl = profile.social.linkedin || profile.social.Linkedin;

  return (
    <>
      <div
        className={`fixed inset-0 bg-bg/70 backdrop-blur-sm z-40 transition-opacity duration-200 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onNavClick}
      />
      <nav
        className={`
          fixed left-4 top-[70px] bottom-[50px] w-[260px] flex min-h-0 flex-col overflow-hidden bg-surface border border-line
          rounded-lg pt-7 z-50 shadow-2xl transition-all duration-200
          ${mobileOpen ? "translate-x-0 opacity-100" : "-translate-x-[calc(100%+2rem)] opacity-0 pointer-events-none"}
        `}
      >
        <div className="shrink-0 px-6 pb-[22px] border-b border-line mb-[18px]">
          <div className="font-display text-[1.15rem] font-semibold">
            {profile.name}
          </div>
          <div className="font-mono text-[0.68rem] text-text-faint mt-1 tracking-wide">
            Portfolio
          </div>
        </div>

        <ul className="min-h-0 flex-1 overflow-y-auto px-3 space-y-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={onNavClick}
                className={`
                  relative flex items-center px-3 py-2.5 rounded-md font-mono text-[0.88rem]
                  transition-colors duration-200
                  ${
                    activeSection === item.id
                      ? "text-text bg-surface-2 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-text"
                      : "text-text-dim hover:text-text hover:bg-surface-2"
                  }
                `}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="shrink-0 px-6 py-5 border-t border-line mt-[14px]">
          <div className="flex gap-4 font-mono text-[0.72rem] text-text-dim">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-text"
            >
              GitHub
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-text"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
