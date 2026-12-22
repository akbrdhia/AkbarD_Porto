import { useEffect, useRef, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { CONFIG_2026 } from '../../constants/config';
import { EASINGS } from '../../constants/motion';
import { ImageShimmer } from '../../components/ImageShimmer';
import { useImageLoading } from '../../components/useImageLoading';

const normalizeTech = (tech) =>
  Array.isArray(tech) ? tech : tech ? tech.split(', ') : [];

const normalizeHref = (link) => {
  if (!link) return null;
  return link.startsWith('http') ? link : `https://${link}`;
};

const toRgb = (hex) => {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((channel) => channel + channel)
          .join('')
      : clean;
  const value = Number.parseInt(full, 16);
  return `${(value >> 16) & 255} ${(value >> 8) & 255} ${value & 255}`;
};

const resolveTints = (tint) =>
  (Array.isArray(tint) && tint.length ? tint : ['#ffffff']).map(toRgb);

const previewBackdrop = (tint) => {
  const [first, second = first, third = second] = resolveTints(tint);
  return [
    `radial-gradient(120% 120% at 0% 0%, rgb(${first} / 0.36) 0%, rgb(${first} / 0) 58%)`,
    `radial-gradient(115% 115% at 100% 100%, rgb(${second} / 0.32) 0%, rgb(${second} / 0) 60%)`,
    `radial-gradient(85% 85% at 100% 0%, rgb(${third} / 0.18) 0%, rgb(${third} / 0) 62%)`,
    '#ffffff',
  ].join(', ');
};

const sectionAura = (tint) => {
  const [first, second = first, third = second] = resolveTints(tint);
  return [
    `radial-gradient(58% 62% at 8% 18%, rgb(${first} / 0.24) 0%, rgb(${first} / 0) 72%)`,
    `radial-gradient(50% 55% at 88% 80%, rgb(${second} / 0.16) 0%, rgb(${second} / 0) 72%)`,
    `radial-gradient(38% 44% at 80% 10%, rgb(${third} / 0.10) 0%, rgb(${third} / 0) 72%)`,
  ].join(', ');
};

const PreviewLogo = ({ src, isActive, reduceMotion }) => {
  const { loaded, onLoad, onError } = useImageLoading(src);

  return (
    <>
      <ImageShimmer tone="light" loaded={loaded} />
      <Motion.img
        src={src}
        alt=""
        loading="eager"
        decoding="async"
        onLoad={onLoad}
        onError={onError}
        animate={{ scale: isActive ? 1 : 1.04 }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
          ease: EASINGS.premium,
        }}
        className={`h-full w-full object-contain ${
          loaded ? 'animate-image-in motion-reduce:animate-none' : 'opacity-0'
        }`}
      />
    </>
  );
};

const PreviewCard = ({ experiences, active, reduceMotion }) => {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[3/2] w-full overflow-hidden bg-white select-none"
    >
      {experiences.map((experience, index) => {
        const isActive = index === active;

        return (
          <Motion.div
            key={`${experience.company}-${experience.year}`}
            initial={false}
            animate={{
              clipPath: isActive
                ? 'inset(0% 0% 0% 0%)'
                : 'inset(100% 0% 0% 0%)',
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: EASINGS.premium,
            }}
            style={{ background: previewBackdrop(experience.tint) }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center p-3 md:p-6"
          >
            <PreviewLogo
              src={experience.logo}
              isActive={isActive}
              reduceMotion={reduceMotion}
            />
          </Motion.div>
        );
      })}
    </div>
  );
};

const CompanyThumb = ({ logo, tint }) => {
  const { loaded, onLoad, onError } = useImageLoading(logo);

  return (
    <span
      aria-hidden="true"
      style={{ background: previewBackdrop(tint) }}
      className="relative flex aspect-[3/2] w-full items-center justify-center p-1.5 select-none lg:hidden"
    >
      <ImageShimmer tone="light" loaded={loaded} />
      <img
        src={logo}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={onLoad}
        onError={onError}
        className={`h-full w-full object-contain ${
          loaded ? 'animate-image-in motion-reduce:animate-none' : 'opacity-0'
        }`}
      />
    </span>
  );
};

const ExperienceMeta = ({ experience, reduceMotion }) => {
  const href = normalizeHref(experience.link);

  return (
    <Motion.div
      key={`${experience.company}-${experience.year}-meta`}
      initial={reduceMotion ? false : { y: 8 }}
      animate={{ y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASINGS.premium }}
    >
      <p className="text-[clamp(1.1rem,1.6vw,1.55rem)] font-black lowercase leading-[0.98] tracking-[-0.03em]">
        {experience.role.toLowerCase()}
      </p>
      <p className="mt-1.5 text-xs font-bold leading-none md:text-sm">
        {experience.year}
      </p>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-baseline gap-1.5 text-xs font-bold underline decoration-2 underline-offset-4 transition-transform duration-300 hover:translate-x-1 motion-reduce:transition-none md:text-sm"
        >
          {experience.link.replace(/^https?:\/\//, '')}
          <span aria-hidden="true">↗</span>
        </a>
      )}
    </Motion.div>
  );
};

const RollText = ({ children }) => (
  <span className="relative block overflow-hidden">
    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full motion-reduce:transition-none">
      <span className="block">{children}</span>
      <span aria-hidden="true" className="absolute left-0 top-full block w-full">
        {children}
      </span>
    </span>
  </span>
);

