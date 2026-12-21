import React from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { PROJECTS } from '../../../constants/projects';
import ProjectMedia from '../projects/ProjectMedia';

const EASE = [0.16, 1, 0.3, 1];

// Sizes in % (not vw) so the scrollbar never breaks the layout.
// ROW_PATTERN is authored to mirror Champ's flow: mixed pair → double small
// → one project taking the full row → mixed pair → closing Large. Reorder
// PROJECTS (or this pattern) to feature a different work full-width.
const TILE_WIDTH = {
  large: 'w-full md:w-[57%]',
  medium: 'w-full md:w-[49%]',
  small: 'w-full md:w-[41%]',
  wide: 'w-full md:w-[72%]',
  full: 'w-full',
};

// Homepage curation: which projects show, in which order. Cogito is homepage-excluded;
// Solera takes its slot. Projects not listed here still live on /projects.
const HOMEPAGE_ORDER = [
  'ods-form',
  'manager-usaha-v2',
  'yamlens',
  'ods-mandiri',
  'solera',
  'download-organizer',
  'itsupport',
  'siap-pbj',
];

// Authored composition: every row must read as intentional — pairs fill the
// line (98–99%), the full row spotlights one work, and the closing wide solo
// (72%) is an editorial offset, never an accidental half-empty line.
const ROW_PATTERN = [
  ['large', 'small'],
  ['small', 'large'],
  ['full'],
  ['medium', 'medium'],
  ['wide'],
];

const MosaicTile = ({ project, index, size }) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: Math.min(index * 0.08, 0.35), ease: EASE }}
      className={TILE_WIDTH[size]}
    >
      <Link
        to={`/2026/project/${project.id}`}
        viewTransition
        className="group block"
      >
        <ProjectMedia
          project={project}
          className="aspect-video w-full"
          imgClassName="h-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />

        <div className="flex items-start justify-between gap-6 pt-2 md:pt-[0.7vw] text-sm font-medium tracking-tight">
          <div className="flex flex-col">
            {/* Champ roll: two stacked copies slide one full line inside an
                overflow-hidden mask — the incoming copy replaces the outgoing
                one, so the title reads as rolling, not fading. */}
            <span className="block overflow-hidden pb-[2px]">
              <span className="relative block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                <span className="block">{project.name}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-full block"
                  style={{ color: project.accentColor }}
                >
                  {project.name}
                </span>
              </span>
            </span>
            {/* Sweep line lives OUTSIDE the roll so its width animation stays
                visible instead of riding the roll out of the mask. */}
            <span aria-hidden="true" className="relative mt-[5px] block h-[3px]">
              <span className="absolute inset-y-0 left-0 block w-full bg-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:left-auto group-hover:right-0 group-hover:w-0" />
            </span>
            <span className="mt-[5px] text-white/40">{project.roles}</span>
          </div>
          <span className="text-white/40">{project.year}</span>
        </div>
      </Link>
    </Motion.div>
  );
};

const buildRows = () => {
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
  const curated = HOMEPAGE_ORDER.map((id) => byId[id]).filter(Boolean);

  let cursor = 0;
  return ROW_PATTERN.map((sizes) =>
    sizes
      .map((size) => {
        const project = curated[cursor];
        if (!project) return null;
        cursor += 1;
        return { project, size };
      })
      .filter(Boolean)
  ).filter((row) => row.length > 0);
};

const MosaicGrid = () => {
  const rows = buildRows();

  return (
    <section className="bg-black font-['Sora',sans-serif]">
      <div className="px-6 md:px-[1vw] pt-8 md:pt-[3vw]">
        <div className="flex flex-col gap-y-8 md:gap-y-[3.4vw]">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-col gap-y-8 md:flex-row md:gap-x-[1%]"
            >
              {row.map(({ project, size }, i) => (
                <MosaicTile
                  key={project.id}
                  project={project}
                  index={rowIndex + i}
                  size={size}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 md:px-16 lg:px-24 pb-28 md:pb-40">
        <Link
          to="/2026/projects"
          viewTransition
          className="group mt-16 md:mt-[8vw] flex items-center justify-between gap-6 border-b border-white/10 py-10 md:py-14"
        >
          <Motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-white text-[8vw] md:text-[4vw] font-black lowercase leading-none tracking-tighter transition-colors duration-500 group-hover:text-white/60"
          >
            view all projects
          </Motion.h2>
          <span className="shrink-0 text-3xl md:text-5xl font-black text-white/25 group-hover:text-white group-hover:translate-x-2 group-hover:-translate-y-2 transition-all duration-500">
            ↗
          </span>
        </Link>
      </div>
    </section>
  );
};

export default MosaicGrid;
