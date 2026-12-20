import React from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const DirectorySection = ({ onOpenContact }) => {
  return (
    <section className="bg-black font-['Sora',sans-serif]">
      <div className="px-6 md:px-16 lg:px-24 pt-20 pb-28 md:pt-32 md:pb-40 flex flex-col">
        <Link
          to="/2026/about"
          viewTransition
          className="group flex items-center justify-between gap-6 border-b border-white/10 py-10 md:py-14"
        >
          <Motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0, ease: EASE }}
            className="text-white text-[11vw] md:text-[7vw] font-black lowercase leading-none tracking-tighter transition-colors duration-500 group-hover:text-white/60"
          >
            about me
          </Motion.h2>
          <span className="shrink-0 text-4xl md:text-6xl font-black text-white/25 group-hover:text-white group-hover:translate-x-2 group-hover:-translate-y-2 transition-all duration-500">
            ↗
          </span>
        </Link>

        <button
          type="button"
          onClick={onOpenContact}
          className="group flex items-center justify-between gap-6 py-10 md:py-14 text-left w-full"
        >
          <Motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="text-white text-[11vw] md:text-[7vw] font-black lowercase leading-none tracking-tighter transition-colors duration-500 group-hover:text-white/60"
          >
            let's work together
          </Motion.h2>
          <span className="shrink-0 text-4xl md:text-6xl font-black text-white/25 group-hover:text-white group-hover:translate-x-2 group-hover:-translate-y-2 transition-all duration-500">
            ↗
          </span>
        </button>
      </div>
    </section>
  );
};

export default DirectorySection;
