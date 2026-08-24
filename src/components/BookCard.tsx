import { useState, MouseEvent, Key } from 'react';
import { 
  BookOpen, 
  Bookmark, 
  BookmarkCheck, 
  DownloadCloud, 
  Check, 
  Clock, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Book, ReadingProgress, ShelfType } from '../types';
import { StorageService } from '../services/storageService';

interface BookCardProps {
  key?: Key | string;
  book: Book;
  progress?: ReadingProgress | null;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
  variant?: 'standard' | 'compact' | 'featured' | 'continue';
}

export function BookCard({
  book,
  progress,
  onOpenBook,
  onOpenDetail,
  variant = 'standard'
}: BookCardProps) {
  const [isDownloaded, setIsDownloaded] = useState(() => StorageService.isBookDownloaded(book.id));
  const [isDownloading, setIsDownloading] = useState(false);
  const [isInLibrary, setIsInLibrary] = useState(() => {
    const lib = StorageService.getLibrary();
    return lib.some(i => i.bookId === book.id);
  });

  const handleToggleDownload = (e: MouseEvent) => {
    e.stopPropagation();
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
        setIsInLibrary(true);
        window.dispatchEvent(new CustomEvent('folio-library-updated'));
      }, 600);
    }
  };

  const handleToggleLibrary = (e: MouseEvent) => {
    e.stopPropagation();
    if (isInLibrary) {
      StorageService.removeFromLibrary(book.id);
      setIsInLibrary(false);
    } else {
      StorageService.addToLibrary(book.id, 'want_to_read');
      setIsInLibrary(true);
    }
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  // Continue Reading horizontal card
  if (variant === 'continue') {
    const percent = progress?.scrollPercentage || 0;
    const currentChapter = book.chapters[progress?.currentChapterIndex || 0]?.title || `Chapter 1`;

    return (
      <div 
        onClick={() => onOpenBook(book.id)}
        className="group relative bg-[#F7F3EB] hover:bg-[#F2ECE0] border border-[#E7DFD2] hover:border-[#D0C4B2] rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer flex flex-col sm:flex-row items-center gap-5"
      >
        {/* Book Cover thumbnail with spine effect */}
        <div className="relative shrink-0 w-24 sm:w-28 aspect-2/3 rounded-lg overflow-hidden shadow-md group-hover:scale-[1.02] transition-transform duration-300">
          <img 
            src={book.coverImage} 
            alt={book.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/40 via-black/10 to-transparent pointer-events-none"></div>
          {isDownloaded && (
            <div className="absolute top-2 right-2 p-1 rounded-full bg-emerald-900/90 text-emerald-200 backdrop-blur-xs text-[10px]" title="Saved for offline reading">
              <Check className="w-3 h-3" />
            </div>
          )}
        </div>

        {/* Content & Progress */}
        <div className="flex-1 w-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#8B3A2B]">
                {book.genre}
              </span>
              <span className="text-xs font-semibold text-[#5A5348] bg-[#EAE2D5] px-2 py-0.5 rounded-full">
                {percent}% read
              </span>
            </div>
            <h3 className="font-display-editorial text-lg sm:text-xl font-bold text-[#1F1C18] line-clamp-1 group-hover:text-[#8B3A2B] transition-colors">
              {book.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#736B60] font-medium mb-3">
              by {book.author}
            </p>
            <p className="text-xs text-[#8A8275] mb-3 line-clamp-1 italic">
              Current: {currentChapter}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-3">
            <div className="w-full bg-[#E5DCD0] rounded-full h-2 overflow-hidden">
              <div 
                className="bg-[#8B3A2B] h-2 rounded-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleDownload}
                  className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border transition-all ${
                    isDownloaded
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-[#ECE5D8] text-[#554E44] hover:bg-[#E3D9C9] border-[#D9CEBC]'
                  }`}
                >
                  <DownloadCloud className="w-3.5 h-3.5" />
                  <span>{isDownloading ? 'Saving...' : isDownloaded ? 'Offline Ready' : 'Download'}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-[#8B3A2B] group-hover:translate-x-1 transition-transform">
                <span>Continue Reading</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard Editorial Grid Card
  return (
    <div 
      className="group relative flex flex-col bg-[#F7F3EB] hover:bg-[#F2ECE0] border border-[#E8E1D5] hover:border-[#D5CABE] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg"
    >
      {/* Clickable Cover Area */}
      <div 
        onClick={() => onOpenDetail(book.id)}
        className="relative aspect-2/3 w-full bg-[#ECE5D8] overflow-hidden cursor-pointer"
      >
        <img 
          src={book.coverImage} 
          alt={book.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Book spine lighting overlay */}
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 via-black/15 to-transparent pointer-events-none"></div>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 pointer-events-none">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-[#1F1C18]/85 text-white backdrop-blur-xs">
            {book.genre}
          </span>
          
          {isDownloaded && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-900/90 text-emerald-200 backdrop-blur-xs">
              <Check className="w-2.5 h-2.5" />
              Offline
            </span>
          )}
        </div>

        {/* Hover Quick Read Button Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 backdrop-blur-[2px]">
          <button
            id={`quick-read-btn-${book.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenBook(book.id);
            }}
            className="w-full max-w-[160px] py-2.5 px-4 rounded-xl bg-white text-[#1F1C18] text-xs font-bold shadow-xl hover:bg-[#8B3A2B] hover:text-white transition-all transform translate-y-2 group-hover:translate-y-0 flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Now</span>
          </button>
        </div>
      </div>

      {/* Book Information */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#7E776C] mb-1">
            <span className="flex items-center gap-1 font-medium">
              <Clock className="w-3 h-3" />
              {book.estimatedReadingTime}
            </span>
            <span>{book.pageCount} pages</span>
          </div>

          <h3 
            onClick={() => onOpenDetail(book.id)}
            className="font-display-editorial text-base sm:text-lg font-bold text-[#1F1C18] line-clamp-1 group-hover:text-[#8B3A2B] transition-colors cursor-pointer"
            title={book.title}
          >
            {book.title}
          </h3>

          <p className="text-xs text-[#736B60] font-medium mb-2.5 line-clamp-1">
            {book.author}
          </p>

          <p className="text-xs text-[#6F675C] line-clamp-2 leading-relaxed mb-3">
            {book.description}
          </p>
        </div>

        {/* Action Row */}
        <div className="pt-2 border-t border-[#ECE3D5] flex items-center justify-between gap-1">
          <button
            id={`bookmark-book-btn-${book.id}`}
            onClick={handleToggleLibrary}
            className={`p-2 rounded-lg text-xs font-medium transition-colors ${
              isInLibrary
                ? 'text-[#8B3A2B] bg-[#EFE6D8]'
                : 'text-[#7D766B] hover:text-[#1F1C18] hover:bg-[#EDE5D8]'
            }`}
            title={isInLibrary ? 'Saved in My Library' : 'Save to Library'}
          >
            {isInLibrary ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>

          <button
            id={`download-offline-btn-${book.id}`}
            onClick={handleToggleDownload}
            disabled={!book.isOfflineAvailable || isDownloading}
            className={`p-2 rounded-lg text-xs font-medium transition-colors ${
              isDownloaded
                ? 'text-emerald-700 bg-emerald-100/70'
                : !book.isOfflineAvailable
                ? 'text-[#AAA] opacity-40 cursor-not-allowed'
                : 'text-[#7D766B] hover:text-[#1F1C18] hover:bg-[#EDE5D8]'
            }`}
            title={
              !book.isOfflineAvailable 
                ? 'Offline reading unavailable' 
                : isDownloaded 
                ? 'Downloaded for offline reading' 
                : 'Download for Offline Reading'
            }
          >
            <DownloadCloud className="w-4 h-4" />
          </button>

          <button
            id={`card-read-btn-${book.id}`}
            onClick={() => onOpenBook(book.id)}
            className="flex-1 ml-1 py-1.5 px-3 rounded-lg bg-[#2D2A26] hover:bg-[#8B3A2B] text-white text-xs font-semibold transition-colors text-center"
          >
            Read
          </button>
        </div>
      </div>
    </div>
  );
}
