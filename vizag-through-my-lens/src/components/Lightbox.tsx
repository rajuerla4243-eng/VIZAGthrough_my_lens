import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { JournalPhoto, VIZAG_CHAPTERS } from '../types/journal';

interface LightboxProps {
  photo: JournalPhoto | null;
  photosInScope: JournalPhoto[];
  onClose: () => void;
  onNavigate: (photo: JournalPhoto) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photo,
  photosInScope,
  onClose,
  onNavigate,
}) => {
  const currentIndex = photo
    ? photosInScope.findIndex((item) => item.id === photo.id)
    : -1;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < photosInScope.length - 1;

  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onNavigate(photosInScope[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        onNavigate(photosInScope[currentIndex + 1]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo, currentIndex, hasPrev, hasNext, photosInScope, onClose, onNavigate]);

  const chapterLabel =
    photo?.section === 'hero'
      ? 'Cover Photograph'
      : VIZAG_CHAPTERS.find((c) => c.id === photo?.section)?.title ?? 'Vizag Journal';

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption || 'Full resolution photograph view'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#05080D]/95 backdrop-blur-md text-[#FAF7F2] flex flex-col justify-between p-4 md:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-[1400px] w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs tracking-wider text-[#FAF7F2]/75">
              <span className="font-medium text-[#E7A977]">{chapterLabel}</span>
              {currentIndex >= 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(photosInScope.length).padStart(2, '0')}
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="p-2.5 rounded-full bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 text-[#FAF7F2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Container */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {hasPrev && (
              <button
                type="button"
                onClick={() => onNavigate(photosInScope[currentIndex - 1])}
                aria-label="Previous photograph"
                className="hidden sm:flex absolute left-2 md:left-4 z-10 p-3 rounded-full bg-[#05080D]/70 border border-[#FAF7F2]/20 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#05080D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.img
              key={photo.id}
              initial={{ opacity: 0.4, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={photo.dataUrl}
              alt={photo.caption || 'Visakhapatnam photograph'}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] max-w-[92vw] md:max-w-[82vw] w-auto h-auto object-contain rounded-sm shadow-2xl select-none"
            />

            {hasNext && (
              <button
                type="button"
                onClick={() => onNavigate(photosInScope[currentIndex + 1])}
                aria-label="Next photograph"
                className="hidden sm:flex absolute right-2 md:right-4 z-10 p-3 rounded-full bg-[#05080D]/70 border border-[#FAF7F2]/20 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#05080D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7A977]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Mobile Nav */}
          <div
            className="max-w-3xl w-full mx-auto text-center space-y-2"
            onClick={(e) => e.stopPropagation()}
          >
            {photo.caption && (
              <p className="font-editorial text-xl md:text-2xl text-[#FAF7F2]">
                {photo.caption}
              </p>
            )}
            {(photo.locationNote || photo.memoryNote) && (
              <p className="text-xs md:text-sm text-[#FAF7F2]/70">
                {[photo.locationNote, photo.memoryNote].filter(Boolean).join(' · ')}
              </p>
            )}

            {/* Mobile Prev / Next controls */}
            {(hasPrev || hasNext) && (
              <div className="flex sm:hidden items-center justify-center gap-6 pt-2">
                <button
                  type="button"
                  disabled={!hasPrev}
                  onClick={() => hasPrev && onNavigate(photosInScope[currentIndex - 1])}
                  className="px-4 py-2 text-xs rounded border border-[#FAF7F2]/20 disabled:opacity-30"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={!hasNext}
                  onClick={() => hasNext && onNavigate(photosInScope[currentIndex + 1])}
                  className="px-4 py-2 text-xs rounded border border-[#FAF7F2]/20 disabled:opacity-30"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
