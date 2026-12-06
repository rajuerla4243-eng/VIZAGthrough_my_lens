import React, { useRef, useState } from 'react';
import {
  Download,
  Eye,
  ImagePlus,
  Pencil,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChapterId,
  JournalPhoto,
  PhotoSlotSection,
  VIZAG_CHAPTERS,
} from '../types/journal';

interface CuratorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isCuratorMode: boolean;
  onToggleCuratorMode: () => void;
  photos: JournalPhoto[];
  onUploadToSection: (section: PhotoSlotSection, files: FileList) => void;
  onExportJournal: () => void;
  onImportJournal: (file: File) => void;
  onClearAll: () => void;
}

export const CuratorDrawer: React.FC<CuratorDrawerProps> = ({
  isOpen,
  onClose,
  isCuratorMode,
  onToggleCuratorMode,
  photos,
  onUploadToSection,
  onExportJournal,
  onImportJournal,
  onClearAll,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const heroInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const chapterInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const countFor = (section: PhotoSlotSection) =>
    photos.filter((p) => p.section === section).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#091826]/55 backdrop-blur-xs"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Journal Photo Curator"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF7F2] text-[#172632] h-full overflow-y-auto shadow-2xl border-l border-[#172632]/10 flex flex-col justify-between"
          >
            <div className="p-6 md:p-8 space-y-8">
              {/* Drawer Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#172632]/10">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0F3D56]">
                    Curate Your Journal
                  </h2>
                  <p className="text-xs text-[#526370] mt-1 leading-relaxed">
                    Only your own Visakhapatnam photographs appear on this site.
                    All uploads stay saved privately in this browser.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close curator drawer"
                  className="p-2 rounded-md text-[#526370] hover:text-[#172632] hover:bg-[#172632]/5 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* View Mode Switch */}
              <div className="p-4 rounded-lg bg-[#F4EFE6] border border-[#172632]/10 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#0F3D56]">
                      {isCuratorMode ? 'Curator Mode Active' : 'Exhibition View'}
                    </p>
                    <p className="text-xs text-[#526370] mt-0.5">
                      {isCuratorMode
                        ? 'Edit captions, reorder frames, or remove photos directly on each image.'
                        : 'Clean gallery view for reading and admiring your photographs.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleCuratorMode}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md bg-[#0F3D56] text-[#FAF7F2] hover:bg-[#1B5E7A] transition-colors cursor-pointer shrink-0"
                  >
                    {isCuratorMode ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </>
                    ) : (
                      <>
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit Captions</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Upload Targets */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold tracking-wider text-[#526370] uppercase">
                  Upload Photographs by Chapter
                </h3>

                {/* Hero Cover Slot */}
                <div className="flex items-center justify-between gap-4 py-3 border-b border-[#172632]/10">
                  <div>
                    <p className="text-sm font-medium text-[#0F3D56]">
                      Hero Beach Photograph
                    </p>
                    <p className="text-xs text-[#526370]">
                      {countFor('hero') > 0 ? 'Cover uploaded' : 'No cover uploaded yet'}
                    </p>
                  </div>
                  <div>
                    <input
                      ref={heroInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          onUploadToSection('hero', e.target.files);
                          e.target.value = '';
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => heroInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-[#0F3D56]/25 text-[#0F3D56] hover:bg-[#0F3D56] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>{countFor('hero') > 0 ? 'Replace' : 'Upload'}</span>
                    </button>
                  </div>
                </div>

                {/* 4 Vizag Chapters */}
                {VIZAG_CHAPTERS.map((chapter) => {
                  const count = countFor(chapter.id);
                  return (
                    <div
                      key={chapter.id}
                      className="flex items-center justify-between gap-4 py-3 border-b border-[#172632]/10"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#0F3D56]">
                          {chapter.indexLabel}. {chapter.navLabel}
                        </p>
                        <p className="text-xs text-[#526370] tabular-nums">
                          {count} {count === 1 ? 'photograph' : 'photographs'}
                        </p>
                      </div>
                      <div>
                        <input
                          ref={(el) => {
                            chapterInputRefs.current[chapter.id] = el;
                          }}
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                              onUploadToSection(chapter.id as ChapterId, e.target.files);
                              e.target.value = '';
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => chapterInputRefs.current[chapter.id]?.click()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-[#0F3D56]/25 text-[#0F3D56] hover:bg-[#0F3D56] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                        >
                          <ImagePlus className="w-3.5 h-3.5" />
                          <span>Add Photos</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Backup / Transfer Journal */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-semibold tracking-wider text-[#526370] uppercase">
                  Save or Restore Journal File
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={photos.length === 0}
                    onClick={onExportJournal}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium rounded-md border border-[#172632]/20 text-[#172632] hover:bg-[#F4EFE6] disabled:opacity-40 cursor-pointer transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export Backup</span>
                  </button>

                  <div>
                    <input
                      ref={importInputRef}
                      type="file"
                      accept="application/json,.json"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          onImportJournal(file);
                          e.target.value = '';
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => importInputRef.current?.click()}
                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium rounded-md border border-[#172632]/20 text-[#172632] hover:bg-[#F4EFE6] cursor-pointer transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Import Backup</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Danger Zone Footer */}
            {photos.length > 0 && (
              <div className="p-6 md:px-8 border-t border-[#172632]/10 bg-[#F4EFE6]/70">
                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#9F1239] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear all uploaded photographs</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-[#9F1239] font-medium">
                      Remove all {photos.length} photos?
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="px-2.5 py-1 text-xs rounded border border-[#172632]/20 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClearAll();
                          setConfirmClear(false);
                        }}
                        className="px-2.5 py-1 text-xs rounded bg-[#9F1239] text-white cursor-pointer"
                      >
                        Yes, Clear
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
