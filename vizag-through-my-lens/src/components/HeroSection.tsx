import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ImagePlus, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ChapterId, JournalPhoto, VIZAG_CHAPTERS } from '../types/journal';

interface HeroSectionProps {
  heroPhoto?: JournalPhoto;
  isCuratorMode: boolean;
  onUploadHero: (files: FileList) => void;
  onOpenLightbox: (photo: JournalPhoto) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroPhoto,
  isCuratorMode,
  onUploadHero,
  onOpenLightbox,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUploadHero(e.dataTransfer.files);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const beachChapter = VIZAG_CHAPTERS[0];
  const tfiChapter = VIZAG_CHAPTERS[1];

  return (
    <section
      id="top"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0A2233] text-[#FAF7F2]"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            onUploadHero(e.target.files);
            e.target.value = '';
          }
        }}
      />

      {/* Background Layer: User's Uploaded Beach Photograph OR Golden-Hour Horizon Canvas */}
      {heroPhoto ? (
        <div className="absolute inset-0">
          <img
            src={heroPhoto.dataUrl}
            alt={heroPhoto.caption || 'Visakhapatnam beach photograph'}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#071622]/65 via-[#071622]/25 to-[#071622]/90"
          />
        </div>
      ) : (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 85% 55% at 50% 34%, rgba(226, 149, 107, 0.36) 0%, rgba(27, 94, 122, 0.62) 48%, rgba(10, 34, 51, 1) 100%)',
            }}
          />
          <svg
            viewBox="0 0 1440 640"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-[58%] opacity-30 pointer-events-none"
          >
            <path
              d="M0,250 C260,190 480,305 760,245 C1060,180 1240,290 1440,235 L1440,640 L0,640 Z"
              fill="#174F6B"
            />
            <path
              d="M0,340 C320,295 540,395 860,335 C1140,285 1290,360 1440,320 L1440,640 L0,640 Z"
              fill="#0D344A"
            />
            <path
              d="M0,410 C340,380 680,450 1020,400 C1230,372 1350,415 1440,395"
              fill="none"
              stroke="#E7A977"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
            <path
              d="M0,465 C310,440 650,505 990,460 C1200,432 1340,470 1440,455"
              fill="none"
              stroke="#FAF7F2"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
          </svg>
        </div>
      )}

      {/* Drag Overlay Feedback */}
      {isDragging && (
        <div className="absolute inset-0 z-30 bg-[#081622]/85 backdrop-blur-sm border-2 border-dashed border-[#E7A977] m-4 rounded-2xl flex flex-col items-center justify-center text-center p-8">
          <ImagePlus className="w-10 h-10 text-[#E7A977] mb-3" />
          <p className="font-editorial text-3xl text-[#FAF7F2]">
            Drop your Vizag beach photograph here
          </p>
          <p className="text-sm text-[#FAF7F2]/75 mt-2">
            It will become the full-screen cover of your journal.
          </p>
        </div>
      )}

      {/* Main Centerpiece */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-28 pb-12 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-sm md:text-base tracking-wide text-[#E7A977] font-editorial italic mb-4"
        >
          “Every corner has a story. Every view holds a memory.”
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-editorial text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-[#FAF7F2] leading-[1.02] text-balance"
        >
          VIZAG THROUGH MY LENS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 text-lg md:text-2xl font-editorial text-[#FAF7F2]/95 tracking-wide"
        >
          “Not just a city, it’s a feeling.”
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-3 text-xs sm:text-sm text-[#FAF7F2]/75 max-w-xl leading-relaxed"
        >
          A love letter to Visakhapatnam—the comfort of its endless shoreline,
          and the warmth of its cinema celebrations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          {!heroPhoto ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#FAF7F2] text-[#0F3D56] hover:bg-[#F4EFE6] text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977]"
            >
              <ImagePlus className="w-4 h-4" />
              <span>Upload Beach Hero Photograph</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => scrollToSection('my-note')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAF7F2] text-[#0F3D56] hover:bg-[#F4EFE6] text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977]"
              >
                <span>Read the Story</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenLightbox(heroPhoto)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#081622]/60 backdrop-blur-sm border border-[#FAF7F2]/30 text-[#FAF7F2] hover:bg-[#081622]/85 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977]"
              >
                <Maximize2 className="w-4 h-4" />
                <span>View Cover Photo</span>
              </button>
              {isCuratorMode && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#D98A5F]/90 text-[#FAF7F2] hover:bg-[#D98A5F] text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F2]"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Change Cover</span>
                </button>
              )}
            </>
          )}

          {!heroPhoto && (
            <button
              type="button"
              onClick={() => scrollToSection('my-note')}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#FAF7F2]/35 text-[#FAF7F2] hover:bg-[#FAF7F2]/10 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977]"
            >
              <span>Read the Story</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          )}
        </motion.div>

        {heroPhoto && (heroPhoto.caption || heroPhoto.locationNote) && (
          <p className="mt-6 text-xs text-[#FAF7F2]/75 tracking-wide">
            {[heroPhoto.caption, heroPhoto.locationNote].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>

      {/* Dual-Soul Split Gateway at Bottom of Hero */}
      <div className="relative z-10 border-t border-[#FAF7F2]/15 bg-[#06131E]/65 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#FAF7F2]/15">
          {/* Left Soul: Beaches */}
          <button
            type="button"
            onClick={() => scrollToSection(ChapterId.BeachDiaries)}
            className="group px-6 md:px-10 py-6 text-left flex items-center justify-between gap-6 hover:bg-[#FAF7F2]/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E7A977]"
          >
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] tabular-nums text-[#E7A977]">
                  {beachChapter.indexLabel}.
                </span>
                <span className="text-sm font-semibold tracking-wider text-[#FAF7F2] group-hover:text-[#E7A977] transition-colors">
                  {beachChapter.title}
                </span>
              </div>
              <p className="font-editorial italic text-base text-[#FAF7F2]/80 mt-0.5 pl-6">
                {beachChapter.subtitle} · Where the soul finds calm
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#E7A977] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </button>

          {/* Right Soul: TFI */}
          <button
            type="button"
            onClick={() => scrollToSection(ChapterId.TfiCelebrations)}
            className="group px-6 md:px-10 py-6 text-left flex items-center justify-between gap-6 hover:bg-[#FAF7F2]/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F2C94C]"
          >
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] tabular-nums text-[#F2C94C]">
                  {tfiChapter.indexLabel}.
                </span>
                <span className="text-sm font-semibold tracking-wider text-[#FAF7F2] group-hover:text-[#F2C94C] transition-colors">
                  {tfiChapter.title}
                </span>
              </div>
              <p className="font-editorial italic text-base text-[#FAF7F2]/80 mt-0.5 pl-6">
                {tfiChapter.subtitle} · Where cinema feels like home
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#F2C94C] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
};
