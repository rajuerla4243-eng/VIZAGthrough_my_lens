import { ChapterId, JournalPhoto, PhotoSlotSection } from '../types/journal';

const DB_NAME = 'vizag-through-my-lens-db';
const DB_VERSION = 1;
const STORE_NAME = 'photos';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('section', 'section', { unique: false });
        store.createIndex('order', 'order', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Could not open photo archive'));
  });
}

export async function loadAllPhotos(): Promise<JournalPhoto[]> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.getAll();
      request.onsuccess = () => {
        const items = (request.result as JournalPhoto[]) ?? [];
        items.sort((a, b) => a.order - b.order || a.createdAt - b.createdAt);
        resolve(items);
      };
      request.onerror = () => reject(request.error);
    });
  } catch {
    return [];
  }
}

export async function savePhoto(photo: JournalPhoto): Promise<void> {
  const db = await openDatabase();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.put(photo);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

export async function saveMultiplePhotos(photos: JournalPhoto[]): Promise<void> {
  if (photos.length === 0) return;
  const db = await openDatabase();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    photos.forEach((photo) => store.put(photo));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deletePhotoById(id: string): Promise<void> {
  const db = await openDatabase();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

export async function clearAllPhotos(): Promise<void> {
  const db = await openDatabase();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.clear();
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

export function readImageFile(file: File): Promise<{
  dataUrl: string;
  width: number;
  height: number;
  fileName: string;
}> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error(`${file.name} is not an image file.`));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onload = () => {
        resolve({
          dataUrl,
          width: img.naturalWidth || 1600,
          height: img.naturalHeight || 1066,
          fileName: file.name,
        });
      };
      img.onerror = () => reject(new Error(`Could not read dimensions of ${file.name}.`));
      img.src = dataUrl;
    };
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

export function createJournalPhoto(
  section: PhotoSlotSection,
  parsed: { dataUrl: string; width: number; height: number; fileName: string },
  order: number
): JournalPhoto {
  return {
    id: `${section}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    section,
    dataUrl: parsed.dataUrl,
    fileName: parsed.fileName,
    width: parsed.width,
    height: parsed.height,
    caption: '',
    locationNote: '',
    memoryNote: '',
    order,
    createdAt: Date.now(),
  };
}

export function isValidSection(value: string): value is PhotoSlotSection {
  return (
    value === 'hero' ||
    value === ChapterId.BeachDiaries ||
    value === ChapterId.TfiCelebrations
  );
}
