import { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  Settings2, 
  ListOrdered, 
  Bookmark, 
  BookmarkCheck, 
  Highlighter, 
  Sun, 
  Moon, 
  Coffee, 
  Maximize2, 
  Minimize2, 
  ChevronLeft, 
  ChevronRight, 
  DownloadCloud, 
  Check, 
  Sparkles, 
  MessageSquare, 
  Trash2, 
  X,
  Type
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  Book, 
  Chapter, 
  ReaderSettings, 
  Bookmark as BookmarkType, 
  Highlight as HighlightType,
  ReaderTheme,
  ReaderFontFamily,
  ReaderLineSpacing,
  ReaderPageWidth
} from '../../types';
import { StorageService } from '../../services/storageService';
import { BOOKS_DATA } from '../../data/booksData';

interface ReaderModalProps {
  book?: Book;
  bookId?: string;
  onClose: () => void;
  isOffline?: boolean;
}

export function ReaderModal({ book: propBook, bookId, onClose, isOffline = false }: ReaderModalProps) {
  const book = propBook || (bookId ? BOOKS_DATA.find(b => b.id === bookId) : null) || BOOKS_DATA[0];
  // Reader state
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [settings, setSettings] = useState<ReaderSettings>(() => StorageService.getReaderSettings());
  const [bookmarks, setBookmarks] = useState<BookmarkType[]>([]);
  const [highlights, setHighlights] = useState<HighlightType[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Drawers
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isChaptersOpen, setIsChaptersOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [activeHighlightColor, setActiveHighlightColor] = useState<'amber' | 'emerald' | 'rose' | 'sky' | 'purple'>('amber');
  const [selectedParagraphIdx, setSelectedParagraphIdx] = useState<number | null>(null);
  const [noteInputText, setNoteInputText] = useState('');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [isBookmarkedCurrent, setIsBookmarkedCurrent] = useState(false);
  const [showCompletionBanner, setShowCompletionBanner] = useState(false);

  const contentContainerRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef<number>(Date.now());

  // Load progress and book state on mount
  useEffect(() => {
    const existingProgress = StorageService.getProgress(book.id);
    if (existingProgress) {
      setCurrentChapterIndex(Math.min(existingProgress.currentChapterIndex, book.chapters.length - 1));
      setScrollProgress(existingProgress.scrollPercentage || 0);
    }

    setBookmarks(StorageService.getBookmarks().filter(b => b.bookId === book.id));
    setHighlights(StorageService.getHighlights().filter(h => h.bookId === book.id));

    // Scroll restoration after render
    const timer = setTimeout(() => {
      if (contentContainerRef.current && existingProgress && existingProgress.scrollPercentage > 0) {
        const targetScroll = (contentContainerRef.current.scrollHeight - contentContainerRef.current.clientHeight) * (existingProgress.scrollPercentage / 100);
        contentContainerRef.current.scrollTop = targetScroll;
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [book.id, book.chapters.length]);

  // Track if current chapter has bookmark
  useEffect(() => {
    const hasBm = bookmarks.some(b => b.bookId === book.id && b.chapterIndex === currentChapterIndex);
    setIsBookmarkedCurrent(hasBm);
  }, [bookmarks, currentChapterIndex, book.id]);

  // Update scroll percentage and track reading progress
  const handleScroll = () => {
    if (!contentContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = contentContainerRef.current;
    const maxScroll = scrollHeight - clientHeight;
    const percent = maxScroll > 0 ? Math.round((scrollTop / maxScroll) * 100) : 0;
    setScrollProgress(percent);

    // Save reading progress throttled
    const minutesElapsed = Math.round((Date.now() - startTimeRef.current) / 60000);
    StorageService.saveProgress(book.id, currentChapterIndex, percent, minutesElapsed > 0 ? 1 : 0);

    if (percent >= 98 && currentChapterIndex === book.chapters.length - 1 && !showCompletionBanner) {
      setShowCompletionBanner(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // confetti fallback
      }
    }
  };

  // Save settings helper
  const updateSettings = (newSettings: Partial<ReaderSettings>) => {
    const updated = StorageService.saveReaderSettings(newSettings);
    setSettings(updated);
  };

  // Bookmark current position
  const handleToggleBookmark = () => {
    const existing = bookmarks.find(b => b.bookId === book.id && b.chapterIndex === currentChapterIndex);
    if (existing) {
      StorageService.removeBookmark(existing.id);
      setBookmarks(prev => prev.filter(b => b.id !== existing.id));
      setIsBookmarkedCurrent(false);
    } else {
      const currentChapter = book.chapters[currentChapterIndex];
      const snippet = currentChapter?.content[0] || 'Chapter ' + (currentChapterIndex + 1);
      const newBm = StorageService.addBookmark({
        bookId: book.id,
        chapterIndex: currentChapterIndex,
        chapterTitle: currentChapter?.title || `Chapter ${currentChapterIndex + 1}`,
        paragraphIndex: 0,
        snippet: snippet.slice(0, 140) + '...',
        note: `Bookmarked at ${scrollProgress}% read`
      });
      setBookmarks(prev => [newBm, ...prev]);
      setIsBookmarkedCurrent(true);
    }
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  // Add highlight to paragraph
  const handleAddHighlight = (paragraphIdx: number, text: string) => {
    const currentChapter = book.chapters[currentChapterIndex];
    const newHl = StorageService.addHighlight({
      bookId: book.id,
      chapterIndex: currentChapterIndex,
      chapterTitle: currentChapter.title,
      paragraphIndex: paragraphIdx,
      text,
      color: activeHighlightColor,
      note: noteInputText.trim() || undefined
    });
    setHighlights(prev => [newHl, ...prev]);
    setSelectedParagraphIdx(null);
    setNoteInputText('');
    setShowNoteModal(false);
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  // Remove highlight
  const handleRemoveHighlight = (id: string) => {
    StorageService.removeHighlight(id);
    setHighlights(prev => prev.filter(h => h.id !== id));
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  // Jump to chapter
  const goToChapter = (index: number) => {
    if (index >= 0 && index < book.chapters.length) {
      setCurrentChapterIndex(index);
      setIsChaptersOpen(false);
      if (contentContainerRef.current) {
        contentContainerRef.current.scrollTop = 0;
      }
      StorageService.saveProgress(book.id, index, 0);
    }
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const currentChapter = book.chapters[currentChapterIndex] || book.chapters[0];

  // Map theme styles
  const themeClasses: Record<ReaderTheme, { container: string; topbar: string; text: string; subtext: string; border: string; highlightHover: string }> = {
    light: {
      container: 'reader-theme-light',
      topbar: 'bg-[#FAF8F5]/95 border-[#EAE3D6] text-[#24211D]',
      text: 'text-[#23201D]',
      subtext: 'text-[#6B6458]',
      border: 'border-[#EAE3D6]',
      highlightHover: 'hover:bg-[#F3ECE0]'
    },
    sepia: {
      container: 'reader-theme-sepia',
      topbar: 'bg-[#F2E7CF]/95 border-[#E2D5BA] text-[#3D3224]',
      text: 'text-[#3E3326]',
      subtext: 'text-[#756653]',
      border: 'border-[#E2D5BA]',
      highlightHover: 'hover:bg-[#EBDDC0]'
    },
    dark: {
      container: 'reader-theme-dark',
      topbar: 'bg-[#1C1C1E]/95 border-[#2E2E33] text-[#E5E2DC]',
      text: 'text-[#E2DFD8]',
      subtext: 'text-[#9A968D]',
      border: 'border-[#2E2E33]',
      highlightHover: 'hover:bg-[#2A2A2E]'
    },
    midnight: {
      container: 'reader-theme-midnight',
      topbar: 'bg-[#0E0E10]/95 border-[#202025] text-[#D8D5CF]',
      text: 'text-[#CBC8C2]',
      subtext: 'text-[#828079]',
      border: 'border-[#202025]',
      highlightHover: 'hover:bg-[#1A1A1E]'
    }
  };

  const currentTheme = themeClasses[settings.theme] || themeClasses.light;

  // Font family classes
  const fontClasses: Record<ReaderFontFamily, string> = {
    serif: 'font-serif-book',
    sans: 'font-sans-ui',
    display: 'font-display-editorial',
    dyslexia: 'font-readable-dyslexia'
  };

  // Line spacing classes
  const lineSpacingClasses: Record<ReaderLineSpacing, string> = {
    compact: 'leading-relaxed space-y-4',
    comfortable: 'leading-[1.8] space-y-6',
    spacious: 'leading-[2.1] space-y-8'
  };

  // Page width classes
  const widthClasses: Record<ReaderPageWidth, string> = {
    narrow: 'max-w-xl',
    medium: 'max-w-2xl',
    wide: 'max-w-4xl'
  };

  // Font size mapping in pixels
  const fontSizePx = settings.customFontSizePx || (
    settings.fontSize === 'sm' ? 16 :
    settings.fontSize === 'base' ? 18 :
    settings.fontSize === 'lg' ? 21 :
    settings.fontSize === 'xl' ? 24 : 28
  );

  return (
    <div className={`fixed inset-0 z-50 flex flex-col ${currentTheme.container} select-text overflow-hidden`}>
      {/* Top Reading Bar */}
      <header className={`shrink-0 h-14 sm:h-16 px-3 sm:px-6 flex items-center justify-between border-b ${currentTheme.topbar} backdrop-blur-md z-20`}>
        {/* Left: Back button & Book title */}
        <div className="flex items-center gap-2 sm:gap-4 truncate mr-2">
          <button
            id="reader-back-btn"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
            aria-label="Back to library"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Close Reader</span>
          </button>

          <div className="border-l border-current/20 pl-2 sm:pl-3 truncate">
            <h2 className="text-xs sm:text-sm font-bold truncate">
              {book.title}
            </h2>
            <p className={`text-[10px] sm:text-xs truncate ${currentTheme.subtext}`}>
              {currentChapter.title}
            </p>
          </div>
        </div>

        {/* Center: Progress % (Desktop) */}
        <div className="hidden md:flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-black/5 dark:bg-white/10">
          <span>{scrollProgress}% complete</span>
          <span className="opacity-40">&bull;</span>
          <span>Chapter {currentChapterIndex + 1} of {book.chapters.length}</span>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Bookmark Button */}
          <button
            id="reader-bookmark-btn"
            onClick={handleToggleBookmark}
            className={`p-2 rounded-xl text-xs font-medium transition-all ${
              isBookmarkedCurrent
                ? 'bg-[#8B3A2B] text-white shadow-xs'
                : 'hover:bg-black/5 dark:hover:bg-white/10'
            }`}
            title={isBookmarkedCurrent ? 'Remove Bookmark' : 'Bookmark this chapter'}
          >
            {isBookmarkedCurrent ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>

          {/* Chapters Drawer */}
          <button
            id="reader-chapters-btn"
            onClick={() => {
              setIsChaptersOpen(!isChaptersOpen);
              setIsSettingsOpen(false);
              setIsNotesOpen(false);
            }}
            className={`p-2 rounded-xl text-xs font-medium transition-all ${
              isChaptersOpen ? 'bg-black/10 dark:bg-white/20' : 'hover:bg-black/5 dark:hover:bg-white/10'
            }`}
            title="Table of Contents"
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          {/* Highlights & Notes */}
          <button
            id="reader-notes-btn"
            onClick={() => {
              setIsNotesOpen(!isNotesOpen);
              setIsSettingsOpen(false);
              setIsChaptersOpen(false);
            }}
            className={`relative p-2 rounded-xl text-xs font-medium transition-all ${
              isNotesOpen ? 'bg-black/10 dark:bg-white/20' : 'hover:bg-black/5 dark:hover:bg-white/10'
            }`}
            title="My Highlights & Notes"
          >
            <Highlighter className="w-4 h-4" />
            {highlights.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#8B3A2B]"></span>
            )}
          </button>

          {/* Reader Settings */}
          <button
            id="reader-settings-toggle-btn"
            onClick={() => {
              setIsSettingsOpen(!isSettingsOpen);
              setIsChaptersOpen(false);
              setIsNotesOpen(false);
            }}
            className={`p-2 rounded-xl text-xs font-medium transition-all ${
              isSettingsOpen ? 'bg-black/10 dark:bg-white/20' : 'hover:bg-black/5 dark:hover:bg-white/10'
            }`}
            title="Reading Typography & Theme Settings"
          >
            <Settings2 className="w-4 h-4" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors hidden sm:block"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Thin Progress bar along top edge */}
      <div className="w-full bg-black/10 dark:bg-white/10 h-0.5 z-20">
        <div 
          className="bg-[#8B3A2B] h-0.5 transition-all duration-200"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* Main Reader Canvas & Drawers Wrapper */}
      <div className="relative flex-1 flex overflow-hidden">
        {/* Main Readable Content Area */}
        <div 
          ref={contentContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 sm:py-16 scroll-smooth"
        >
          <article className={`mx-auto ${widthClasses[settings.pageWidth]} ${fontClasses[settings.fontFamily]}`}>
            {/* Chapter Header */}
            <div className="text-center mb-10 pb-6 border-b border-current/15">
              <span className={`text-xs uppercase tracking-widest font-semibold ${currentTheme.subtext}`}>
                {book.title} &bull; Chapter {currentChapterIndex + 1}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 mb-3 tracking-tight">
                {currentChapter.title}
              </h1>
              <p className={`text-xs ${currentTheme.subtext}`}>
                Estimated reading time: ~{currentChapter.estimatedMinutes} minutes
              </p>
            </div>

            {/* Paragraphs with Drop-Cap on first paragraph */}
            <div 
              className={`${lineSpacingClasses[settings.lineSpacing]} ${settings.textAlign === 'justify' ? 'text-justify' : 'text-left'}`}
              style={{ fontSize: `${fontSizePx}px` }}
            >
              {currentChapter.content.map((paragraph, pIdx) => {
                const paragraphHighlights = highlights.filter(
                  h => h.chapterIndex === currentChapterIndex && h.paragraphIndex === pIdx
                );
                const isSelected = selectedParagraphIdx === pIdx;
                const isFirst = pIdx === 0;

                const colorBgMap = {
                  amber: 'bg-amber-200/50 dark:bg-amber-500/25 border-b-2 border-amber-400',
                  emerald: 'bg-emerald-200/50 dark:bg-emerald-500/25 border-b-2 border-emerald-400',
                  rose: 'bg-rose-200/50 dark:bg-rose-500/25 border-b-2 border-rose-400',
                  sky: 'bg-sky-200/50 dark:bg-sky-500/25 border-b-2 border-sky-400',
                  purple: 'bg-purple-200/50 dark:bg-purple-500/25 border-b-2 border-purple-400'
                };

                return (
                  <div key={pIdx} className="group relative">
                    <p
                      onClick={() => setSelectedParagraphIdx(isSelected ? null : pIdx)}
                      className={`transition-colors rounded-lg p-2 -mx-2 cursor-pointer ${
                        paragraphHighlights.length > 0 
                          ? colorBgMap[paragraphHighlights[0].color]
                          : currentTheme.highlightHover
                      } ${isFirst ? 'reader-drop-cap' : ''}`}
                    >
                      {paragraph}
                    </p>

                    {/* Quick Highlight Toolbar on Click */}
                    {isSelected && (
                      <div className="my-2 p-2.5 rounded-xl bg-[#282522] text-white shadow-xl flex flex-wrap items-center gap-2 z-30 animate-in fade-in-50 zoom-in-95">
                        <span className="text-[11px] font-bold text-[#ABA295] pr-1">Highlight:</span>
                        {(['amber', 'emerald', 'rose', 'sky', 'purple'] as const).map(c => (
                          <button
                            key={c}
                            onClick={() => {
                              setActiveHighlightColor(c);
                              handleAddHighlight(pIdx, paragraph);
                            }}
                            className={`w-5 h-5 rounded-full transition-transform hover:scale-125 ${
                              c === 'amber' ? 'bg-amber-400' :
                              c === 'emerald' ? 'bg-emerald-400' :
                              c === 'rose' ? 'bg-rose-400' :
                              c === 'sky' ? 'bg-sky-400' : 'bg-purple-400'
                            }`}
                            title={`Highlight in ${c}`}
                          />
                        ))}

                        <div className="h-4 w-px bg-white/20 mx-1"></div>

                        <button
                          onClick={() => setShowNoteModal(true)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Add Note</span>
                        </button>

                        <button
                          onClick={() => setSelectedParagraphIdx(null)}
                          className="p-1 rounded hover:bg-white/10 text-[#ABA295] hover:text-white ml-auto"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {/* Display notes attached to this paragraph */}
                    {paragraphHighlights.filter(h => h.note).map(h => (
                      <div key={h.id} className="mt-1 mb-2 ml-4 p-2 rounded-lg bg-black/5 dark:bg-white/5 border-l-2 border-[#8B3A2B] text-xs italic flex items-center justify-between">
                        <span>"{h.note}"</span>
                        <button
                          onClick={() => handleRemoveHighlight(h.id)}
                          className="p-1 text-red-500 hover:text-red-700"
                          title="Delete note"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>

            {/* Bottom Chapter Navigation Controls */}
            <div className="mt-16 pt-8 border-t border-current/15 flex items-center justify-between gap-4">
              <button
                id="reader-prev-chapter-btn"
                disabled={currentChapterIndex === 0}
                onClick={() => goToChapter(currentChapterIndex - 1)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                  currentChapterIndex === 0
                    ? 'opacity-30 cursor-not-allowed border-current/10'
                    : `${currentTheme.border} hover:bg-black/5 dark:hover:bg-white/10`
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Chapter</span>
              </button>

              <span className={`text-xs ${currentTheme.subtext} font-medium`}>
                Chapter {currentChapterIndex + 1} of {book.chapters.length}
              </span>

              <button
                id="reader-next-chapter-btn"
                disabled={currentChapterIndex >= book.chapters.length - 1}
                onClick={() => goToChapter(currentChapterIndex + 1)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                  currentChapterIndex >= book.chapters.length - 1
                    ? 'opacity-30 cursor-not-allowed border-current/10'
                    : 'bg-[#8B3A2B] text-white border-transparent hover:bg-[#733023]'
                }`}
              >
                <span>Next Chapter</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Completion Banner if finished */}
            {showCompletionBanner && (
              <div className="mt-10 p-6 rounded-2xl bg-[#EBE4D5] dark:bg-[#252528] border border-[#D5CABB] dark:border-[#383840] text-center space-y-3 animate-in fade-in-50">
                <div className="w-12 h-12 rounded-full bg-emerald-700 text-white flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display-editorial text-xl font-bold">
                  Congratulations! You finished {book.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E675B] dark:text-[#A8A49C] max-w-md mx-auto">
                  Your reading progress is 100% and this book has been marked as finished in your personal library.
                </p>
                <div className="pt-2 flex items-center justify-center gap-3">
                  <button
                    onClick={onClose}
                    className="px-5 py-2 rounded-xl bg-[#2D2A26] dark:bg-white dark:text-black text-white text-xs font-bold shadow-md hover:bg-[#8B3A2B] transition-colors"
                  >
                    Return to Library
                  </button>
                </div>
              </div>
            )}
          </article>
        </div>

        {/* Chapters Drawer */}
        {isChaptersOpen && (
          <aside className={`w-80 border-l ${currentTheme.border} ${currentTheme.topbar} p-4 sm:p-6 overflow-y-auto z-30 shadow-2xl animate-in slide-in-from-right-4`}>
            <div className="flex items-center justify-between pb-4 border-b border-current/10 mb-4">
              <h3 className="font-bold text-sm tracking-wide uppercase">Table of Contents</h3>
              <button onClick={() => setIsChaptersOpen(false)} className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              {book.chapters.map((ch, idx) => {
                const isCurrent = idx === currentChapterIndex;
                return (
                  <button
                    key={ch.id}
                    onClick={() => goToChapter(idx)}
                    className={`w-full text-left p-3 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${
                      isCurrent
                        ? 'bg-[#8B3A2B] text-white shadow-xs font-bold'
                        : 'hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <div className="truncate">{ch.title}</div>
                      <div className={`text-[10px] ${isCurrent ? 'text-white/80' : currentTheme.subtext}`}>
                        ~{ch.estimatedMinutes} min read
                      </div>
                    </div>
                    {isCurrent && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Highlights & Notes Drawer */}
        {isNotesOpen && (
          <aside className={`w-80 sm:w-96 border-l ${currentTheme.border} ${currentTheme.topbar} p-4 sm:p-6 overflow-y-auto z-30 shadow-2xl animate-in slide-in-from-right-4`}>
            <div className="flex items-center justify-between pb-4 border-b border-current/10 mb-4">
              <div>
                <h3 className="font-bold text-sm tracking-wide uppercase">Highlights & Notes</h3>
                <p className={`text-[11px] ${currentTheme.subtext}`}>{highlights.length} saved in this book</p>
              </div>
              <button onClick={() => setIsNotesOpen(false)} className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>

            {highlights.length === 0 ? (
              <div className="py-12 text-center text-xs opacity-60">
                <Highlighter className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p>No highlights yet.</p>
                <p className="mt-1 text-[11px]">Click any paragraph while reading to highlight passages and attach notes.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {highlights.map(hl => (
                  <div 
                    key={hl.id} 
                    className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-current/10 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A2B]">
                        {hl.chapterTitle}
                      </span>
                      <button
                        onClick={() => handleRemoveHighlight(hl.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                        title="Delete highlight"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="italic font-serif-book leading-relaxed">
                      "{hl.text}"
                    </p>
                    {hl.note && (
                      <p className="font-sans font-medium text-[11px] p-2 rounded-lg bg-black/5 dark:bg-white/10 text-current">
                        Note: {hl.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </aside>
        )}

        {/* Reader Settings Drawer */}
        {isSettingsOpen && (
          <aside className={`w-80 sm:w-96 border-l ${currentTheme.border} ${currentTheme.topbar} p-5 sm:p-6 overflow-y-auto z-30 shadow-2xl animate-in slide-in-from-right-4 space-y-6`}>
            <div className="flex items-center justify-between pb-4 border-b border-current/10">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-[#8B3A2B]" />
                <h3 className="font-bold text-sm tracking-wide uppercase">Reading Controls</h3>
              </div>
              <button onClick={() => setIsSettingsOpen(false)} className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Theme Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">Theme Palette</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'light', label: 'Day Ivory', bg: 'bg-[#FAF8F5]', text: 'text-[#23201D]', border: 'border-[#DDD5C5]' },
                  { id: 'sepia', label: 'Warm Sepia', bg: 'bg-[#F4EAD4]', text: 'text-[#3E3326]', border: 'border-[#E2D5BA]' },
                  { id: 'dark', label: 'Charcoal Dark', bg: 'bg-[#1E1E1E]', text: 'text-[#E2DFD8]', border: 'border-[#333]' },
                  { id: 'midnight', label: 'Midnight OLED', bg: 'bg-[#121214]', text: 'text-[#CBC8C2]', border: 'border-[#222]' }
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => updateSettings({ theme: t.id as ReaderTheme })}
                    className={`p-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${t.bg} ${t.text} ${
                      settings.theme === t.id ? 'ring-2 ring-[#8B3A2B] font-bold shadow-xs' : t.border
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full border border-current"></span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Typography Font Family */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">Typography</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'serif', label: 'Newsreader Serif', font: 'font-serif-book' },
                  { id: 'sans', label: 'Modern Sans', font: 'font-sans-ui' },
                  { id: 'display', label: 'Lora Display', font: 'font-display-editorial' },
                  { id: 'dyslexia', label: 'Dyslexia Friendly', font: 'font-readable-dyslexia' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => updateSettings({ fontFamily: f.id as ReaderFontFamily })}
                    className={`p-2.5 rounded-xl border border-current/15 text-xs text-left transition-all ${f.font} ${
                      settings.fontFamily === f.id ? 'bg-[#8B3A2B] text-white font-bold shadow-xs' : 'hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size Adjuster */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                <span>Font Size</span>
                <span className="font-mono">{fontSizePx}px</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateSettings({ customFontSizePx: Math.max(14, fontSizePx - 2) })}
                  className="w-10 h-10 rounded-xl border border-current/20 flex items-center justify-center text-sm font-bold hover:bg-black/5 dark:hover:bg-white/10"
                >
                  A-
                </button>
                <input
                  type="range"
                  min="14"
                  max="32"
                  step="1"
                  value={fontSizePx}
                  onChange={(e) => updateSettings({ customFontSizePx: Number(e.target.value) })}
                  className="flex-1 accent-[#8B3A2B] cursor-pointer"
                />
                <button
                  onClick={() => updateSettings({ customFontSizePx: Math.min(32, fontSizePx + 2) })}
                  className="w-10 h-10 rounded-xl border border-current/20 flex items-center justify-center text-base font-bold hover:bg-black/5 dark:hover:bg-white/10"
                >
                  A+
                </button>
              </div>
            </div>

            {/* Line Spacing */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">Line Spacing</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'compact', label: 'Compact' },
                  { id: 'comfortable', label: 'Comfortable' },
                  { id: 'spacious', label: 'Spacious' }
                ].map(l => (
                  <button
                    key={l.id}
                    onClick={() => updateSettings({ lineSpacing: l.id as ReaderLineSpacing })}
                    className={`py-2 px-2 rounded-xl border border-current/15 text-xs font-medium text-center transition-all ${
                      settings.lineSpacing === l.id ? 'bg-[#8B3A2B] text-white font-bold' : 'hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reading Width */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">Page Width</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'narrow', label: 'Narrow' },
                  { id: 'medium', label: 'Medium' },
                  { id: 'wide', label: 'Wide' }
                ].map(w => (
                  <button
                    key={w.id}
                    onClick={() => updateSettings({ pageWidth: w.id as ReaderPageWidth })}
                    className={`py-2 px-2 rounded-xl border border-current/15 text-xs font-medium text-center transition-all ${
                      settings.pageWidth === w.id ? 'bg-[#8B3A2B] text-white font-bold' : 'hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Text Alignment */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">Text Alignment</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => updateSettings({ textAlign: 'left' })}
                  className={`py-2 px-3 rounded-xl border border-current/15 text-xs font-medium text-center transition-all ${
                    settings.textAlign === 'left' ? 'bg-[#8B3A2B] text-white font-bold' : 'hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  Left Aligned
                </button>
                <button
                  onClick={() => updateSettings({ textAlign: 'justify' })}
                  className={`py-2 px-3 rounded-xl border border-current/15 text-xs font-medium text-center transition-all ${
                    settings.textAlign === 'justify' ? 'bg-[#8B3A2B] text-white font-bold' : 'hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  Justified
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Note Modal */}
      {showNoteModal && selectedParagraphIdx !== null && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#FAF8F5] text-[#24211D] rounded-2xl p-6 shadow-2xl border border-[#E5DFD5] space-y-4 animate-in zoom-in-95">
            <h3 className="font-bold text-base">Add Note to Passage</h3>
            <p className="text-xs text-[#736B60] italic line-clamp-2">
              "{currentChapter.content[selectedParagraphIdx]}"
            </p>
            <textarea
              value={noteInputText}
              onChange={(e) => setNoteInputText(e.target.value)}
              placeholder="Type your notes, study thoughts, or analysis here..."
              rows={4}
              className="w-full p-3 rounded-xl border border-[#DDD3C3] bg-white text-xs text-[#24211D] focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]"
              autoFocus
            />
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  setShowNoteModal(false);
                  setNoteInputText('');
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#666] hover:bg-[#EAE2D5]"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAddHighlight(selectedParagraphIdx, currentChapter.content[selectedParagraphIdx])}
                className="px-5 py-2 rounded-xl bg-[#8B3A2B] hover:bg-[#733023] text-white text-xs font-bold shadow-md"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
