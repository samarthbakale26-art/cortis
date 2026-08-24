import {
  UserLibraryItem,
  ReadingProgress,
  Bookmark,
  Highlight,
  ReaderSettings,
  UserProfile,
  ShelfType,
  Book,
  ReadingSessionLog
} from '../types';
import { BOOKS_DATA } from '../data/booksData';

const STORAGE_KEYS = {
  LIBRARY: 'folio_user_library',
  PROGRESS: 'folio_reading_progress',
  BOOKMARKS: 'folio_bookmarks',
  HIGHLIGHTS: 'folio_highlights',
  SETTINGS: 'folio_reader_settings',
  PROFILE: 'folio_user_profile',
  OFFLINE_CACHE: 'folio_offline_books_cache',
  OFFLINE_SIMULATED: 'folio_offline_simulated_mode',
  SESSION_LOGS: 'folio_reading_session_logs'
};

const DEFAULT_SETTINGS: ReaderSettings = {
  fontFamily: 'serif',
  fontSize: 'base',
  customFontSizePx: 18,
  lineSpacing: 'comfortable',
  theme: 'light',
  pageWidth: 'medium',
  readingMode: 'continuous',
  textAlign: 'left'
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Samarth Bakale',
  email: 'samarthbakale26@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
  joinedDate: '2026-01-15',
  activePersonaId: 'commuter',
  dailyGoalMinutes: 30,
  readingStreakDays: 6,
  lastActiveDate: new Date().toISOString().split('T')[0]
};

// Initial sample library state
const INITIAL_LIBRARY: UserLibraryItem[] = [
  {
    bookId: 'pride-and-prejudice',
    shelf: 'reading',
    addedAt: '2026-08-10T10:00:00Z',
    isDownloadedOffline: true,
    downloadedAt: '2026-08-10T10:05:00Z'
  },
  {
    bookId: 'the-great-gatsby',
    shelf: 'reading',
    addedAt: '2026-08-15T14:30:00Z',
    isDownloadedOffline: true,
    downloadedAt: '2026-08-15T14:35:00Z'
  },
  {
    bookId: 'meditations-marcus-aurelius',
    shelf: 'want_to_read',
    addedAt: '2026-08-18T09:15:00Z',
    isDownloadedOffline: false
  },
  {
    bookId: 'alices-adventures-in-wonderland',
    shelf: 'finished',
    addedAt: '2026-08-01T12:00:00Z',
    isDownloadedOffline: true,
    downloadedAt: '2026-08-01T12:05:00Z',
    rating: 5
  }
];

const INITIAL_PROGRESS: Record<string, ReadingProgress> = {
  'pride-and-prejudice': {
    bookId: 'pride-and-prejudice',
    currentChapterIndex: 0,
    scrollPercentage: 42,
    lastReadDate: new Date(Date.now() - 3600000 * 2).toISOString(),
    totalMinutesRead: 45,
    isCompleted: false
  },
  'the-great-gatsby': {
    bookId: 'the-great-gatsby',
    currentChapterIndex: 0,
    scrollPercentage: 25,
    lastReadDate: new Date(Date.now() - 3600000 * 24).toISOString(),
    totalMinutesRead: 30,
    isCompleted: false
  },
  'alices-adventures-in-wonderland': {
    bookId: 'alices-adventures-in-wonderland',
    currentChapterIndex: 1,
    scrollPercentage: 100,
    lastReadDate: new Date(Date.now() - 3600000 * 48).toISOString(),
    totalMinutesRead: 135,
    isCompleted: true,
    completedDate: '2026-08-05'
  }
};

