import bundledJournal from '../data/bundled-journal.json';
import { ChapterId, JournalPhoto, PhotoSlotSection } from '../types/journal';
import { isValidSection } from './photoStorage';

const heroModules = import.meta.glob(
  '../assets/photos/hero/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const beachModules = import.meta.glob(
  '../assets/photos/beach-diaries/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const tfiModules = import.meta.glob(
  '../assets/photos/tfi-celebrations/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, import: 'default' }
) as Record<string, string>;

function probeImageDimensions(
  src: string
): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve({
        width: img.naturalWidth || 1600,
        height: img.naturalHeight || 1066,
      });
    };
    img.onerror = () => resolve({ width: 1600, height: 1066 });
    img.src = src;
  });
}

async function buildPhotosFromModules(
  modules: Record<string, string>,
  section: PhotoSlotSection
): Promise<JournalPhoto[]> {
  const entries = Object.entries(modules).sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB)
  );

  return Promise.all(
    entries.map(async ([filePath, assetUrl], index) => {
      const fileName = filePath.split('/').pop() ?? `${section}-${index + 1}`;
      const dims = await probeImageDimensions(assetUrl);
      return {
        id: `bundled-${section}-${fileName}`,
        section,
        dataUrl: assetUrl,
        fileName,
        width: dims.width,
        height: dims.height,
        caption: '',
        locationNote: '',
        memoryNote: '',
        order: index,
        createdAt: index,
        isBundled: true,
      };
    })
  );
}

export async function loadStaticBundledPhotos(): Promise<JournalPhoto[]> {
  const [heroList, beachList, tfiList] = await Promise.all([
    buildPhotosFromModules(heroModules, 'hero'),
    buildPhotosFromModules(beachModules, ChapterId.BeachDiaries),
    buildPhotosFromModules(tfiModules, ChapterId.TfiCelebrations),
  ]);

  const jsonRaw = (bundledJournal as { photos?: unknown }).photos;
  const jsonPhotos: JournalPhoto[] = Array.isArray(jsonRaw)
    ? jsonRaw
        .filter(
          (item): item is JournalPhoto =>
            typeof item === 'object' &&
            item !== null &&
            typeof (item as JournalPhoto).id === 'string' &&
            typeof (item as JournalPhoto).dataUrl === 'string' &&
            isValidSection((item as JournalPhoto).section)
        )
        .map((item) => ({ ...item, isBundled: true }))
    : [];

  return [...heroList, ...beachList, ...tfiList, ...jsonPhotos];
}
