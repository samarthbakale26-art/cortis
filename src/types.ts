export interface Chapter {
  id: string;
  number: number;
  title: string;
  content: string[]; // array of paragraphs for rich layout and highlighting
  estimatedMinutes: number;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  authorBio?: string;
  coverImage: string;
  accentColor: string;
  genre: string;
  subGenres: string[];
  publicationYear: number;
  language: string;
  pageCount: number;
  wordCount: number;
  estimatedReadingTime: string; // e.g. "4 hrs 15 mins"
  description: string;
  whyReadIt: string;
  tags: string[];
  isOfflineAvailable: boolean;
  fileSizeMb: number;
  featured?: boolean;
  trending?: boolean;
  editorPick?: boolean;
  chapters: Chapter[];
  rating?: number;
  quotes?: string[];
}

export interface ReadingProgress {
  bookId: string;
  currentChapterIndex: number;
  scrollPercentage: number; // 0 to 100
  lastReadDate: string; // ISO string
  totalMinutesRead: number;
  isCompleted: boolean;
  completedDate?: string;
}

export interface Bookmark {
  id: string;
  bookId: string;
  chapterIndex: number;
  chapterTitle: string;
  paragraphIndex: number;
  snippet: string;
  note?: string;
  createdAt: string;
}

export interface Highlight {
  id: string;
  bookId: string;
  chapterIndex: number;
  chapterTitle: string;
  paragraphIndex: number;
  text: string;
  color: 'amber' | 'emerald' | 'rose' | 'sky' | 'purple';
  note?: string;
  createdAt: string;
}

export type ShelfType = 'reading' | 'want_to_read' | 'finished';

export interface UserLibraryItem {
  bookId: string;
  shelf: ShelfType;
  addedAt: string;
  isDownloadedOffline: boolean;
  downloadedAt?: string;
  rating?: number;
}

export type ReaderFontFamily = 'serif' | 'sans' | 'display' | 'dyslexia';
export type ReaderTheme = 'light' | 'sepia' | 'dark' | 'midnight';
export type ReaderPageWidth = 'narrow' | 'medium' | 'wide';
export type ReaderLineSpacing = 'compact' | 'comfortable' | 'spacious';
export type ReaderFontSize = 'sm' | 'base' | 'lg' | 'xl' | '2xl';

export interface ReaderSettings {
  fontFamily: ReaderFontFamily;
  fontSize: ReaderFontSize;
  customFontSizePx: number;
  lineSpacing: ReaderLineSpacing;
  theme: ReaderTheme;
  pageWidth: ReaderPageWidth;
  readingMode: 'continuous' | 'paginated';
  textAlign: 'left' | 'justify';
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  joinedDate: string;
  activePersonaId?: string;
  dailyGoalMinutes: number;
  readingStreakDays: number;
  lastActiveDate: string;
}

export interface ReadingSessionLog {
  id: string;
  bookId: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  pagesRead: number;
}
