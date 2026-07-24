import { useReveal } from '../hooks/useReveal';

export default function About() {
  const titleRef = useReveal();
  const calloutRef = useReveal();
  const leftRef = useReveal();
  const rightRef = useReveal();

  return (
    <section
      id="about"
      className="relative rounded-t-[48px] py-[132px] px-6 md:px-16 border-b border-line bg-invert-bg text-invert-text overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#0b0b0c 1px, transparent 1px), linear-gradient(90deg, #0b0b0c 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto">
        <div className="font-mono text-[clamp(1.2rem,2vw,1.65rem)] text-invert-text/62 tracking-[0.18em] mb-6">
          // about_me
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-14 items-end">
          <h2
            ref={titleRef}
            className="reveal font-body font-semibold text-[clamp(2.45rem,6.5vw,5rem)] leading-[0.98] max-w-[820px] tracking-normal"
          >
            I turn "how does this work" into something I can actually build.
          </h2>

          <div
            ref={calloutRef}
            className="reveal justify-self-start lg:justify-self-end rotate-[-3deg] border border-invert-text/15 bg-[#d8d8d2] px-5 py-4 shadow-[8px_8px_0_rgba(11,11,12,0.14)]"
          >
            <div className="font-mono text-[0.78rem] leading-relaxed text-invert-text">
              git commit -m "fixed the part I didn't understand yet"
            </div>
          </div>
        </div>

        <div className="mt-12 h-px bg-invert-text/12" />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          <p ref={leftRef} className="reveal text-[clamp(1.15rem,2vw,1.55rem)] leading-[1.55] font-medium">
            I like picking things apart until they make sense, whether it's a concept from class, a feature I don't
            understand yet, or a bug that shouldn't exist. Building web and mobile apps is how I test whether I actually
            understood it.
          </p>

          <div ref={rightRef} className="reveal md:border-l md:border-invert-text/12 md:pl-12">
            <p className="text-[clamp(1.05rem,1.6vw,1.28rem)] leading-[1.65] text-invert-text/58">
              Through coursework, a student study group, and projects I build on my own time, I've learned that the
              interesting part isn't just getting something to run. It's figuring out why it broke, then making it better
              the second time.
            </p>

            <div className="mt-10 flex items-center gap-4 font-mono text-[0.95rem] font-semibold text-invert-text">
              <span className="h-px w-12 bg-invert-text/55" />
              $ still learning · still shipping
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
