import { useState, useEffect } from 'react';
import { 
  Library, 
  BookOpen, 
  Bookmark, 
  BookmarkCheck, 
  Highlighter, 
  DownloadCloud, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  ArrowRight,
  Sparkles,
  Search
} from 'lucide-react';
import { Book, Bookmark as BookmarkType, Highlight as HighlightType, UserLibraryItem, ReadingProgress } from '../../types';
import { BOOKS_DATA } from '../../data/booksData';
import { StorageService } from '../../services/storageService';
import { BookCard } from '../BookCard';
import { NavView } from '../Navbar';

interface MyLibraryViewProps {
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
}

type LibraryTab = 'reading' | 'want_to_read' | 'finished' | 'offline' | 'bookmarks' | 'highlights';

export const MyLibraryView = ({
  onNavigate,
  onOpenBook,
  onOpenDetail
}: MyLibraryViewProps) => {
  const [activeTab, setActiveTab] = useState<LibraryTab>('reading');
  const [libraryItems, setLibraryItems] = useState<UserLibraryItem[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkType[]>([]);
  const [highlights, setHighlights] = useState<HighlightType[]>([]);
  const [allProgress, setAllProgress] = useState<Record<string, ReadingProgress>>({});
  const [filterQuery, setFilterQuery] = useState('');

  const refreshData = () => {
    setLibraryItems(StorageService.getLibrary());
    setBookmarks(StorageService.getBookmarks());
    setHighlights(StorageService.getHighlights());
    setAllProgress(StorageService.getAllProgress());
  };

  useEffect(() => {
    refreshData();
    window.addEventListener('folio-library-updated', refreshData);
    return () => window.removeEventListener('folio-library-updated', refreshData);
  }, []);

  const getBooksForShelf = (shelf: 'reading' | 'want_to_read' | 'finished') => {
    const bookIds = libraryItems.filter(i => i.shelf === shelf).map(i => i.bookId);
    return BOOKS_DATA.filter(b => bookIds.includes(b.id));
  };

  const getOfflineBooks = () => {
    return StorageService.getOfflineDownloadedBooks();
  };

  const currentReadingBooks = getBooksForShelf('reading');
  const wantToReadBooks = getBooksForShelf('want_to_read');
  const finishedBooks = getBooksForShelf('finished');
  const offlineBooks = getOfflineBooks();

  const handleRemoveBookmark = (id: string) => {
    StorageService.removeBookmark(id);
    refreshData();
  };

  const handleRemoveHighlight = (id: string) => {
    StorageService.removeHighlight(id);
    refreshData();
  };

  const tabs: { id: LibraryTab; label: string; count: number }[] = [
    { id: 'reading', label: 'Currently Reading', count: currentReadingBooks.length },
    { id: 'want_to_read', label: 'Want to Read', count: wantToReadBooks.length },
    { id: 'finished', label: 'Finished', count: finishedBooks.length },
    { id: 'offline', label: 'Offline Downloaded', count: offlineBooks.length },
    { id: 'bookmarks', label: 'Bookmarks', count: bookmarks.length },
    { id: 'highlights', label: 'Highlights & Notes', count: highlights.length },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
      {/* Header */}
      <div className="space-y-2 pt-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
          Personal Bookshelf
        </span>
        <h1 className="font-display-editorial text-3xl sm:text-4xl font-bold text-[#1F1C18]">
          My Library
        </h1>
        <p className="text-sm text-[#696256] max-w-2xl">
          Your personal reading universe. Track your active stories, organize future reading lists, and revisit treasured bookmarks and highlights.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#ECE4D8] no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            id={`library-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-[#8B3A2B] text-white shadow-xs'
                : 'bg-[#F2ECE0] text-[#554E43] hover:bg-[#EAE2D4]'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
              activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-[#DDD3C2] text-[#4A443A]'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Shelf Views: Reading, Want to Read, Finished, Offline */}
      {(activeTab === 'reading' || activeTab === 'want_to_read' || activeTab === 'finished' || activeTab === 'offline') && (
        <div>
          {(() => {
            const booksToDisplay = 
              activeTab === 'reading' ? currentReadingBooks :
              activeTab === 'want_to_read' ? wantToReadBooks :
              activeTab === 'finished' ? finishedBooks : offlineBooks;

            if (booksToDisplay.length === 0) {
              return (
                <div className="py-20 text-center space-y-4 bg-[#F7F3EB] rounded-3xl border border-[#E7DFD2] p-8 max-w-2xl mx-auto">
                  <div className="w-14 h-14 rounded-full bg-[#EAE2D5] text-[#7A7368] flex items-center justify-center mx-auto">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="font-display-editorial text-xl font-bold text-[#1F1C18]">
                    {activeTab === 'reading' ? 'No books currently in progress' :
                     activeTab === 'want_to_read' ? 'Your "Want to Read" shelf is empty' :
                     activeTab === 'finished' ? 'No finished books yet' : 'No offline books downloaded'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#736B60] max-w-sm mx-auto leading-relaxed">
                    {activeTab === 'offline' 
                      ? 'Download eligible books to read without an internet connection anywhere.' 
                      : 'Explore our curated public domain catalog and build your timeless collection.'}
                  </p>
                  <button
                    onClick={() => onNavigate('explore')}
                    className="px-5 py-2.5 rounded-xl bg-[#8B3A2B] hover:bg-[#733023] text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    Find Books to Read
                  </button>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {booksToDisplay.map(book => (
                  <BookCard
                    key={book.id}
                    book={book}
                    progress={allProgress[book.id]}
                    onOpenBook={onOpenBook}
                    onOpenDetail={onOpenDetail}
                  />
                ))}
              </div>
            );
          })()}
        </div>
      )}

      {/* Bookmarks Tab */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarks.length === 0 ? (
            <div className="py-20 text-center space-y-3 bg-[#F7F3EB] rounded-3xl border border-[#E7DFD2]">
              <Bookmark className="w-10 h-10 text-[#8C8477] mx-auto opacity-50" />
              <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
                No Bookmarks Saved
              </h3>
              <p className="text-xs text-[#7A7366] max-w-sm mx-auto">
                While reading in the reader, tap the bookmark ribbon to save your exact chapter location.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookmarks.map(bm => {
                const book = BOOKS_DATA.find(b => b.id === bm.bookId);
                return (
                  <div
                    key={bm.id}
                    className="p-5 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] hover:border-[#D0C4B4] transition-all space-y-3 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A2B]">
                          {book?.title || 'Unknown Title'}
                        </span>
                        <button
                          onClick={() => handleRemoveBookmark(bm.id)}
                          className="text-[#999] hover:text-red-600 p-1"
                          title="Remove bookmark"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <h4 className="font-display-editorial text-base font-bold text-[#1F1C18]">
                        {bm.chapterTitle}
                      </h4>

                      <p className="text-xs text-[#635D54] italic line-clamp-2 mt-1">
                        "{bm.snippet}"
                      </p>

                      {bm.note && (
                        <p className="text-xs font-semibold text-[#4A443B] bg-[#EAE2D5] p-2 rounded-lg mt-2">
                          Note: {bm.note}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-[#EAE2D5] flex items-center justify-between">
                      <span className="text-[10px] text-[#8C8477]">
                        Saved {new Date(bm.createdAt).toLocaleDateString()}
                      </span>
                      <button
                        onClick={() => onOpenBook(bm.bookId)}
                        className="px-3 py-1.5 rounded-lg bg-[#2D2A26] text-white text-xs font-semibold hover:bg-[#8B3A2B] transition-colors"
                      >
                        Jump to Bookmark
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Highlights & Notes Tab */}
      {activeTab === 'highlights' && (
        <div className="space-y-4">
          {highlights.length === 0 ? (
            <div className="py-20 text-center space-y-3 bg-[#F7F3EB] rounded-3xl border border-[#E7DFD2]">
              <Highlighter className="w-10 h-10 text-[#8C8477] mx-auto opacity-50" />
              <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
                No Highlights or Notes Yet
              </h3>
              <p className="text-xs text-[#7A7366] max-w-sm mx-auto">
                Select passages in the reader to highlight profound phrases and attach study annotations.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {highlights.map(hl => {
                const book = BOOKS_DATA.find(b => b.id === hl.bookId);
                const colorBorder = {
                  amber: 'border-amber-400 bg-amber-50/70',
                  emerald: 'border-emerald-400 bg-emerald-50/70',
                  rose: 'border-rose-400 bg-rose-50/70',
                  sky: 'border-sky-400 bg-sky-50/70',
                  purple: 'border-purple-400 bg-purple-50/70'
                }[hl.color] || 'border-[#8B3A2B] bg-[#F7F3EB]';

                return (
                  <div
                    key={hl.id}
                    className={`p-5 rounded-2xl border-l-4 border ${colorBorder} space-y-3 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A2B]">
                          {book?.title} &bull; {hl.chapterTitle}
                        </span>
                        <button
                          onClick={() => handleRemoveHighlight(hl.id)}
                          className="text-[#999] hover:text-red-600 p-1"
                          title="Remove highlight"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="font-serif-book text-sm text-[#23201D] italic leading-relaxed">
                        "{hl.text}"
                      </p>

                      {hl.note && (
                        <div className="mt-2.5 p-2.5 rounded-lg bg-black/5 text-xs text-[#3E3830]">
                          <span className="font-bold text-[10px] uppercase block text-[#8B3A2B]">Note:</span>
                          {hl.note}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-black/5 text-[10px] text-[#7A7368]">
                      <span>Saved {new Date(hl.createdAt).toLocaleDateString()}</span>
                      <button
                        onClick={() => onOpenBook(hl.bookId)}
                        className="font-bold text-[#8B3A2B] hover:underline"
                      >
                        Open in Reader &rarr;
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
