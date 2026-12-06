import React from 'react';
import { motion } from 'motion/react';
import { ChapterDefinition, ChapterId, JournalPhoto } from '../../types/journal';
import { PhotoFrame } from '../PhotoFrame';
import { UploadDropzone } from '../UploadDropzone';

interface TfiSectionProps {
  chapter: ChapterDefinition;
  photos: JournalPhoto[];
  isCuratorMode: boolean;
  onUploadFiles: (section: ChapterId, files: FileList) => void;
  onOpenLightbox: (photo: JournalPhoto) => void;
  onUpdateMeta: (
    id: string,
    updates: { caption?: string; locationNote?: string; memoryNote?: string }
  ) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, direction: 'prev' | 'next') => void;
}

export const TfiCelebrationsSection: React.FC<TfiSectionProps> = ({
  chapter,
  photos,
  isCuratorMode,
  onUploadFiles,
  onOpenLightbox,
  onUpdateMeta,
  onDelete,
  onMove,
}) => {
  const leadFrame = photos[0];
  const subsequentFrames = photos.slice(1);

  return (
    <section
      id={chapter.id}
      className="relative bg-gradient-to-b from-[#080D1A] via-[#05070D] to-[#0B1E2D] text-[#FAF7F2] py-24 md:py-32 overflow-hidden"
    >
      {/* Projector Beam Ambient Radial Light */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-80 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 50% 0%, rgba(212, 175, 55, 0.14) 0%, rgba(159, 18, 57, 0.08) 45%, transparent 80%)',
        }}
      />

      {/* Subtle Top Cinema Marquee Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/55 to-transparent"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Cinema Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#D4AF37]/25"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-[#D4AF37] mb-3 tabular-nums">
              {chapter.indexLabel} · WHERE MOVIES FELT LIKE HOME
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#FAF7F2] leading-[1.05] text-balance">
              {chapter.title}
            </h2>
            <p className="font-editorial italic text-2xl md:text-3xl text-[#F2C94C] mt-2">
              {chapter.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-5">
            <p className="text-sm md:text-base text-[#FAF7F2]/80 leading-relaxed max-w-md lg:text-right">
              {chapter.description}
            </p>
            {(photos.length > 0 || isCuratorMode) && (
              <UploadDropzone
                section={chapter.id}
                promptHint={chapter.promptHint}
                variant="cinema"
                compact
                onUploadFiles={onUploadFiles}
              />
            )}
          </div>
        </motion.div>

        {/* Cinema Reflection */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="py-9 border-b border-[#D4AF37]/15"
        >
          <p className="font-editorial italic text-xl sm:text-2xl md:text-[1.65rem] text-[#FAF7F2]/95 leading-snug max-w-4xl">
            “The only few hours where nothing else matters and nothing bothers
            you except the screen—movies remind us to feel calm, loved, and
            protected. For a person like me, movies are like my parents.”
          </p>
        </motion.div>

        {/* TFI Culture Themes Strip */}
        {chapter.highlights && (
          <div className="py-10 border-b border-[#FAF7F2]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {chapter.highlights.map((item, idx) => (
              <div key={item} className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tabular-nums text-[#BE123C]">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span className="text-sm text-[#FAF7F2]/85 tracking-wide">
                  {item}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Widescreen Cinema Reel Gallery */}
        <div className="mt-14 space-y-16 md:space-y-24">
          {photos.length === 0 ? (
            <UploadDropzone
              section={chapter.id}
              promptHint={chapter.promptHint}
              variant="cinema"
              onUploadFiles={onUploadFiles}
            />
          ) : (
            <>
              {/* Lead Marquee Spotlight Frame + Cinema Note */}
              {leadFrame && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-4 space-y-4 order-2 lg:order-1">
                    <div className="flex items-center gap-3 text-[11px] font-mono tracking-widest text-[#D4AF37]">
                      <span>MATINEE FEATURE</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#BE123C]">35MM</span>
                    </div>
                    <p className="font-editorial italic text-2xl md:text-3xl text-[#FAF7F2] leading-snug">
                      “In Vizag, a theatre street isn’t just a road—it’s a
                      festival we all celebrate together.”
                    </p>
                    <p className="text-sm text-[#FAF7F2]/70 leading-relaxed">
                      From hand-lettered boards to first-day cheers, every frame
                      captures the unmistakable pulse of Telugu cinema.
                    </p>
                  </div>

                  <div className="lg:col-span-8 order-1 lg:order-2">
                    <PhotoFrame
                      photo={leadFrame}
                      index={0}
                      total={photos.length}
                      variant="cinema"
                      isCuratorMode={isCuratorMode}
                      onOpenLightbox={onOpenLightbox}
                      onUpdateMeta={onUpdateMeta}
                      onDelete={onDelete}
                      onMove={onMove}
                    />
                  </div>
                </motion.div>
              )}

              {/* Alternating Theatrical Spotlight Rows */}
              {subsequentFrames.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {subsequentFrames.map((photo, idx) => {
                    const actualIndex = idx + 1;
                    const spanPattern = idx % 3;
                    const colClass =
                      spanPattern === 0
                        ? 'md:col-span-7'
                        : spanPattern === 1
                          ? 'md:col-span-5'
                          : 'md:col-span-8 md:col-start-3';

                    return (
                      <motion.div
                        key={photo.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.55 }}
                        className={colClass}
                      >
                        <PhotoFrame
                          photo={photo}
                          index={actualIndex}
                          total={photos.length}
                          variant="cinema"
                          isCuratorMode={isCuratorMode}
                          onOpenLightbox={onOpenLightbox}
                          onUpdateMeta={onUpdateMeta}
                          onDelete={onDelete}
                          onMove={onMove}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
