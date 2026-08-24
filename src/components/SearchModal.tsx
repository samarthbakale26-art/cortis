import { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, Clock, Check, ArrowRight, Tag, Bookmark } from 'lucide-react';
import { Book } from '../types';
import { BOOKS_DATA } from '../data/booksData';
import { StorageService } from '../services/storageService';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
}

const POPULAR_SEARCH_TAGS = [
  'Jane Austen',
  'Philosophy',
  'Gothic',
  'Stoicism',
  'Jazz Age',
  'Mystery',
  'Sci-Fi',
  'Short Reads'
];

export function SearchModal({
  isOpen,
  onClose,
  onOpenBook,
  onOpenDetail
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Book[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      setResults([]);
      return;
    }

    const filtered = BOOKS_DATA.filter(book => {
      const matchTitle = book.title.toLowerCase().includes(trimmed);
      const matchAuthor = book.author.toLowerCase().includes(trimmed);
      const matchGenre = book.genre.toLowerCase().includes(trimmed);
      const matchSubGenres = book.subGenres.some(sg => sg.toLowerCase().includes(trimmed));
      const matchTags = book.tags.some(t => t.toLowerCase().includes(trimmed));
      const matchDesc = book.description.toLowerCase().includes(trimmed);
      const matchQuotes = book.quotes?.some(q => q.toLowerCase().includes(trimmed));

      return matchTitle || matchAuthor || matchGenre || matchSubGenres || matchTags || matchDesc || matchQuotes;
    });

    setResults(filtered);
  }, [query]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 md:p-12 overflow-y-auto">
      <div className="w-full max-w-3xl bg-[#FAF8F5] rounded-2xl shadow-2xl border border-[#E3DBD0] overflow-hidden animate-in fade-in-50 zoom-in-95 mt-4 sm:mt-10">
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-[#ECE5DA] flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-[#8B3A2B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, genre, quote or topic..."
            className="flex-1 text-sm sm:text-base bg-transparent text-[#23201D] placeholder-[#948D80] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-lg text-[#948D80] hover:text-[#23201D] hover:bg-[#F2ECE0]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#666] hover:bg-[#F2ECE0]"
          >
            Esc
          </button>
        </div>

        {/* Quick Tag Recommendations when query is empty */}
        {!query && (
          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A8275] mb-3">
                Suggested Topics & Authors
              </h4>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCH_TAGS.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F0EAE0] hover:bg-[#E6DEC4] text-xs font-medium text-[#4A443B] transition-colors"
                  >
                    <Tag className="w-3 h-3 text-[#8B3A2B]" />
                    <span>{tag}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A8275] mb-3">
                Popular in Library
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BOOKS_DATA.slice(0, 4).map(b => (
                  <div
                    key={b.id}
                    onClick={() => {
                      onOpenDetail(b.id);
                      onClose();
                    }}
                    className="p-3 rounded-xl bg-white border border-[#ECE5DA] hover:border-[#8B3A2B] hover:shadow-xs transition-all cursor-pointer flex items-center gap-3"
                  >
                    <img
                      src={b.coverImage}
                      alt={b.title}
                      className="w-12 h-16 object-cover rounded-md shadow-xs"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate">
                      <h5 className="font-display-editorial text-sm font-bold text-[#1F1C18] truncate">
                        {b.title}
                      </h5>
                      <p className="text-xs text-[#736B60] truncate">{b.author}</p>
                      <span className="text-[10px] font-semibold text-[#8B3A2B]">{b.genre}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Results List */}
        {query && (
          <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 divide-y divide-[#ECE5DA]">
            {results.length > 0 ? (
              <div className="space-y-4">
                <div className="text-xs text-[#7A7368] font-medium pb-2">
                  Found {results.length} {results.length === 1 ? 'book' : 'books'} matching "{query}"
                </div>

                {results.map(book => {
                  const isDownloaded = StorageService.isBookDownloaded(book.id);
                  return (
                    <div
                      key={book.id}
                      className="pt-4 first:pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                    >
                      <div 
                        onClick={() => {
                          onOpenDetail(book.id);
                          onClose();
                        }}
                        className="flex items-center gap-4 cursor-pointer flex-1"
                      >
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          className="w-14 h-20 object-cover rounded-lg shadow-sm group-hover:scale-105 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A2B]">
                              {book.genre}
                            </span>
                            {isDownloaded && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-semibold bg-emerald-100 px-1.5 py-0.2 rounded">
                                <Check className="w-2.5 h-2.5" />
                                Offline Ready
                              </span>
                            )}
                          </div>
                          <h4 className="font-display-editorial text-base font-bold text-[#1F1C18] group-hover:text-[#8B3A2B] transition-colors">
                            {book.title}
                          </h4>
                          <p className="text-xs text-[#736B60] font-medium mb-1">
                            by {book.author} &bull; {book.pageCount} pages
                          </p>
                          <p className="text-xs text-[#8A8275] line-clamp-1 italic max-w-md">
                            "{book.description}"
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => {
                            onOpenDetail(book.id);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-lg border border-[#DDD3C3] text-xs font-semibold text-[#4A443B] hover:bg-[#F2ECE0]"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => {
                            onOpenBook(book.id);
                            onClose();
                          }}
                          className="px-4 py-1.5 rounded-lg bg-[#8B3A2B] hover:bg-[#733023] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Read</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#EFE8DC] text-[#7A7368] flex items-center justify-center mx-auto">
                  <Search className="w-5 h-5" />
                </div>
                <h4 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
                  No books found
                </h4>
                <p className="text-xs sm:text-sm text-[#736B60] max-w-sm mx-auto">
                  Try searching for another title, author, or genre like "Jane Austen", "Gatsby", or "Philosophy".
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setQuery('')}
                    className="px-4 py-2 rounded-xl bg-[#2D2A26] text-white text-xs font-bold hover:bg-[#8B3A2B] transition-colors"
                  >
                    Clear Search
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
