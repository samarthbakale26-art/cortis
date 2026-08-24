import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  BookOpen, 
  Bookmark, 
  BookmarkCheck, 
  DownloadCloud, 
  Check, 
  Clock, 
  Calendar, 
  Languages, 
  FileText, 
  Quote, 
  Sparkles, 
  Layers, 
  User,
  Share2,
  Trash2
} from 'lucide-react';
import { Book, ShelfType } from '../../types';
import { BOOKS_DATA } from '../../data/booksData';
import { StorageService } from '../../services/storageService';
import { BookCard } from '../BookCard';
import { NavView } from '../Navbar';

interface BookDetailViewProps {
  bookId: string;
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
}

export function BookDetailView({
  bookId,
  onNavigate,
  onOpenBook,
  onOpenDetail
}: BookDetailViewProps) {
  const book = BOOKS_DATA.find(b => b.id === bookId) || BOOKS_DATA[0];

  const [isDownloaded, setIsDownloaded] = useState(() => StorageService.isBookDownloaded(book.id));
  const [isDownloading, setIsDownloading] = useState(false);
  const [shelf, setShelf] = useState<ShelfType | null>(() => {
    const item = StorageService.getLibrary().find(i => i.bookId === book.id);
    return item ? item.shelf : null;
  });
  const [progress, setProgress] = useState(() => StorageService.getProgress(book.id));
  const [copiedNotification, setCopiedNotification] = useState(false);

  useEffect(() => {
    setIsDownloaded(StorageService.isBookDownloaded(book.id));
    const item = StorageService.getLibrary().find(i => i.bookId === book.id);
    setShelf(item ? item.shelf : null);
    setProgress(StorageService.getProgress(book.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [book.id]);

  const handleToggleDownload = () => {
    if (isDownloaded) {
      StorageService.removeOfflineDownload(book.id);
      setIsDownloaded(false);
      window.dispatchEvent(new CustomEvent('folio-library-updated'));
    } else {
      setIsDownloading(true);
      setTimeout(() => {
        StorageService.downloadBookForOffline(book);
        setIsDownloading(false);
        setIsDownloaded(true);
        if (!shelf) setShelf('want_to_read');
        window.dispatchEvent(new CustomEvent('folio-library-updated'));
      }, 700);
    }
  };

  const handleShelfChange = (newShelf: ShelfType) => {
    if (shelf === newShelf) {
      StorageService.removeFromLibrary(book.id);
      setShelf(null);
    } else {
      StorageService.updateShelf(book.id, newShelf);
      setShelf(newShelf);
    }
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  const relatedBooks = BOOKS_DATA.filter(
    b => b.id !== book.id && (b.genre === book.genre || b.tags.some(t => book.tags.includes(t)))
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12 pb-12">
      {/* Back Button */}
      <div className="pt-2 flex items-center justify-between">
        <button
          onClick={() => onNavigate('explore')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#665F54] hover:text-[#1F1C18] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Discovery</span>
        </button>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F0EAE0] hover:bg-[#E5DCD0] text-xs font-semibold text-[#4A443B] transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copiedNotification ? 'Link Copied!' : 'Share'}</span>
        </button>
      </div>

      {/* Main Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Book Cover Visual with 3D Spine effect */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 sm:w-80 aspect-2/3 rounded-2xl overflow-hidden shadow-2xl border border-black/10 group">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Book lighting & spine shadow */}
            <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-black/30 to-transparent pointer-events-none"></div>

            {/* Offline badge overlay */}
            {isDownloaded && (
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-emerald-900/90 text-emerald-100 text-xs font-semibold flex items-center gap-1.5 shadow-lg backdrop-blur-xs">
                <Check className="w-3.5 h-3.5" />
                <span>Downloaded Offline</span>
              </div>
            )}
          </div>
        </div>

        {/* Book Metadata & Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#8B3A2B] text-white">
                {book.genre}
              </span>
              <span className="text-xs font-semibold text-[#736B60] bg-[#EAE2D5] px-2.5 py-1 rounded-md">
                {book.publicationYear > 0 ? book.publicationYear : `${Math.abs(book.publicationYear)} BCE`}
              </span>
            </div>

            <h1 className="font-display-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F1C18] tracking-tight leading-tight">
              {book.title}
            </h1>

            <p className="text-base sm:text-lg text-[#6A6256] font-medium mt-1">
              by <span className="text-[#1F1C18] font-semibold">{book.author}</span>
            </p>
          </div>

          {/* Reading progress banner if in progress */}
          {progress && progress.scrollPercentage > 0 && (
            <div className="p-4 rounded-2xl bg-[#EFE8DC] border border-[#DDD3C3] flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#8B3A2B]">
                  Reading Progress
                </div>
                <div className="text-sm font-semibold text-[#1F1C18]">
                  {progress.scrollPercentage}% Completed &bull; {book.chapters[progress.currentChapterIndex]?.title || 'Chapter 1'}
                </div>
              </div>
              <button
                onClick={() => onOpenBook(book.id)}
                className="px-4 py-2 rounded-xl bg-[#8B3A2B] text-white text-xs font-bold hover:bg-[#733023] shadow-xs"
              >
                Resume
              </button>
            </div>
          )}

          {/* Key Specs Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-center">
              <Clock className="w-4 h-4 text-[#8B3A2B] mx-auto mb-1" />
              <div className="text-xs font-bold text-[#1F1C18]">{book.estimatedReadingTime}</div>
              <div className="text-[10px] text-[#7A7368] uppercase tracking-wider">Read Time</div>
            </div>

            <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-center">
              <FileText className="w-4 h-4 text-[#8B3A2B] mx-auto mb-1" />
              <div className="text-xs font-bold text-[#1F1C18]">{book.pageCount} pages</div>
              <div className="text-[10px] text-[#7A7368] uppercase tracking-wider">Length</div>
            </div>

            <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-center">
              <Languages className="w-4 h-4 text-[#8B3A2B] mx-auto mb-1" />
              <div className="text-xs font-bold text-[#1F1C18]">{book.language}</div>
              <div className="text-[10px] text-[#7A7368] uppercase tracking-wider">Language</div>
            </div>

            <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-center">
              <DownloadCloud className="w-4 h-4 text-[#8B3A2B] mx-auto mb-1" />
              <div className="text-xs font-bold text-[#1F1C18]">{book.fileSizeMb} MB</div>
              <div className="text-[10px] text-[#7A7368] uppercase tracking-wider">Offline File</div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              {/* Read Now Primary */}
              <button
                id="detail-read-now-btn"
                onClick={() => onOpenBook(book.id)}
                className="flex-1 sm:flex-initial px-8 py-3.5 rounded-xl bg-[#8B3A2B] hover:bg-[#733023] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>{progress && progress.scrollPercentage > 0 ? 'Continue Reading' : 'Read Now'}</span>
              </button>

              {/* Download for Offline */}
              <button
                id="detail-download-offline-btn"
                onClick={handleToggleDownload}
                disabled={!book.isOfflineAvailable || isDownloading}
                className={`px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-2 ${
                  isDownloaded
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                    : !book.isOfflineAvailable
                    ? 'bg-[#EAE2D5] text-[#999] opacity-50 cursor-not-allowed border-transparent'
                    : 'bg-[#F2ECE0] text-[#3D372F] hover:bg-[#E7DEC4] border-[#D8CEBC]'
                }`}
              >
                <DownloadCloud className="w-4 h-4" />
                <span>
                  {isDownloading ? 'Saving Offline...' : isDownloaded ? 'Offline Saved (Remove)' : 'Download for Offline'}
                </span>
              </button>
            </div>

            {/* Offline availability note */}
            {!book.isOfflineAvailable ? (
              <p className="text-xs text-amber-800 italic">
                Offline reading unavailable for this title.
              </p>
            ) : (
              <p className="text-xs text-[#7A7368] flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Full offline text and annotations enabled.</span>
              </p>
            )}

            {/* Shelves Selector */}
            <div className="pt-3 border-t border-[#EAE2D5] flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7A7368] mr-2">
                Shelf:
              </span>
              {[
                { id: 'want_to_read', label: 'Want to Read' },
                { id: 'reading', label: 'Currently Reading' },
                { id: 'finished', label: 'Finished' }
              ].map(s => (
                <button
                  key={s.id}
                  onClick={() => handleShelfChange(s.id as ShelfType)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    shelf === s.id
                      ? 'bg-[#2D2A26] text-white shadow-xs'
                      : 'bg-[#F0EAE0] text-[#554E44] hover:bg-[#E5DCD0]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Content Breakdown (PRD Section 17) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-6 border-t border-[#EAE2D5]">
        {/* Left Column: Synopsis & Why Read It */}
        <div className="lg:col-span-7 space-y-8">
          {/* About */}
          <div className="space-y-3">
            <h3 className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
              About the Book
            </h3>
            <p className="text-sm sm:text-base text-[#474138] leading-relaxed font-serif-book">
              {book.description}
            </p>
          </div>

          {/* Why Read It? */}
          <div className="p-6 rounded-2xl bg-[#F4EDE2] border border-[#E0D6C5] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8B3A2B]">
              <Sparkles className="w-4 h-4" />
              <span>Why Read It?</span>
            </div>
            <p className="text-sm text-[#3E3830] leading-relaxed font-serif-book italic">
              "{book.whyReadIt}"
            </p>
          </div>

          {/* Quotes */}
          {book.quotes && book.quotes.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
                Notable Excerpt
              </h4>
              <div className="space-y-3">
                {book.quotes.map((q, i) => (
                  <blockquote key={i} className="p-4 rounded-xl bg-white border-l-4 border-[#8B3A2B] text-xs sm:text-sm text-[#3D372F] italic">
                    "{q}"
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {/* Author Bio */}
          {book.authorBio && (
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E8E1D5] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A7368]">
                <User className="w-3.5 h-3.5 text-[#8B3A2B]" />
                <span>About the Author</span>
              </div>
              <p className="text-xs text-[#5E574D] leading-relaxed">
                {book.authorBio}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Table of Contents & Tags */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#F7F3EB] border border-[#E8E1D5] rounded-2xl p-5 space-y-4">
            <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
              Table of Contents ({book.chapters.length} {book.chapters.length === 1 ? 'Chapter' : 'Chapters'})
            </h3>
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {book.chapters.map((ch, idx) => (
                <div
                  key={ch.id}
                  onClick={() => onOpenBook(book.id)}
                  className="p-3 rounded-xl bg-white border border-[#EAE3D5] hover:border-[#8B3A2B] hover:shadow-xs transition-all cursor-pointer flex items-center justify-between text-xs"
                >
                  <div className="truncate pr-2">
                    <span className="font-bold text-[#1F1C18] block truncate">{ch.title}</span>
                    <span className="text-[10px] text-[#7A7368]">~{ch.estimatedMinutes} min read</span>
                  </div>
                  <BookOpen className="w-3.5 h-3.5 text-[#8B3A2B] shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A7368]">
              Themes & Categories
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {book.tags.map(t => (
                <span key={t} className="px-3 py-1 rounded-lg bg-[#EFE8DC] text-xs font-medium text-[#4D473E]">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Recommendations (PRD Section 31) */}
      {relatedBooks.length > 0 && (
        <div className="pt-10 border-t border-[#EAE2D5] space-y-6">
          <h3 className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
            More Books Like This
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedBooks.map(b => (
              <BookCard
                key={b.id}
                book={b}
                onOpenBook={onOpenBook}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
