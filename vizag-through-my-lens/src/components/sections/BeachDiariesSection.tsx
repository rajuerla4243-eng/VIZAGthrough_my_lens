import React from 'react';
import { motion } from 'motion/react';
import { ChapterDefinition, ChapterId, JournalPhoto } from '../../types/journal';
import { PhotoFrame } from '../PhotoFrame';
import { UploadDropzone } from '../UploadDropzone';

interface SectionProps {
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
  onSetAsHero?: (photo: JournalPhoto) => void;
}

export const BeachDiariesSection: React.FC<SectionProps> = ({
  chapter,
  photos,
  isCuratorMode,
  onUploadFiles,
  onOpenLightbox,
  onUpdateMeta,
  onDelete,
  onMove,
  onSetAsHero,
}) => {
  const leadPhoto = photos[0];
  const restPhotos = photos.slice(1);

  const pairs: JournalPhoto[][] = [];
  for (let i = 0; i < restPhotos.length; i += 2) {
    pairs.push(restPhotos.slice(i, i + 2));
  }

  return (
    <section
      id={chapter.id}
      className="relative bg-gradient-to-b from-[#FAF7F2] via-[#F6F0E6] to-[#EFE6D8] text-[#172632] py-24 md:py-32 border-t border-[#172632]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Editorial Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#0F3D56]/15"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest text-[#1B5E7A] mb-3 tabular-nums">
              {chapter.indexLabel} · MY COMFORT ZONE
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#0F3D56] leading-[1.05] text-balance">
              {chapter.title}
            </h2>
            <p className="font-editorial italic text-2xl md:text-3xl text-[#D98A5F] mt-2">
              {chapter.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-5">
            <p className="text-sm md:text-base text-[#526370] leading-relaxed max-w-md lg:text-right">
              {chapter.description}
            </p>
            {(photos.length > 0 || isCuratorMode) && (
              <UploadDropzone
                section={chapter.id}
                promptHint={chapter.promptHint}
                variant="coastal"
                compact
                onUploadFiles={onUploadFiles}
              />
            )}
          </div>
        </motion.div>

        {/* Vizagites' First Thought Reflection */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="py-8 border-b border-[#0F3D56]/10"
        >
          <p className="font-editorial italic text-xl sm:text-2xl md:text-[1.65rem] text-[#0F3D56] leading-snug max-w-4xl">
            “Whenever Vizagites think of going out, the very first place that
            comes to mind is the beach—our other home outside our home.”
          </p>
        </motion.div>

        {/* Gallery Content */}
        <div className="mt-14 space-y-16 md:space-y-24">
          {photos.length === 0 ? (
            <UploadDropzone
              section={chapter.id}
              promptHint={chapter.promptHint}
              variant="coastal"
              onUploadFiles={onUploadFiles}
            />
          ) : (
            <>
              {/* Lead Panoramic Spread + Editorial Reflection Margin */}
              {leadPhoto && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-8">
                    <PhotoFrame
                      photo={leadPhoto}
                      index={0}
                      total={photos.length}
                      variant="coastal"
                      isCuratorMode={isCuratorMode}
                      onOpenLightbox={onOpenLightbox}
                      onUpdateMeta={onUpdateMeta}
                      onDelete={onDelete}
                      onMove={onMove}
                      onSetAsHero={onSetAsHero}
                    />
                  </div>
                  <div className="lg:col-span-4 space-y-4 lg:pl-4">
                    <p className="font-mono text-[11px] tracking-widest text-[#D98A5F]">
                      BY THE BAY OF BENGAL
                    </p>
                    <p className="font-editorial italic text-2xl md:text-3xl text-[#0F3D56] leading-snug">
                      “There is a quiet kind of healing that only happens when
                      your feet touch Vizag sand.”
                    </p>
                    <p className="text-sm text-[#526370] leading-relaxed">
                      Every sunrise, golden evening, and sea-worn rock here
                      carries a calm that feels like breathing freely again.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Asymmetrical Alternating Coastal Diptychs */}
              {pairs.map((pair, pairIdx) => {
                const isEvenPair = pairIdx % 2 === 0;
                const firstIndex = 1 + pairIdx * 2;
                return (
                  <div
                    key={pair[0].id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.55 }}
                      className={
                        pair.length === 1
                          ? 'lg:col-span-8 lg:col-start-3'
                          : isEvenPair
                            ? 'lg:col-span-7'
                            : 'lg:col-span-5 lg:mt-16'
                      }
                    >
                      <PhotoFrame
                        photo={pair[0]}
                        index={firstIndex}
                        total={photos.length}
                        variant="coastal"
                        isCuratorMode={isCuratorMode}
                        onOpenLightbox={onOpenLightbox}
                        onUpdateMeta={onUpdateMeta}
                        onDelete={onDelete}
                        onMove={onMove}
                        onSetAsHero={onSetAsHero}
                      />
                    </motion.div>

                    {pair[1] && (
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                        className={
                          isEvenPair
                            ? 'lg:col-span-5 lg:mt-20'
                            : 'lg:col-span-7'
                        }
                      >
                        <PhotoFrame
                          photo={pair[1]}
                          index={firstIndex + 1}
                          total={photos.length}
                          variant="coastal"
                          isCuratorMode={isCuratorMode}
                          onOpenLightbox={onOpenLightbox}
                          onUpdateMeta={onUpdateMeta}
                          onDelete={onDelete}
                          onMove={onMove}
                          onSetAsHero={onSetAsHero}
                        />
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
