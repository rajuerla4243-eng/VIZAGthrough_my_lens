import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthorNoteSection } from './components/AuthorNoteSection';
import { ClosingSection } from './components/ClosingSection';
import { CuratorDrawer } from './components/CuratorDrawer';
import { FinalLetterSection } from './components/FinalLetterSection';
import { HeroSection } from './components/HeroSection';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { BeachDiariesSection } from './components/sections/BeachDiariesSection';
import { TfiCelebrationsSection } from './components/sections/TfiCelebrationsSection';
import {
  clearAllPhotos,
  createJournalPhoto,
  deletePhotoById,
  isValidSection,
  loadAllPhotos,
  readImageFile,
  saveMultiplePhotos,
  savePhoto,
} from './lib/photoStorage';
import { loadStaticBundledPhotos } from './lib/staticPhotos';
import {
  ChapterId,
  JournalPhoto,
  PhotoSlotSection,
  VIZAG_CHAPTERS,
} from './types/journal';

export default function App() {
  const [photos, setPhotos] = useState<JournalPhoto[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isCuratorMode, setIsCuratorMode] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<JournalPhoto | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    let active = true;
    Promise.all([loadStaticBundledPhotos(), loadAllPhotos()]).then(
      ([bundled, stored]) => {
        if (!active) return;
        const validStored = stored.filter((p) => isValidSection(p.section));
        const storedIds = new Set(validStored.map((p) => p.id));
        const hasStoredHero = validStored.some((p) => p.section === 'hero');

        const merged = [
          ...validStored,
          ...bundled.filter(
            (b) =>
              !storedIds.has(b.id) &&
              !(b.section === 'hero' && hasStoredHero)
          ),
        ];
        setPhotos(merged);
        setIsLoaded(true);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const heroPhoto = useMemo(
    () => photos.find((p) => p.section === 'hero'),
    [photos]
  );

  const photosByChapter = useMemo(() => {
    const map: Record<ChapterId, JournalPhoto[]> = {
      [ChapterId.BeachDiaries]: [],
      [ChapterId.TfiCelebrations]: [],
    };
    photos.forEach((photo) => {
      if (photo.section !== 'hero' && map[photo.section]) {
        map[photo.section].push(photo);
      }
    });
    Object.values(map).forEach((list) =>
      list.sort((a, b) => a.order - b.order || a.createdAt - b.createdAt)
    );
    return map;
  }, [photos]);

  const handleUploadToSection = useCallback(
    async (section: PhotoSlotSection, fileList: FileList) => {
      const files = Array.from(fileList);
      if (files.length === 0) return;

      try {
        if (section === 'hero') {
          const parsed = await readImageFile(files[0]);
          const existingHero = photos.find((p) => p.section === 'hero');
          if (existingHero) {
            await deletePhotoById(existingHero.id);
          }
          const newHero = createJournalPhoto('hero', parsed, 0);
          await savePhoto(newHero);
          setPhotos((prev) => [
            newHero,
            ...prev.filter((p) => p.section !== 'hero'),
          ]);
          showNotice('Beach cover photograph updated.');
          return;
        }

        const existingCount = photos.filter((p) => p.section === section).length;
        const parsedResults = await Promise.all(
          files.map((file) => readImageFile(file))
        );
        const created = parsedResults.map((parsed, idx) =>
          createJournalPhoto(section, parsed, existingCount + idx)
        );
        await saveMultiplePhotos(created);
        setPhotos((prev) => [...prev, ...created]);
        showNotice(
          `Added ${created.length} ${created.length === 1 ? 'photograph' : 'photographs'}.`
        );
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to upload photograph.';
        showNotice(message);
      }
    },
    [photos, showNotice]
  );

  const handleUploadHero = useCallback(
    (files: FileList) => {
      handleUploadToSection('hero', files);
    },
    [handleUploadToSection]
  );

  const handleUpdateMeta = useCallback(
    async (
      id: string,
      updates: { caption?: string; locationNote?: string; memoryNote?: string }
    ) => {
      const target = photos.find((p) => p.id === id);
      if (!target) return;
      const updated: JournalPhoto = { ...target, ...updates };
      await savePhoto(updated);
      setPhotos((prev) => prev.map((p) => (p.id === id ? updated : p)));
      if (lightboxPhoto?.id === id) {
        setLightboxPhoto(updated);
      }
      showNotice('Caption saved.');
    },
    [photos, lightboxPhoto, showNotice]
  );

  const handleDeletePhoto = useCallback(
    async (id: string) => {
      await deletePhotoById(id);
      setPhotos((prev) => prev.filter((p) => p.id !== id));
      if (lightboxPhoto?.id === id) {
        setLightboxPhoto(null);
      }
      showNotice('Photograph removed.');
    },
    [lightboxPhoto, showNotice]
  );

  const handleMovePhoto = useCallback(
    async (id: string, direction: 'prev' | 'next') => {
      const target = photos.find((p) => p.id === id);
      if (!target || target.section === 'hero') return;

      const siblings = [...photosByChapter[target.section]];
      const index = siblings.findIndex((p) => p.id === id);
      const swapIndex = direction === 'prev' ? index - 1 : index + 1;
      if (index < 0 || swapIndex < 0 || swapIndex >= siblings.length) return;

      const reordered = [...siblings];
      const [moved] = reordered.splice(index, 1);
      reordered.splice(swapIndex, 0, moved);

      const updatedSiblings = reordered.map((item, idx) => ({
        ...item,
        order: idx,
      }));
      await saveMultiplePhotos(updatedSiblings);

      setPhotos((prev) => {
        const others = prev.filter((p) => p.section !== target.section);
        return [...others, ...updatedSiblings];
      });
    },
    [photos, photosByChapter]
  );

  const handleSetAsHero = useCallback(
    async (sourcePhoto: JournalPhoto) => {
      const existingHero = photos.find((p) => p.section === 'hero');
      if (existingHero) {
        await deletePhotoById(existingHero.id);
      }
      const clonedHero: JournalPhoto = {
        ...sourcePhoto,
        id: `hero-${Date.now()}`,
        section: 'hero',
        order: 0,
        createdAt: Date.now(),
      };
      await savePhoto(clonedHero);
      setPhotos((prev) => [
        clonedHero,
        ...prev.filter((p) => p.section !== 'hero'),
      ]);
      showNotice('Set as your beach hero cover photograph.');
    },
    [photos, showNotice]
  );

  const handleExportJournal = useCallback(() => {
    const payload = {
      title: 'Vizag Through My Lens',
      exportedAt: new Date().toISOString(),
      photos,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vizag-through-my-lens-journal.json';
    a.click();
    URL.revokeObjectURL(url);
    showNotice('Journal backup exported.');
  }, [photos, showNotice]);

  const handleImportJournal = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as { photos?: unknown };
        if (!Array.isArray(parsed.photos)) {
          throw new Error('Invalid journal backup file.');
        }

        const validPhotos: JournalPhoto[] = parsed.photos.filter(
          (item): item is JournalPhoto =>
            typeof item === 'object' &&
            item !== null &&
            typeof (item as JournalPhoto).id === 'string' &&
            typeof (item as JournalPhoto).dataUrl === 'string' &&
            isValidSection((item as JournalPhoto).section)
        );

        await clearAllPhotos();
        await saveMultiplePhotos(validPhotos);
        setPhotos(validPhotos);
        showNotice(`Imported ${validPhotos.length} photographs.`);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Could not import journal file.';
        showNotice(message);
      }
    },
    [showNotice]
  );

  const handleClearAll = useCallback(async () => {
    await clearAllPhotos();
    setPhotos([]);
    setLightboxPhoto(null);
    showNotice('All photographs cleared.');
  }, [showNotice]);

  const lightboxScope = useMemo(() => {
    if (!lightboxPhoto) return [];
    if (lightboxPhoto.section === 'hero') return [lightboxPhoto];
    return photosByChapter[lightboxPhoto.section] ?? [lightboxPhoto];
  }, [lightboxPhoto, photosByChapter]);

  const beachChapter = VIZAG_CHAPTERS[0];
  const tfiChapter = VIZAG_CHAPTERS[1];

  const galleryPhotoCount = photos.filter((p) => p.section !== 'hero').length;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#172632]">
      <Navbar
        isCuratorMode={isCuratorMode}
        onOpenCurator={() => setIsDrawerOpen(true)}
      />

      <main>
        <HeroSection
          heroPhoto={heroPhoto}
          isCuratorMode={isCuratorMode}
          onUploadHero={handleUploadHero}
          onOpenLightbox={setLightboxPhoto}
        />

        <AuthorNoteSection />

        {isLoaded && (
          <>
            <BeachDiariesSection
              chapter={beachChapter}
              photos={photosByChapter[ChapterId.BeachDiaries]}
              isCuratorMode={isCuratorMode}
              onUploadFiles={handleUploadToSection}
              onOpenLightbox={setLightboxPhoto}
              onUpdateMeta={handleUpdateMeta}
              onDelete={handleDeletePhoto}
              onMove={handleMovePhoto}
              onSetAsHero={handleSetAsHero}
            />

            <TfiCelebrationsSection
              chapter={tfiChapter}
              photos={photosByChapter[ChapterId.TfiCelebrations]}
              isCuratorMode={isCuratorMode}
              onUploadFiles={handleUploadToSection}
              onOpenLightbox={setLightboxPhoto}
              onUpdateMeta={handleUpdateMeta}
              onDelete={handleDeletePhoto}
              onMove={handleMovePhoto}
            />
          </>
        )}

        <FinalLetterSection />

        <ClosingSection totalPhotos={galleryPhotoCount} />
      </main>

      <Lightbox
        photo={lightboxPhoto}
        photosInScope={lightboxScope}
        onClose={() => setLightboxPhoto(null)}
        onNavigate={setLightboxPhoto}
      />

      <CuratorDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        isCuratorMode={isCuratorMode}
        onToggleCuratorMode={() => setIsCuratorMode((prev) => !prev)}
        photos={photos}
        onUploadToSection={handleUploadToSection}
        onExportJournal={handleExportJournal}
        onImportJournal={handleImportJournal}
        onClearAll={handleClearAll}
      />

      {/* Quiet Toast Feedback */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-md bg-[#0F3D56] text-[#FAF7F2] text-xs font-medium shadow-lg border border-[#FAF7F2]/15"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
