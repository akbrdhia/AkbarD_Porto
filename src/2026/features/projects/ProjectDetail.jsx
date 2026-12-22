import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { PROJECTS } from '../../../constants/projects';
import { EASINGS, DURATIONS } from '../../constants/motion';
import ProjectMedia from './ProjectMedia';
import { ImageShimmer } from '../../components/ImageShimmer';
import { useImageLoading } from '../../components/useImageLoading';

/* Spec rule: broken images degrade to an inline frame, never an external placeholder URL */
const IMG_FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'%3E%3Crect width='100%25' height='100%25' fill='%23111111'/%3E%3C/svg%3E";

const Reveal = ({ children, delay = 0, className = '', y = 60 }) => {
  const reduce = useReducedMotion();
  return (
    <Motion.div
      initial={reduce ? false : { y, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: DURATIONS.reveal, ease: EASINGS.premium, delay }}
      className={className}
    >
      {children}
    </Motion.div>
  );
};

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const staggerChild = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: DURATIONS.quick, ease: EASINGS.premium } },
};

const SectionLabel = ({ children, accent }) => (
  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] mb-2" style={{ color: accent || '#F5C842' }}>
    ({children})
  </p>
);

const StickyLabelSection = ({ label, children }) => (
  <section className="px-6 md:px-12 py-20 md:py-32 border-t border-white/10">
    <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 md:gap-20">
      <div className="md:sticky md:top-32 self-start">
        <Reveal>
          <p className="text-[clamp(2rem,4vw,3.5rem)] font-black tracking-tighter leading-none lowercase">
            {label}.
          </p>
        </Reveal>
      </div>
      <div className="max-w-[65ch]">{children}</div>
    </div>
  </section>
);

