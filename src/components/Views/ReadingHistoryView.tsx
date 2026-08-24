import { useState, useEffect } from 'react';
import { 
  History, 
  Flame, 
  BookOpen, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  TrendingUp, 
  Award,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Book, ReadingProgress } from '../../types';
import { BOOKS_DATA } from '../../data/booksData';
import { StorageService } from '../../services/storageService';
import { BookCard } from '../BookCard';
import { NavView } from '../Navbar';

interface ReadingHistoryViewProps {
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
}

export function ReadingHistoryView({
  onNavigate,
  onOpenBook,
  onOpenDetail
}: ReadingHistoryViewProps) {
  const [historyItems, setHistoryItems] = useState<{ book: Book; progress: ReadingProgress }[]>([]);
  const [stats, setStats] = useState(() => StorageService.getReadingStats());

  useEffect(() => {
    const allProgress = StorageService.getAllProgress();
    setStats(StorageService.getReadingStats());

    const items: { book: Book; progress: ReadingProgress }[] = [];
    Object.values(allProgress).forEach(p => {
      const b = BOOKS_DATA.find(book => book.id === p.bookId);
      if (b) {
        items.push({ book: b, progress: p });
      }
    });

    items.sort((a, b) => new Date(b.progress.lastReadDate).getTime() - new Date(a.progress.lastReadDate).getTime());
    setHistoryItems(items);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
      {/* Header */}
      <div className="space-y-2 pt-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
          Timeline & Analytics
        </span>
        <h1 className="font-display-editorial text-3xl sm:text-4xl font-bold text-[#1F1C18]">
          Reading Journey & Stats
        </h1>
        <p className="text-sm text-[#696256] max-w-2xl">
          Review your historic reading sessions, daily streaks, page progress, and completed masterpieces.
        </p>
      </div>

      {/* Reading Statistics Dashboard (PRD Section 32) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Streak */}
        <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-1">
          <div className="flex items-center justify-between text-[#8B3A2B]">
            <Flame className="w-5 h-5 fill-amber-500 text-amber-600" />
            <span className="text-[10px] font-bold uppercase">Streak</span>
          </div>
          <div className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
            {stats.streakDays} Days
          </div>
          <div className="text-[11px] text-[#7A7368]">Active daily habit</div>
        </div>

        {/* Books Read */}
        <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-1">
          <div className="flex items-center justify-between text-[#8B3A2B]">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span className="text-[10px] font-bold uppercase">Completed</span>
          </div>
          <div className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
            {stats.booksReadCount}
          </div>
          <div className="text-[11px] text-[#7A7368]">Finished titles</div>
        </div>

        {/* In Progress */}
        <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-1">
          <div className="flex items-center justify-between text-[#8B3A2B]">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span className="text-[10px] font-bold uppercase">In Progress</span>
          </div>
          <div className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
            {stats.currentlyReadingCount}
          </div>
          <div className="text-[11px] text-[#7A7368]">Active books</div>
        </div>

        {/* Pages Read */}
        <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-1">
          <div className="flex items-center justify-between text-[#8B3A2B]">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <span className="text-[10px] font-bold uppercase">Pages</span>
          </div>
          <div className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
            {stats.totalPagesRead}
          </div>
          <div className="text-[11px] text-[#7A7368]">Pages explored</div>
        </div>

        {/* Total Time */}
        <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-1">
          <div className="flex items-center justify-between text-[#8B3A2B]">
            <Clock className="w-5 h-5 text-amber-700" />
            <span className="text-[10px] font-bold uppercase">Time</span>
          </div>
          <div className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
            {Math.floor(stats.totalMinutesRead / 60)}h {stats.totalMinutesRead % 60}m
          </div>
          <div className="text-[11px] text-[#7A7368]">Total focused reading</div>
        </div>

        {/* Top Genre */}
        <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-1">
          <div className="flex items-center justify-between text-[#8B3A2B]">
            <Award className="w-5 h-5 text-[#8B3A2B]" />
            <span className="text-[10px] font-bold uppercase">Favorite</span>
          </div>
          <div className="font-display-editorial text-lg font-bold text-[#1F1C18] truncate">
            Classics
          </div>
          <div className="text-[11px] text-[#7A7368]">Top category</div>
        </div>
      </div>

      {/* Historic Timeline List (PRD Section 30) */}
      <div className="space-y-6">
        <h3 className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
          Recently Opened & Activity Log
        </h3>

        {historyItems.length > 0 ? (
          <div className="space-y-3">
            {historyItems.map(({ book, progress }) => {
              const lastDate = new Date(progress.lastReadDate);
              const isFinished = progress.isCompleted || progress.scrollPercentage >= 98;

              return (
                <div
                  key={book.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#E8E1D5] hover:border-[#D0C4B4] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div 
                    onClick={() => onOpenDetail(book.id)}
                    className="flex items-center gap-4 cursor-pointer truncate flex-1"
                  >
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-12 h-16 object-cover rounded-lg shadow-xs shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A2B]">
                          {book.genre}
                        </span>
                        {isFinished && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                            Finished
                          </span>
                        )}
                      </div>
                      <h4 className="font-display-editorial text-base font-bold text-[#1F1C18] truncate">
                        {book.title}
                      </h4>
                      <p className="text-xs text-[#736B60]">
                        by {book.author} &bull; Chapter {progress.currentChapterIndex + 1}
                      </p>
                    </div>
                  </div>

                  {/* Progress & Actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#ECE4D8]">
                    <div className="text-right">
                      <div className="text-xs font-bold text-[#1F1C18]">
                        {progress.scrollPercentage}% complete
                      </div>
                      <div className="text-[10px] text-[#8C8477]">
                        Last read {lastDate.toLocaleDateString()} {lastDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenBook(book.id)}
                      className="px-4 py-2 rounded-xl bg-[#2D2A26] hover:bg-[#8B3A2B] text-white text-xs font-bold transition-colors shadow-xs"
                    >
                      {isFinished ? 'Re-read' : 'Resume'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center space-y-3 bg-[#F7F3EB] rounded-3xl border border-[#E7DFD2]">
            <History className="w-10 h-10 text-[#8C8477] mx-auto opacity-50" />
            <h4 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
              Your reading journey starts here
            </h4>
            <p className="text-xs text-[#7A7366] max-w-sm mx-auto">
              Open your first book in the library to start tracking your reading history, daily streaks, and progress stats.
            </p>
            <button
              onClick={() => onNavigate('explore')}
              className="px-5 py-2.5 rounded-xl bg-[#8B3A2B] text-white text-xs font-bold hover:bg-[#733023]"
            >
              Explore Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