const AboutExperience = ({ onOpenContact }) => {
  const reduceMotion = useReducedMotion();
  const experiences = CONFIG_2026.experience;
  const count = experiences.length;
  const [active, setActive] = useState(0);
  const rowRefs = useRef([]);

  // Native scroll is never intercepted: rows flow normally and we only read
  // which row sits closest to the viewport reading line.
  useEffect(() => {
    let frame = 0;

    const measure = () => {
      const focusLine = window.innerHeight * 0.45;
      let next = 0;
      let closest = Number.POSITIVE_INFINITY;

      rowRefs.current.forEach((node, index) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - focusLine);
        if (distance < closest) {
          closest = distance;
          next = index;
        }
      });

      setActive((previous) => (previous === next ? previous : next));
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [count]);

  if (!count) return null;

  const experience = experiences[Math.min(active, count - 1)];

  return (
    <section
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip bg-black px-6 py-20 font-['Sora',sans-serif] text-white md:px-12 md:py-28 lg:px-16 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {experiences.map((item, index) => (
          <Motion.div
            key={`${item.company}-${item.year}-aura`}
            initial={false}
            animate={{ opacity: index === active ? 1 : 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease: EASINGS.premium,
            }}
            className="absolute inset-0"
            style={{ background: sectionAura(item.tint) }}
          />
        ))}
      </div>
      <div className="relative mx-auto w-full max-w-[1600px]">
        <header className="mb-8 flex items-baseline justify-between gap-4 border-b border-white/10 pb-4 md:mb-10">
          <h2
            id="experience-heading"
            className="text-[0.8rem] font-bold lowercase leading-none tracking-tight md:text-base"
          >
            (where i&apos;ve worked)
          </h2>
          <span className="text-[0.65rem] font-bold uppercase leading-none tracking-[0.16em] text-zinc-600 md:text-xs">
            {String(count).padStart(2, '0')} roles
          </span>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(230px,26vw)_minmax(0,1fr)] lg:items-start lg:gap-x-[9vw] xl:gap-x-[12vw]">
          <aside className="hidden lg:sticky lg:top-28 lg:block">
            <PreviewCard
              experiences={experiences}
              active={active}
              reduceMotion={reduceMotion}
            />
            <div className="mt-5">
              <ExperienceMeta experience={experience} reduceMotion={reduceMotion} />
            </div>
          </aside>

          <ol className="min-w-0 border-t border-white/10">
            {experiences.map((item, index) => {
              const isActive = active === index;
              const tech = normalizeTech(item.tech);

              return (
                <li
                  key={`${item.company}-${item.year}`}
                  ref={(node) => {
                    rowRefs.current[index] = node;
                  }}
                  className="border-b border-white/10"
                >
                  <div className="grid grid-cols-[5.25rem_minmax(0,1fr)] gap-x-4 py-5 md:py-6 lg:grid-cols-[3rem_minmax(0,1fr)] lg:gap-x-5">
                    <div className="flex flex-col items-start pt-0.5">
                      <span
                        className={`hidden text-[0.65rem] font-bold tabular-nums leading-none tracking-[0.12em] transition-colors duration-300 motion-reduce:transition-none lg:block ${
                          isActive ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <CompanyThumb logo={item.logo} tint={item.tint} />
                    </div>

                    <div className="min-w-0">
                      <button
                        type="button"
                        aria-current={isActive ? 'true' : undefined}
                        onMouseEnter={() => setActive(index)}
                        onFocus={() => setActive(index)}
                        onClick={() => setActive(index)}
                        className="group block w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        <span
                          className={`block text-[clamp(1.5rem,3.2vw,2.9rem)] font-black lowercase leading-[0.95] tracking-[-0.04em] transition-colors duration-300 motion-reduce:transition-none ${
                            isActive
                              ? 'text-white'
                              : 'text-zinc-400 group-hover:text-zinc-200'
                          }`}
                        >
                          {item.company.toLowerCase()}
                        </span>
                        <span
                          className={`mt-1 flex flex-wrap items-baseline gap-x-2 text-xs font-bold lowercase leading-tight transition-colors duration-300 motion-reduce:transition-none md:text-sm ${
                            isActive ? 'text-zinc-200' : 'text-zinc-400'
                          }`}
                        >
                          <span>{item.role.toLowerCase()}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.year}</span>
                        </span>
                      </button>

                      <ul
                        className={`mt-3 space-y-1 text-xs font-medium leading-relaxed transition-colors duration-300 motion-reduce:transition-none md:text-sm ${
                          isActive ? 'text-zinc-200' : 'text-zinc-400'
                        }`}
                      >
                        {item.items.map((entry) => (
                          <li key={entry} className="flex gap-2">
                            <span aria-hidden="true">—</span>
                            <span>{entry}</span>
                          </li>
                        ))}
                      </ul>

                      {tech.length > 0 && (
                        <p
                          className={`mt-2 text-[0.6rem] font-bold uppercase leading-relaxed tracking-[0.1em] transition-colors duration-300 motion-reduce:transition-none md:text-[0.68rem] ${
                            isActive ? 'text-zinc-300' : 'text-zinc-500'
                          }`}
                        >
                          {tech.join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-white/10 pt-5 md:mt-14 md:gap-x-8 md:pt-6">
          <a
            href="/CV_Akbardhia_EN.pdf"
            download
            className="group inline-flex cursor-pointer items-baseline gap-2 text-[clamp(1.05rem,1.8vw,1.5rem)] font-black lowercase leading-[0.9] tracking-[-0.04em]"
          >
            <span className="min-w-0">
              <RollText>see my work (cv)</RollText>
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 text-lg leading-none transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none"
            >
              ↓
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            className="group inline-flex cursor-pointer items-baseline gap-2 text-left text-[clamp(1.05rem,1.8vw,1.5rem)] font-black lowercase leading-[0.9] tracking-[-0.04em]"
          >
            <span className="min-w-0">
              <RollText>get in touch</RollText>
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 text-lg leading-none transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
            >
              ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutExperience;
