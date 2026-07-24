import { useState } from "react";
import { techStacks } from "../data/content";
import { useReveal } from "../hooks/useReveal";

function TechCard({ tech }) {
  return (
    <div className="group flex h-[116px] w-[128px] shrink-0 flex-col items-center justify-center gap-3 rounded-lg border border-line bg-surface p-3 text-center transition-all duration-200 hover:-translate-y-1 hover:border-text-faint hover:bg-surface-2 sm:h-[124px] sm:w-[144px] md:w-[152px] lg:h-[132px] lg:w-[140px] lg:p-4 xl:w-[148px]">
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-invert-bg p-2 shadow-[0_10px_30px_rgba(242,241,237,0.08)] sm:h-13 sm:w-13">
        <img
          src={tech.icon}
          alt=""
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="max-w-full break-words font-mono text-[0.68rem] leading-tight text-text-dim group-hover:text-text sm:text-[0.76rem] lg:text-[0.8rem]">
        {tech.name}
      </div>
    </div>
  );
}

function makeRows(items, pattern) {
  let cursor = 0;
  return pattern.map((size) => {
    const row = items.slice(cursor, cursor + size);
    cursor += size;
    return row;
  });
}

export default function Skills() {
  const [activeTrack, setActiveTrack] = useState("web");
  const headerRef = useReveal();
  const tabsRef = useReveal();
  const gridRef = useReveal();
  const activeStack = techStacks[activeTrack];
  const rows = makeRows(
    activeStack.items,
    activeTrack === "web" ? [6, 5, 4, 2] : [4, 4],
  );

  return (
    <section
      id="skills"
      className="relative overflow-hidden rounded-t-[64px] border-b border-line bg-bg px-5 py-20 shadow-[0_-56px_0_0_var(--color-invert-bg)] sm:px-6 sm:py-24 md:px-12 lg:px-16 lg:py-[132px]"
    >
      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#26262a 1px, transparent 1px), linear-gradient(90deg, #26262a 1px, transparent 1px)",
          backgroundSize: "58px 58px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1120px]">
        <div
          ref={headerRef}
          className="reveal mb-8 text-center font-mono text-[clamp(1rem,1.5vw,1.25rem)] tracking-[0.12em] text-text-dim"
        >
          // what's running under the hood
        </div>

        <div
          ref={tabsRef}
          className="reveal mx-auto mb-8 flex w-full max-w-[520px] flex-wrap justify-center gap-2 rounded-lg border border-line bg-surface p-1 sm:w-fit"
        >
          {Object.entries(techStacks).map(([key, stack]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTrack(key)}
              className={`flex-1 rounded-md px-3 py-2.5 font-mono text-[0.68rem] transition-colors sm:flex-none sm:px-4 sm:text-[0.82rem] ${
                activeTrack === key
                  ? "bg-invert-bg text-invert-text"
                  : "text-text-dim hover:bg-surface-2 hover:text-text"
              }`}
            >
              {stack.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} key={activeTrack} className="reveal in text-center">
          <div className="mb-6 font-display text-[clamp(1.7rem,3vw,2.35rem)]">
            {activeStack.label}
          </div>
          <div className="mx-auto flex max-w-[680px] flex-wrap justify-center gap-3 lg:hidden">
            {activeStack.items.map((tech) => (
              <TechCard key={tech.name} tech={tech} />
            ))}
          </div>
          <div className="mx-auto hidden max-w-[1040px] flex-col items-center gap-3 lg:flex">
            {rows.map((row, index) => (
              <div
                key={`${activeTrack}-${index}`}
                className="flex w-full flex-nowrap justify-center gap-3"
              >
                {row.map((tech) => (
                  <TechCard key={tech.name} tech={tech} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
