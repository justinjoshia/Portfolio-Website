import { useEffect, useMemo, useState } from 'react';
import { profile } from '../data/content';

export default function Hero() {
  const roles = useMemo(() => profile.rotatingRoles || [profile.role], []);
  const photos = profile.photos || [profile.photo];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const isComplete = displayedRole === currentRole;
    const isEmpty = displayedRole === '';
    const delay = isComplete && !isDeleting ? 1200 : isDeleting ? 42 : 72;

    const timer = window.setTimeout(() => {
      if (!isDeleting && isComplete) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && isEmpty) {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
        return;
      }

      const nextLength = displayedRole.length + (isDeleting ? -1 : 1);
      setDisplayedRole(currentRole.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex, roles]);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 pb-20 relative overflow-hidden border-b border-line px-6 md:px-16"
    >
      <div
        className="absolute inset-0 opacity-[0.22] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#26262a 1px, transparent 1px), linear-gradient(90deg, #26262a 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at 50% 35%, black 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 35%, black 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1040px] text-center">
        <div className="font-mono text-[0.82rem] text-text-dim mb-6">
          <span className="inline-block w-[7px] h-[7px] rounded-full bg-text mr-[9px] animate-pulse-slow" />
          available for internship opportunities
        </div>

        <h1 className="font-body font-semibold text-[clamp(2.2rem,5.4vw,4.8rem)] leading-[1.05] tracking-normal">
          Hello I'm {profile.name}.
        </h1>

        <div className="mt-3 flex h-[clamp(3rem,7vw,5rem)] items-center justify-center font-display italic text-text-dim text-[clamp(2rem,5vw,4.2rem)] leading-none">
          <span>{displayedRole}</span>
          <span className="ml-2 inline-block h-[0.9em] w-[3px] bg-text animate-blink" />
        </div>

        <div className="relative mx-auto mt-7 w-[min(70vw,310px)] sm:w-[340px] md:w-[390px]">
          <div className="absolute -inset-x-[28%] top-[2%] bottom-[-4%] rounded-full bg-text/18 blur-[72px]" />
          <div className="absolute -inset-x-[18%] top-[24%] bottom-[8%] rounded-full bg-text/12 blur-[54px]" />
          <div className="relative aspect-[3/4]">
            {photos.map((photo, index) => (
              <img
                key={photo}
                src={photo}
                alt={profile.name}
                className={`absolute inset-0 mx-auto h-full w-full object-contain ${
                  index === 0 ? "animate-photo-one" : "animate-photo-two"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="mt-8 mx-auto max-w-[540px] text-text-dim">
          {profile.description}
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-[14px]">
          <a
            href="#projects"
            className="font-mono text-[0.85rem] px-[22px] py-[13px] rounded-md border border-invert-bg bg-invert-bg text-invert-text hover:bg-transparent hover:text-text transition-all duration-200"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="font-mono text-[0.85rem] px-[22px] py-[13px] rounded-md border border-line hover:bg-surface-2 hover:border-text-faint transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
