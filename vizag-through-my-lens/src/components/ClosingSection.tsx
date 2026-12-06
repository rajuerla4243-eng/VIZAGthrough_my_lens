import React from 'react';
import { motion } from 'motion/react';
import { VIZAG_CHAPTERS } from '../types/journal';

interface ClosingSectionProps {
  totalPhotos: number;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({ totalPhotos }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section className="relative bg-gradient-to-b from-[#0B1E2D] via-[#102B3F] to-[#15364D] text-[#FAF7F2] py-28 md:py-40 overflow-hidden">
        {/* Warm Horizon Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-56 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 80% at 50% 100%, rgba(217, 138, 95, 0.22) 0%, transparent 75%)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-mono text-xs tracking-widest text-[#E7A977] mb-6">
              FOREVER HOME
            </p>

            <blockquote className="font-editorial text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.24] text-[#FAF7F2] text-balance">
              “Some places are beautiful to visit. Some places become a part of
              you. For me—and for anyone whose heart belongs to these waves and
              stories—Vizag will always be home.”
            </blockquote>

            <p className="mt-8 text-sm md:text-base text-[#FAF7F2]/75 font-editorial italic max-w-2xl mx-auto leading-relaxed">
              Its beaches gave me comfort. Its cinema gave me home. Everything
              here is a piece of the life I grew up loving.
            </p>

            <p className="mt-6 text-xs text-[#E7A977]/85 font-mono tracking-wider tabular-nums">
              VISAKHAPATNAM, ANDHRA PRADESH
              {totalPhotos > 0
                ? ` · ${totalPhotos} ${totalPhotos === 1 ? 'PHOTOGRAPH' : 'PHOTOGRAPHS'} PRESERVED`
                : ''}
            </p>

            <div className="mt-12">
              <button
                type="button"
                onClick={scrollToTop}
                className="text-xs font-medium tracking-wider text-[#FAF7F2] hover:text-[#E7A977] transition-colors underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977] rounded"
              >
                Return to the Shore
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#091824] text-[#FAF7F2]/70 border-t border-[#FAF7F2]/10 py-8 px-6">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-editorial text-base text-[#FAF7F2]">
            Made with love for Vizag.
          </p>
          <nav
            aria-label="Footer chapter links"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <a
              href="#my-note"
              className="hover:text-[#E7A977] transition-colors whitespace-nowrap"
            >
              From My Heart
            </a>
            {VIZAG_CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                className="hover:text-[#E7A977] transition-colors whitespace-nowrap"
              >
                {chapter.navLabel}
              </a>
            ))}
            <a
              href="#thank-you-vizag"
              className="hover:text-[#E7A977] transition-colors whitespace-nowrap"
            >
              Thank You, Vizag
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
};
