import { experience } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function ExpItem({ item, isLast }) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className="reveal grid grid-cols-1 gap-5 py-12 md:grid-cols-[220px_70px_1fr] md:gap-0"
    >
      <div className="font-body text-[1.35rem] leading-none text-text-dim md:pt-1">
        {item.date}
      </div>

      <div className="relative hidden md:flex md:justify-center">
        <span className="mt-1.5 h-3 w-3 rounded-full bg-[#f2b400]" />
        {!isLast && (
          <span className="absolute left-1/2 top-6 h-[calc(100%+72px)] w-px -translate-x-1/2 bg-line" />
        )}
      </div>

      <div className="min-w-0 md:pb-12">
        <h3 className="font-body text-[clamp(2rem,2.6vw,2.5rem)] font-semibold leading-none text-text">
          {item.org}
        </h3>
        <div className="mt-4 font-body text-[clamp(1.25rem,1.65vw,1.55rem)] font-semibold leading-tight text-text">
          {item.role}
        </div>
        <p className="mt-7 max-w-[980px] text-[clamp(1.15rem,1.55vw,1.45rem)] leading-[1.55] text-text-dim">
          {item.desc}
        </p>
      </div>
    </div>
  );
}

export default function Experience() {
  const headerRef = useReveal();
  const titleRef = useReveal();

  return (
    <section
      id="experience"
      className="relative overflow-hidden rounded-t-[72px] border-b border-line bg-bg px-6 py-[120px] text-text shadow-[0_-56px_0_0_var(--color-invert-bg)] md:px-16"
    >
      <div
        className="absolute inset-0 opacity-[0.16] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#26262a 1px, transparent 1px), linear-gradient(90deg, #26262a 1px, transparent 1px)",
          backgroundSize: "58px 58px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1480px]">
        <div
          ref={headerRef}
          className="reveal mb-7 flex items-center gap-[10px] font-mono text-[0.85rem] uppercase tracking-[0.12em] text-text-faint"
        >
          <span className="h-px flex-1 bg-line" />
        </div>

        <div ref={titleRef} className="reveal mb-16">
          <h2 className="max-w-[920px] font-body text-[clamp(3.4rem,6.4vw,6.2rem)] font-semibold leading-[0.92] tracking-normal text-text">
            Experience so far.
          </h2>
          <p className="mt-7 max-w-[760px] text-[clamp(1.25rem,2vw,1.65rem)] leading-relaxed text-text-dim">
            Where I've applied what I've learned, outside the classroom.
          </p>
        </div>

        <div>
          {experience.map((item, i) => (
            <ExpItem
              key={item.role}
              item={item}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
