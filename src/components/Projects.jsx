import { useState } from 'react';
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
        <div className="flex h-20 w-20 scale-90 items-center justify-center rounded-full bg-white shadow-[0_22px_55px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-100">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
            alt="GitHub"
            className="h-10 w-10 object-contain"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-[845px] overflow-hidden rounded-[28px] border border-invert-text/10 bg-white shadow-[0_34px_85px_rgba(11,11,12,0.14)]">
      <div className="flex h-[54px] items-center justify-between border-b border-invert-text/10 px-6">
        <div className="flex gap-2.5">
          <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="rounded-full bg-invert-text/[0.04] px-7 py-1.5 font-mono text-[0.9rem] text-invert-text/52">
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
          className="flex h-14 w-14 items-center justify-center rounded-full border border-invert-text/10 bg-white shadow-[0_10px_24px_rgba(11,11,12,0.08)]"
          title={tool.name}
        >
          <img src={tool.icon} alt={tool.name} className="h-7 w-7 object-contain" loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('next');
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

  return (
    <section
      id="projects"
      className="relative overflow-hidden rounded-t-[48px] bg-invert-bg px-6 pt-6 pb-10 text-invert-text md:px-12 md:py-6"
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
        className="reveal relative z-10 mx-auto flex min-h-[250px] max-w-[1656px] flex-col justify-center pb-8 pt-20"
      >
        <div className="text-center">
          <h2 className="font-body text-[clamp(2.4rem,4.2vw,3.8rem)] font-semibold leading-none tracking-normal">
            Things I've worked on
          </h2>
          <p className="mt-6 text-[clamp(1rem,1.5vw,1.35rem)] text-invert-text/56">
            A mix of ideas I started, projects I shaped, and products I helped build.
          </p>
        </div>

        <div className="mt-14 flex items-center justify-center gap-3 md:justify-start">
          <div className="font-mono text-[1.2rem] font-semibold text-invert-text/56">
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
        className={`reveal in relative z-10 mx-auto grid overflow-hidden rounded-[38px] border border-invert-text/12 bg-[#f7f5ef] lg:h-[calc(100vh-48px)] lg:max-h-[760px] lg:min-h-[650px] lg:max-w-[1656px] lg:grid-cols-[43%_57%] ${
          direction === 'next' ? 'animate-project-next' : 'animate-project-prev'
        }`}
      >
        <div className="flex min-h-[640px] flex-col justify-between border-b border-invert-text/10 px-10 py-12 md:px-[60px] lg:min-h-0 lg:border-b-0 lg:border-r lg:py-[74px]">
          <div>
            <div className="font-body text-[1.18rem] font-semibold text-invert-text">
              {project.category} <span className="px-2 text-invert-text/18">•</span>
              <span className="font-normal text-invert-text/50">{project.year}</span>
            </div>

            <h2 className="mt-6 max-w-[520px] font-body text-[clamp(3.2rem,4.3vw,4.1rem)] font-semibold leading-[0.95] tracking-normal">
              {project.title}
            </h2>

            <p className="mt-7 max-w-[570px] text-[clamp(1.02rem,1.2vw,1.24rem)] leading-[1.48] text-invert-text/56">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-invert-text/12 bg-white px-5 py-2 font-body text-[0.92rem] font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="mb-4 font-mono text-[0.92rem] font-semibold uppercase tracking-[0.32em] text-invert-text/52">
              Built With
            </div>
            <BuiltWith tools={project.builtWith} />
          </div>
        </div>

        <div className="flex min-h-[640px] items-center justify-center bg-[#f1f0ea] px-8 py-10 md:px-12 lg:min-h-0">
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