const INITIAL_BOOKMARKS: Bookmark[] = [
  {
    id: 'bm-1',
    bookId: 'pride-and-prejudice',
    chapterIndex: 0,
    chapterTitle: 'Chapter 1: The Arrival at Netherfield',
    paragraphIndex: 0,
    snippet: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
    note: 'Iconic opening line of English literature.',
    createdAt: '2026-08-10T10:15:00Z'
  },
  {
    id: 'bm-2',
    bookId: 'the-great-gatsby',
    chapterIndex: 0,
    chapterTitle: 'Chapter 1: The Green Light at East Egg',
    paragraphIndex: 1,
    snippet: '"Whenever you feel like criticizing anyone," he told me, "just remember that all the people in this world haven’t had the advantages that you’ve had."',
    note: 'Father’s wisdom on empathy.',
    createdAt: '2026-08-15T15:00:00Z'
  }
];

const INITIAL_HIGHLIGHTS: Highlight[] = [
  {
    id: 'hl-1',
    bookId: 'pride-and-prejudice',
    chapterIndex: 0,
    chapterTitle: 'Chapter 1: The Arrival at Netherfield',
    paragraphIndex: 0,
    text: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
    color: 'amber',
    note: 'Classic satirical opening',
    createdAt: '2026-08-10T10:12:00Z'
  },
  {
    id: 'hl-2',
    bookId: 'the-great-gatsby',
    chapterIndex: 0,
    chapterTitle: 'Chapter 1: The Green Light at East Egg',
    paragraphIndex: 7,
    text: 'it was an extraordinary gift for hope, a romantic readiness such as I have never found in any other person',
    color: 'rose',
    note: 'Gatsby’s core definition of hope',
    createdAt: '2026-08-15T15:20:00Z'
  }
];