const SafeImg = ({ src, alt, className = '', style }) => {
  const { loaded, failed, onLoad, onError } = useImageLoading(src);

  if (failed) {
    return <img src={IMG_FALLBACK} alt={alt} loading="lazy" style={style} className={className} />;
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      <ImageShimmer loaded={loaded} />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={onLoad}
        onError={onError}
        style={style}
        className={`${className} ${loaded ? 'animate-image-in motion-reduce:animate-none' : 'opacity-0'}`}
      />
    </div>
  );
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = PROJECTS.find((p) => p.id === projectId);

  if (!project) return <div>Project not found</div>;

  const cs = project.caseStudy;

  const heroImageId = `project-image-${project.id.replace(/[^a-zA-Z0-9]/g, '-')}`;

  const metaItems = [
    { label: 'role', value: project.roles },
    { label: 'year', value: project.year },
    { label: 'brand', value: project.brand },
    { label: 'status', value: project.status },
  ];

  const credits = [
    { label: 'client', value: project.brand },
    { label: 'design', value: 'Akbar Dhia' },
    { label: 'dev', value: 'Akbar Dhia' },
    { label: 'stack', value: Array.isArray(project.tech) ? project.tech.join(', ') : '' },
    { label: 'status', value: project.status },
    { label: 'location', value: project.location },
    { label: 'link', value: project.link || 'unavailable', link: project.link || null },
  ];

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DURATIONS.standard, ease: EASINGS.out }}
      className="min-h-screen w-screen bg-black text-white font-['Sora',sans-serif] overflow-x-hidden"
    >
      {/* Grain overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* ============ 1. HERO ============ */}
      <section className="px-6 md:px-12 pt-28 md:pt-40 pb-12 md:pb-16">
        <Motion.h1
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: DURATIONS.reveal, ease: EASINGS.premium }}
          className="text-[clamp(4rem,20vw,20rem)] font-black leading-[0.85] tracking-tighter lowercase whitespace-pre-line"
        >
          {project.name.toLowerCase()}
        </Motion.h1>

        {cs?.tagline && (
          <Reveal delay={0.15} className="mt-8 md:mt-12 max-w-[65ch]">
            <p className="text-lg md:text-2xl font-light leading-snug text-white/80 tracking-tight">
              {cs.tagline}
            </p>
          </Reveal>
        )}

        <Reveal delay={0.25}>
          <div className="flex flex-wrap gap-x-12 gap-y-6 justify-between items-end w-full border-b border-white/10 mt-12 md:mt-16 pb-8">
            {metaItems.map((item) => (
              <div key={item.label}>
                <SectionLabel accent={project.accentColor}>{item.label}</SectionLabel>
                <p className="text-sm md:text-base font-medium text-white tracking-tight">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {project.preview && (
          <Motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: DURATIONS.reveal, ease: EASINGS.premium, delay: 0.2 }}
            className="mt-12 md:mt-16 -mx-6 md:-mx-12"
          >
            <ProjectMedia
              project={project}
              className="aspect-video w-full"
              imgClassName="h-full"
              imgStyle={{ viewTransitionName: heroImageId }}
            />
          </Motion.div>
        )}
      </section>

      {/* ============ 2. PROBLEM STATEMENT ============ */}
      {cs?.problem && (
        <section className="px-6 md:px-12 py-24 md:py-40">
          <Reveal>
            <p className="text-[clamp(2.5rem,7vw,7rem)] font-black leading-[0.95] tracking-tighter lowercase">
              {cs.problem}
            </p>
          </Reveal>
        </section>
      )}

      {/* ============ 3. CONTEXT / PROBLEM DETAIL ============ */}
      {cs?.problem && (
        <StickyLabelSection label="the problem">
          <Reveal>
            <p className="text-base md:text-xl leading-relaxed text-white/70">{cs.problem}</p>
          </Reveal>
        </StickyLabelSection>
      )}

      {/* ============ 4. MY ROLE ============ */}
      {cs?.contribution && cs.contribution.length > 0 && (
        <section className="px-6 md:px-12 py-20 md:py-32 border-t border-white/10">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tighter leading-none lowercase">
              my role.
            </h2>
          </Reveal>
          <Motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-10% 0px' }}
            className="mt-12 md:mt-16"
          >
            {cs.contribution.map((item, i) => (
              <Motion.li
                key={i}
                variants={staggerChild}
                className="flex items-baseline gap-6 md:gap-10 py-6 md:py-8 border-b border-white/10"
              >
                <span className="text-sm md:text-base font-bold shrink-0 text-white">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span className="text-lg md:text-2xl font-medium tracking-tight leading-snug">
                  {item}
                </span>
              </Motion.li>
            ))}
          </Motion.ul>
        </section>
      )}

      {/* ============ 5. PROCESS ============ */}
      {cs?.process && cs.process.length > 0 && (
        <section className="px-6 md:px-12 py-20 md:py-32 border-t border-white/10">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tighter leading-none lowercase">
              process.
            </h2>
          </Reveal>

          <div className="mt-16 md:mt-24 space-y-24 md:space-y-40">
            {cs.process.map((chapter, i) => {
              const flip = i % 2 === 1;
              const hasImage = Boolean(chapter.image);
              const textLayout = hasImage
                ? flip ? 'md:order-2' : ''
                : `w-full md:w-[58%] ${flip ? 'md:ml-auto' : ''}`;

              return (
                <div
                  key={i}
                  className={hasImage ? 'grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-10 md:gap-20 items-center' : ''}
                >
                  {/* Text block — alternates sides on desktop even without media */}
                  <Reveal className={textLayout}>
                    <p className="text-[clamp(3rem,8vw,7rem)] font-black leading-none tracking-tighter text-white select-none">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="text-xl md:text-3xl font-black tracking-tight lowercase mt-4">
                      {chapter.title}
                    </h3>
                    <p className="text-base md:text-lg leading-relaxed text-white/70 mt-4 max-w-[65ch]">
                      {chapter.body}
                    </p>
                  </Reveal>

                  {hasImage && (
                    <Reveal delay={0.1} className={flip ? 'md:order-1' : ''}>
                      <div className="w-full aspect-[4/3] bg-[#111] overflow-hidden">
                        <SafeImg
                          src={chapter.image}
                          alt={chapter.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Reveal>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ============ 6. OUTCOME ============ */}
      {cs?.metrics && cs.metrics.length > 0 && (
        <section className="px-6 md:px-12 py-20 md:py-32 border-t border-white/10">
          <Reveal>
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tighter leading-none lowercase">
              outcome.
            </h2>
          </Reveal>
          <div className="mt-12 md:mt-20 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-10 gap-y-16">
            {cs.metrics.map((metric, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-[clamp(3rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter break-words">
                  {metric.value}
                </p>
                <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] mt-3" style={{ color: project.accentColor || '#F5C842' }}>
                  {metric.label}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ============ 7. LEARNINGS ============ */}
      {cs?.learnings && (
        <StickyLabelSection label="learnings">
          <Reveal>
            <p className="text-base md:text-xl leading-relaxed text-white/70">{cs.learnings}</p>
          </Reveal>
        </StickyLabelSection>
      )}

      {/* ============ CREDITS + 8. NEXT PROJECT CTA ============ */}
      <footer className="border-t border-white/10">
        {/* Compact credits row */}
        <div className="px-6 md:px-12 py-12 md:py-16 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-10 gap-y-8 border-b border-white/10">
          {credits.map((item) => (
            <div key={item.label}>
              <SectionLabel accent={project.accentColor}>{item.label}</SectionLabel>
              {item.link ? (
                <a
                  href={item.link.startsWith('http') ? item.link : `https://${item.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm md:text-base font-bold uppercase tracking-tight text-white/80 transition-colors duration-300 hover:text-white"
                >
                  {item.value}
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <p className="text-sm md:text-base font-medium tracking-tight text-white/80 break-words">
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* More projects */}
        <div className="px-6 md:px-12 py-20 md:py-32">
          <p className="text-xs uppercase tracking-[0.3em] mb-8" style={{ color: project.accentColor || '#F5C842' }}>(more projects)</p>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            {PROJECTS.filter((p) => p.id !== project.id).map((otherProject, index, array) => (
              <React.Fragment key={otherProject.id}>
                <Link
                  to={`/2026/project/${otherProject.id}`}
                  style={{ '--accent': otherProject.accentColor || '#F5C842' }}
                  className="text-[clamp(2.5rem,7vw,7rem)] font-black leading-[0.9] tracking-tighter lowercase transition-colors duration-300 text-white hover:text-[var(--accent)]"
                >
                  {otherProject.name.toLowerCase()}
                </Link>
                {index < array.length - 1 && (
                  <span aria-hidden="true" className="text-[clamp(2.5rem,7vw,7rem)] font-black leading-[0.9] tracking-tighter lowercase">
                    ,
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </footer>
    </Motion.div>
  );
};

export default ProjectDetail;
