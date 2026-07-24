import { useRef, useState } from 'react';
import { projects } from '../data/content';
import { useReveal } from '../hooks/useReveal';

function ProjectPreview({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = project.image && !imageFailed;
  const preview = (
    <div className="group relative aspect-[1.78/1] bg-[#f4efe5]">
      {hasImage ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-[#111114] text-white">
          <div className="font-mono text-sm text-white/50">{project.title}</div>
        </div>
      )}
      <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/62 group-hover:opacity-100">
        <div className="flex h-16 w-16 scale-90 items-center justify-center rounded-full bg-white shadow-[0_22px_55px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-100 md:h-20 md:w-20">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
            alt="GitHub"
            className="h-8 w-8 object-contain md:h-10 md:w-10"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-[845px] overflow-hidden rounded-[24px] border border-invert-text/10 bg-white shadow-[0_24px_70px_rgba(11,11,12,0.12)] md:rounded-[28px] md:shadow-[0_34px_85px_rgba(11,11,12,0.14)]">
      <div className="flex h-12 items-center justify-between gap-3 border-b border-invert-text/10 px-4 md:h-[54px] md:px-6">
        <div className="flex shrink-0 gap-2 md:gap-2.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57] md:h-3.5 md:w-3.5" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e] md:h-3.5 md:w-3.5" />
          <span className="h-3 w-3 rounded-full bg-[#28c840] md:h-3.5 md:w-3.5" />
        </div>
        <div className="min-w-0 truncate rounded-full bg-invert-text/[0.04] px-4 py-1.5 font-mono text-[0.72rem] text-invert-text/52 md:px-7 md:text-[0.9rem]">
          {project.url}
        </div>
      </div>

      {project.repoUrl ? (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}>
          {preview}
        </a>
      ) : (
        preview
      )}
    </div>
  );
}

function BuiltWith({ tools }) {
  return (
    <div className="flex flex-wrap gap-3">
      {tools.map((tool) => (
        <div
          key={tool.name}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-invert-text/10 bg-white shadow-[0_10px_24px_rgba(11,11,12,0.08)] md:h-14 md:w-14"
          title={tool.name}
        >
          <img src={tool.icon} alt={tool.name} className="h-6 w-6 object-contain md:h-7 md:w-7" loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const touchStartX = useRef(null);
  const introRef = useReveal();
  const cardRef = useReveal();
  const project = projects[activeIndex];
  const projectNumber = String(activeIndex + 1).padStart(2, '0');
  const projectTotal = String(projects.length).padStart(2, '0');

  const goToPrevious = () => {
    setDirection('prev');
    setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
  };

  const goToNext = () => {
    setDirection('next');
    setActiveIndex((index) => (index + 1) % projects.length);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const distance = touchStartX.current - event.changedTouches[0].clientX;
    touchStartX.current = null;

    if (Math.abs(distance) < 48) return;
    if (distance > 0) {
      goToNext();
    } else {
      goToPrevious();
    }
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden rounded-t-[48px] bg-invert-bg px-4 pt-6 pb-10 text-invert-text sm:px-6 md:px-12 md:py-6"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(#0b0b0c 1px, transparent 1px), linear-gradient(90deg, #0b0b0c 1px, transparent 1px)',
          backgroundSize: '58px 58px',
        }}
      />

      <div
        ref={introRef}
        className="reveal relative z-10 mx-auto flex min-h-[220px] max-w-[1656px] flex-col justify-center pb-7 pt-16 md:min-h-[250px] md:pb-8 md:pt-20"
      >
        <div className="text-center">
          <h2 className="font-body text-[clamp(2rem,9vw,3.8rem)] font-semibold leading-none tracking-normal">
            Things I've worked on
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-[clamp(0.86rem,3.4vw,1.35rem)] leading-relaxed text-invert-text/56 md:mt-6">
            A mix of ideas I started, projects I shaped, and products I helped build.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 md:mt-14 md:justify-start">
          <div className="font-mono text-[1rem] font-semibold text-invert-text/56 md:text-[1.2rem]">
            {projectNumber} / {projectTotal}
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous project"
              className="h-10 w-10 rounded-full border border-invert-text/12 bg-white font-mono text-lg shadow-[0_10px_24px_rgba(11,11,12,0.08)]"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next project"
              className="h-10 w-10 rounded-full border border-invert-text/12 bg-white font-mono text-lg shadow-[0_10px_24px_rgba(11,11,12,0.08)]"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <div
        ref={cardRef}
        key={project.title}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`reveal in relative z-10 mx-auto grid max-w-[560px] touch-pan-y overflow-hidden rounded-[32px] border border-invert-text/12 bg-[#f7f5ef] md:max-w-[760px] lg:h-[calc(100vh-48px)] lg:max-h-[760px] lg:min-h-[650px] lg:max-w-[1656px] lg:grid-cols-[43%_57%] lg:rounded-[38px] ${
          direction === 'next' ? 'animate-project-next' : 'animate-project-prev'
        }`}
      >
        <div className="order-2 flex min-h-0 flex-col justify-between border-t border-invert-text/10 px-6 py-8 md:px-10 md:py-12 lg:order-1 lg:min-h-0 lg:border-t-0 lg:border-r lg:px-[60px] lg:py-[74px]">
          <div>
            <div className="font-body text-[0.95rem] font-semibold text-invert-text md:text-[1.18rem]">
              {project.category} <span className="px-1.5 text-invert-text/18 md:px-2">•</span>
              <span className="font-normal text-invert-text/50">{project.year}</span>
            </div>

            <h2 className="mt-5 max-w-[520px] break-words font-body text-[clamp(2.25rem,12vw,3.25rem)] font-semibold leading-[0.95] tracking-normal md:mt-6 lg:text-[clamp(3.2rem,4.3vw,4.1rem)]">
              {project.title}
            </h2>

            <p className="mt-5 max-w-[570px] text-[0.98rem] leading-[1.55] text-invert-text/56 md:mt-7 md:text-[clamp(1.02rem,1.2vw,1.24rem)] md:leading-[1.48]">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 md:mt-6 md:gap-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-invert-text/12 bg-white px-4 py-2 font-body text-[0.82rem] font-semibold md:px-5 md:text-[0.92rem]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-9 md:mt-10">
            <div className="mb-4 font-mono text-[0.82rem] font-semibold uppercase tracking-[0.28em] text-invert-text/52 md:text-[0.92rem] md:tracking-[0.32em]">
              Built With
            </div>
            <BuiltWith tools={project.builtWith} />
          </div>
        </div>

        <div className="order-1 flex min-h-0 items-center justify-center bg-[#f1f0ea] px-5 py-6 md:px-8 md:py-10 lg:order-2 lg:min-h-0 lg:px-12">
          <ProjectPreview project={project} />
        </div>

        <button
          type="button"
          onClick={goToPrevious}
          aria-label="Previous project"
          className="absolute left-5 top-1/2 hidden h-14 w-14 -translate-y-1/2 rounded-full border border-invert-text/12 bg-white font-mono text-2xl shadow-[0_10px_24px_rgba(11,11,12,0.08)] transition-transform hover:-translate-x-1 md:block"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next project"
          className="absolute right-5 top-1/2 hidden h-14 w-14 -translate-y-1/2 rounded-full border border-invert-text/12 bg-white font-mono text-2xl shadow-[0_10px_24px_rgba(11,11,12,0.08)] transition-transform hover:translate-x-1 md:block"
        >
          ›
        </button>
      </div>
    </section>
  );
}