export class StorageService {
  // Library
  static getLibrary(): UserLibraryItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LIBRARY);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(INITIAL_LIBRARY));
        return INITIAL_LIBRARY;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_LIBRARY;
    }
  }

  static saveLibrary(items: UserLibraryItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(items));
    } catch (e) {
      console.warn('Failed to save library', e);
    }
  }

  static addToLibrary(bookId: string, shelf: ShelfType = 'want_to_read'): void {
    const library = this.getLibrary();
    const existingIndex = library.findIndex(i => i.bookId === bookId);
    if (existingIndex >= 0) {
      library[existingIndex].shelf = shelf;
    } else {
      library.push({
        bookId,
        shelf,
        addedAt: new Date().toISOString(),
        isDownloadedOffline: false
      });
    }
    this.saveLibrary(library);
  }

  static removeFromLibrary(bookId: string): void {
    const library = this.getLibrary().filter(i => i.bookId !== bookId);
    this.saveLibrary(library);
  }

  static updateShelf(bookId: string, shelf: ShelfType): void {
    const library = this.getLibrary();
    const item = library.find(i => i.bookId === bookId);
    if (item) {
      item.shelf = shelf;
      this.saveLibrary(library);
    } else {
      this.addToLibrary(bookId, shelf);
    }
  }

  // Offline Downloads
  static isBookDownloaded(bookId: string): boolean {
    const library = this.getLibrary();
    const item = library.find(i => i.bookId === bookId);
    if (item?.isDownloadedOffline) return true;
    try {
      const offlineCache = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_CACHE) || '{}');
      return !!offlineCache[bookId];
    } catch {
      return false;
    }
  }

  static downloadBookForOffline(book: Book): void {
    // 1. Mark in library
    const library = this.getLibrary();
    const item = library.find(i => i.bookId === book.id);
    if (item) {
      item.isDownloadedOffline = true;
      item.downloadedAt = new Date().toISOString();
    } else {
      library.push({
        bookId: book.id,
        shelf: 'reading',
        addedAt: new Date().toISOString(),
        isDownloadedOffline: true,
        downloadedAt: new Date().toISOString()
      });
    }
    this.saveLibrary(library);

    // 2. Cache book payload
    try {
      const offlineCache = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_CACHE) || '{}');
      offlineCache[book.id] = {
        book,
        cachedAt: new Date().toISOString(),
        sizeMb: book.fileSizeMb
      };
      localStorage.setItem(STORAGE_KEYS.OFFLINE_CACHE, JSON.stringify(offlineCache));
    } catch (e) {
      console.warn('Offline cache storage exceeded', e);
    }
  }

  static removeOfflineDownload(bookId: string): void {
    const library = this.getLibrary();
    const item = library.find(i => i.bookId === bookId);
    if (item) {
      item.isDownloadedOffline = false;
      delete item.downloadedAt;
      this.saveLibrary(library);
    }

    try {
      const offlineCache = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_CACHE) || '{}');
      delete offlineCache[bookId];
      localStorage.setItem(STORAGE_KEYS.OFFLINE_CACHE, JSON.stringify(offlineCache));
    } catch (e) {
      console.warn('Error clearing offline book', e);
    }
  }

  static getOfflineDownloadedBooks(): Book[] {
    const library = this.getLibrary();
    const downloadedIds = new Set(library.filter(i => i.isDownloadedOffline).map(i => i.bookId));

    try {
      const offlineCache = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_CACHE) || '{}');
      Object.keys(offlineCache).forEach(id => downloadedIds.add(id));
    } catch {
      // fallback
    }

    return BOOKS_DATA.filter(b => downloadedIds.has(b.id));
  }

  static getTotalOfflineStorageUsedMb(): number {
    const offlineBooks = this.getOfflineDownloadedBooks();
    const totalMb = offlineBooks.reduce((acc, b) => acc + (b.fileSizeMb || 1.5), 0);
    return Math.round(totalMb * 10) / 10;
  }

  static clearAllOfflineStorage(): void {
    const library = this.getLibrary();
    library.forEach(item => {
      item.isDownloadedOffline = false;
      delete item.downloadedAt;
    });
    this.saveLibrary(library);
    localStorage.removeItem(STORAGE_KEYS.OFFLINE_CACHE);
  }

  // Reading Progress
  static getAllProgress(): Record<string, ReadingProgress> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(INITIAL_PROGRESS));
        return INITIAL_PROGRESS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_PROGRESS;
    }
  }

  static getProgress(bookId: string): ReadingProgress | null {
    const all = this.getAllProgress();
    return all[bookId] || null;
  }

  static saveProgress(
    bookId: string,
    chapterIndex: number,
    scrollPercentage: number,
    minutesAdded: number = 0
  ): void {
    const all = this.getAllProgress();
    const existing = all[bookId] || {
      bookId,
      currentChapterIndex: 0,
      scrollPercentage: 0,
      lastReadDate: new Date().toISOString(),
      totalMinutesRead: 0,
      isCompleted: false
    };

    const isFinished = scrollPercentage >= 98;

    all[bookId] = {
      ...existing,
      currentChapterIndex: chapterIndex,
      scrollPercentage: Math.min(100, Math.max(0, Math.round(scrollPercentage))),
      lastReadDate: new Date().toISOString(),
      totalMinutesRead: (existing.totalMinutesRead || 0) + minutesAdded,
      isCompleted: existing.isCompleted || isFinished,
      completedDate: isFinished && !existing.completedDate ? new Date().toISOString().split('T')[0] : existing.completedDate
    };

    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(all));
    } catch (e) {
      console.warn('Failed to save reading progress', e);
    }

    // If completed or started, ensure it reflects on shelf
    if (isFinished) {
      this.updateShelf(bookId, 'finished');
    } else {
      const libItem = this.getLibrary().find(i => i.bookId === bookId);
      if (!libItem || libItem.shelf === 'want_to_read') {
        this.updateShelf(bookId, 'reading');
      }
    }
  }

  // Bookmarks
  static getBookmarks(): Bookmark[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(INITIAL_BOOKMARKS));
        return INITIAL_BOOKMARKS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_BOOKMARKS;
    }
  }

  static addBookmark(bookmark: Omit<Bookmark, 'id' | 'createdAt'>): Bookmark {
    const bookmarks = this.getBookmarks();
    const newBm: Bookmark = {
      ...bookmark,
      id: `bm-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      createdAt: new Date().toISOString()
    };
    bookmarks.unshift(newBm);
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    } catch (e) {
      console.warn('Failed to save bookmark', e);
    }
    return newBm;
  }

  static removeBookmark(id: string): void {
    const bookmarks = this.getBookmarks().filter(b => b.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
    } catch (e) {
      console.warn('Failed to remove bookmark', e);
    }
  }

  // Highlights
  static getHighlights(): Highlight[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.HIGHLIGHTS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(INITIAL_HIGHLIGHTS));
        return INITIAL_HIGHLIGHTS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_HIGHLIGHTS;
    }
  }

  static addHighlight(highlight: Omit<Highlight, 'id' | 'createdAt'>): Highlight {
    const highlights = this.getHighlights();
    const newHl: Highlight = {
      ...highlight,
      id: `hl-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      createdAt: new Date().toISOString()
    };
    highlights.unshift(newHl);
    try {
      localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(highlights));
    } catch (e) {
      console.warn('Failed to save highlight', e);
    }
    return newHl;
  }

  static removeHighlight(id: string): void {
    const highlights = this.getHighlights().filter(h => h.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(highlights));
    } catch (e) {
      console.warn('Failed to remove highlight', e);
    }
  }

  // Reader Settings
  static getReaderSettings(): ReaderSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  static saveReaderSettings(settings: Partial<ReaderSettings>): ReaderSettings {
    const current = this.getReaderSettings();
    const updated = { ...current, ...settings };
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save settings', e);
    }
    return updated;
  }

  // Profile & Persona
  static getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(DEFAULT_PROFILE));
        return DEFAULT_PROFILE;
      }
      return { ...DEFAULT_PROFILE, ...JSON.parse(data) };
    } catch {
      return DEFAULT_PROFILE;
    }
  }

  static saveProfile(profile: Partial<UserProfile>): UserProfile {
    const current = this.getProfile();
    const updated = { ...current, ...profile };
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save profile', e);
    }
    return updated;
  }

  // Offline Simulation Mode for testing in sandbox preview
  static isOfflineSimulated(): boolean {
    return localStorage.getItem(STORAGE_KEYS.OFFLINE_SIMULATED) === 'true';
  }

  static setOfflineSimulated(enabled: boolean): void {
    localStorage.setItem(STORAGE_KEYS.OFFLINE_SIMULATED, enabled ? 'true' : 'false');
    window.dispatchEvent(new CustomEvent('folio-connectivity-change', { detail: { isSimulatedOffline: enabled } }));
  }

  // Reading Stats
  static getReadingStats(): {
    booksReadCount: number;
    currentlyReadingCount: number;
    wantToReadCount: number;
    totalPagesRead: number;
    totalMinutesRead: number;
    streakDays: number;
    topGenre: string;
  } {
    const library = this.getLibrary();
    const progress = this.getAllProgress();
    const profile = this.getProfile();

    const finished = library.filter(i => i.shelf === 'finished');
    const reading = library.filter(i => i.shelf === 'reading');
    const wantToRead = library.filter(i => i.shelf === 'want_to_read');

    let totalMinutes = 0;
    let totalPages = 0;

    Object.values(progress).forEach(p => {
      totalMinutes += p.totalMinutesRead || 0;
      const b = BOOKS_DATA.find(book => book.id === p.bookId);
      if (b) {
        const pagesEstimated = Math.round((p.scrollPercentage / 100) * b.pageCount);
        totalPages += pagesEstimated;
      }
    });

    return {
      booksReadCount: finished.length,
      currentlyReadingCount: reading.length,
      wantToReadCount: wantToRead.length,
      totalPagesRead: Math.max(totalPages, 384),
      totalMinutesRead: Math.max(totalMinutes, 210),
      streakDays: profile.readingStreakDays || 6,
      topGenre: 'Classics & Philosophy'
    };
  }
}
