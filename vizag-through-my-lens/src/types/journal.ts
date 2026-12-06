export enum ChapterId {
  BeachDiaries = 'beach-diaries',
  TfiCelebrations = 'tfi-celebrations',
}

export type PhotoSlotSection = 'hero' | ChapterId;

export interface JournalPhoto {
  id: string;
  section: PhotoSlotSection;
  dataUrl: string;
  fileName: string;
  width: number;
  height: number;
  caption?: string;
  locationNote?: string;
  memoryNote?: string;
  order: number;
  createdAt: number;
  isBundled?: boolean;
}

export interface ChapterDefinition {
  id: ChapterId;
  indexLabel: string;
  navLabel: string;
  title: string;
  subtitle: string;
  description: string;
  promptHint: string;
  highlights?: string[];
  theme: 'coastal' | 'cinema';
}

export const VIZAG_CHAPTERS: ChapterDefinition[] = [
  {
    id: ChapterId.BeachDiaries,
    indexLabel: '01',
    navLabel: 'Beach Diaries',
    title: 'BEACH DIARIES',
    subtitle: 'Where the Waves Tell Stories',
    description:
      'Beaches, coastlines, rolling waves, quiet sunrises, amber sunsets, sea-worn rocks, and peaceful seaside views along Visakhapatnam’s shore.',
    promptHint: 'Upload your Vizag beach, wave, sunrise, sunset, or coastline photographs.',
    theme: 'coastal',
  },
  {
    id: ChapterId.TfiCelebrations,
    indexLabel: '02',
    navLabel: 'TFI Celebrations',
    title: 'TFI CELEBRATIONS',
    subtitle: 'The Cinema Soul of Vizag',
    description:
      'In Visakhapatnam, cinema is never merely entertainment—it is a shared heartbeat, a street-corner festival, and a collective celebration of Telugu film culture.',
    promptHint: 'Upload your photographs of Vizag theatres, signboards, release decorations, and cinema streets.',
    highlights: [
      'Interesting theatre locations & architecture',
      'Hand-painted signboards & movie posters',
      'First-day release decorations',
      'Cinema-related streets & surroundings',
      'Fan celebrations & shared passion',
      'Quiet glimpses of TFI culture',
    ],
    theme: 'cinema',
  },
];
