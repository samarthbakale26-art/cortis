import { useState, useEffect } from 'react';
import { 
  Compass, 
  Library, 
  DownloadCloud, 
  Sparkles, 
  Flame, 
  ArrowRight, 
  Check, 
  Quote, 
  BookOpen, 
  Wifi, 
  WifiOff, 
  Layers,
  Clock,
  Award
} from 'lucide-react';
import { Book, ReadingProgress } from '../../types';
import { BOOKS_DATA } from '../../data/booksData';
import { GENRES_DATA } from '../../data/genresData';
import { PERSONAS_DATA } from '../../data/personasData';
import { StorageService } from '../../services/storageService';
import { BookCard } from '../BookCard';
import { NavView } from '../Navbar';

interface HomeViewProps {
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
  isOffline: boolean;
}

export function HomeView({
  onNavigate,
  onOpenBook,
  onOpenDetail,
  isOffline
}: HomeViewProps) {
  const [continueBooks, setContinueBooks] = useState<{ book: Book; progress: ReadingProgress }[]>([]);
  const [allProgress, setAllProgress] = useState<Record<string, ReadingProgress>>({});
  const [stats, setStats] = useState(() => StorageService.getReadingStats());

  useEffect(() => {
    const update = () => {
      const progressMap = StorageService.getAllProgress();
      setAllProgress(progressMap);
      setStats(StorageService.getReadingStats());

      const ongoing: { book: Book; progress: ReadingProgress }[] = [];
      Object.values(progressMap).forEach(p => {
        if (!p.isCompleted && p.scrollPercentage > 0) {
          const b = BOOKS_DATA.find(book => book.id === p.bookId);
          if (b) {
            ongoing.push({ book: b, progress: p });
          }
        }
      });
      setContinueBooks(ongoing);
    };

    update();
    window.addEventListener('folio-library-updated', update);
    return () => window.removeEventListener('folio-library-updated', update);
  }, []);

  const featuredBook = BOOKS_DATA.find(b => b.id === 'pride-and-prejudice') || BOOKS_DATA[0];
  const editorPicks = BOOKS_DATA.filter(b => b.editorPick).slice(0, 4);
  const trendingBooks = BOOKS_DATA.filter(b => b.trending).slice(0, 4);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden pt-6 sm:pt-12 pb-12 sm:pb-16 bg-[#F4EFE6] border-b border-[#E5DDD0] -mt-4 sm:-mt-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DFC8] border border-[#D5CABB] text-xs font-semibold text-[#5B5244] tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#8B3A2B]" />
              <span>A sanctuary for timeless reading</span>
            </div>

            <h1 className="font-display-editorial text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1F1C18] leading-[1.12]">
              A library that travels with you.
            </h1>

            <p className="text-base sm:text-lg text-[#5E574E] leading-relaxed max-w-xl font-serif-book">
              Discover profound stories, organize personal shelves, and read wherever life takes you — with effortless offline reading across all your devices.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                id="hero-explore-btn"
                onClick={() => onNavigate('explore')}
                className="px-6 py-3.5 rounded-xl bg-[#8B3A2B] hover:bg-[#733023] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 group"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Books</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-library-btn"
                onClick={() => onNavigate('library')}
                className="px-6 py-3.5 rounded-xl bg-[#EBE3D3] hover:bg-[#DFD6C4] text-[#2C2721] text-sm font-semibold border border-[#D4C9B6] transition-colors flex items-center gap-2"
              >
                <Library className="w-4 h-4 text-[#8B3A2B]" />
                <span>My Library</span>
              </button>

              <button
                id="hero-offline-btn"
                onClick={() => onNavigate('offline')}
                className="px-4 py-3.5 rounded-xl bg-transparent hover:bg-[#EAE1D1] text-[#635B4E] text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5"
              >
                <DownloadCloud className="w-4 h-4 text-emerald-700" />
                <span>Offline Access</span>
              </button>
            </div>

            {/* Quick stats ribbon */}
            <div className="pt-6 border-t border-[#DFD6C7] grid grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <div className="font-display-editorial text-xl sm:text-2xl font-bold text-[#1F1C18]">
                  100%
                </div>
                <div className="text-xs text-[#7A7366] font-medium">Free & Public Domain</div>
              </div>
              <div>
                <div className="font-display-editorial text-xl sm:text-2xl font-bold text-[#1F1C18]">
                  Zero Ads
                </div>
                <div className="text-xs text-[#7A7366] font-medium">Distraction-Free</div>
              </div>
              <div>
                <div className="font-display-editorial text-xl sm:text-2xl font-bold text-[#1F1C18]">
                  Offline
                </div>
                <div className="text-xs text-[#7A7366] font-medium">Read Anywhere</div>
              </div>
            </div>
          </div>

          {/* Right Featured Hero Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm group">
              {/* Decorative backdrop shadow card */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#8B3A2B]/20 via-[#B45309]/15 to-transparent blur-md"></div>

              <div className="relative bg-[#FAF8F5] border border-[#E0D7C9] rounded-2xl p-5 shadow-xl space-y-4">
                <div className="flex items-center justify-between text-xs text-[#7A7366]">
                  <span className="font-bold tracking-wider uppercase text-[#8B3A2B]">Book of the Week</span>
                  <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-amber-600" /> Editor's Choice</span>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="w-24 sm:w-28 aspect-2/3 shrink-0 rounded-lg overflow-hidden shadow-md">
                    <img 
                      src={featuredBook.coverImage} 
                      alt={featuredBook.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="font-display-editorial text-lg sm:text-xl font-bold text-[#1F1C18] line-clamp-1">
                      {featuredBook.title}
                    </h3>
                    <p className="text-xs text-[#6B6458] font-medium mb-2">by {featuredBook.author}</p>
                    <p className="text-xs text-[#7A7366] line-clamp-2 leading-relaxed italic">
                      "{featuredBook.whyReadIt}"
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-[#554E44]">
                      <Clock className="w-3.5 h-3.5 text-[#8B3A2B]" />
                      <span>{featuredBook.estimatedReadingTime}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#EAE2D3] flex items-center justify-between gap-3">
                  <button
                    onClick={() => onOpenDetail(featuredBook.id)}
                    className="flex-1 py-2 px-3 rounded-lg border border-[#DDD3C3] text-xs font-semibold text-[#4A443B] hover:bg-[#F2ECE0] text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onOpenBook(featuredBook.id)}
                    className="flex-1 py-2 px-3 rounded-lg bg-[#8B3A2B] hover:bg-[#733023] text-white text-xs font-bold text-center shadow-xs"
                  >
                    Read Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continue Reading Section (PRD Section 11) */}
      {continueBooks.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
                Resume Journey
              </span>
              <h2 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
                Continue Reading
              </h2>
            </div>
            <button
              onClick={() => onNavigate('library')}
              className="text-xs font-bold text-[#8B3A2B] hover:underline flex items-center gap-1"
            >
              <span>View Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {continueBooks.slice(0, 2).map(({ book, progress }) => (
              <BookCard
                key={book.id}
                book={book}
                progress={progress}
                onOpenBook={onOpenBook}
                onOpenDetail={onOpenDetail}
                variant="continue"
              />
            ))}
          </div>
        </section>
      )}

      {/* Editor's Curated Picks (PRD Section 12) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
              Handpicked by Curators
            </span>
            <h2 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
              Editor's Selection
            </h2>
          </div>
          <button
            onClick={() => onNavigate('explore', 'editor-picks')}
            className="text-xs font-bold text-[#8B3A2B] hover:underline flex items-center gap-1"
          >
            <span>See All ({BOOKS_DATA.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {editorPicks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              progress={allProgress[book.id]}
              onOpenBook={onOpenBook}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </section>

      {/* Offline Feature Callout Card (PRD Section 8, 24) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-[#2D2A26] text-[#F3EFEA] rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden relative shadow-xl">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-[#8B3A2B]/20 blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                <DownloadCloud className="w-3.5 h-3.5" />
                <span>Core Feature: Read Anywhere</span>
              </div>
              <h2 className="font-display-editorial text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                No signal? No problem. Read completely offline.
              </h2>
              <p className="text-sm sm:text-base text-[#BFB7AA] leading-relaxed max-w-xl font-serif-book">
                Save any eligible title directly to your browser storage with a single tap. Whether on a subway commute, high-altitude flight, or quiet countryside retreat, your digital library never stops.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('offline')}
                  className="px-5 py-2.5 rounded-xl bg-white text-[#1F1C18] text-xs sm:text-sm font-bold hover:bg-[#EAE2D5] transition-colors flex items-center gap-2"
                >
                  <DownloadCloud className="w-4 h-4 text-[#8B3A2B]" />
                  <span>Open Offline Library</span>
                </button>
                <button
                  onClick={() => onNavigate('explore', 'offline')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Browse Offline-Ready Books
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#3B3731] border border-[#4F4A42] rounded-2xl p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A89E90]">
                How Offline Mode Works
              </div>
              <div className="space-y-3 text-xs text-[#DDD5C7]">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#8B3A2B] text-white flex items-center justify-center shrink-0 font-bold text-[10px]">1</div>
                  <span>Tap "Download" on any book you wish to keep available.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#8B3A2B] text-white flex items-center justify-center shrink-0 font-bold text-[10px]">2</div>
                  <span>Full book chapters and metadata cache locally in your browser.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#8B3A2B] text-white flex items-center justify-center shrink-0 font-bold text-[10px]">3</div>
                  <span>Disconnect internet anytime and continue reading seamlessly with saved highlights and bookmarks!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Books Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
              Community Favorites
            </span>
            <h2 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
              Trending This Week
            </h2>
          </div>
          <button
            onClick={() => onNavigate('explore', 'trending')}
            className="text-xs font-bold text-[#8B3A2B] hover:underline flex items-center gap-1"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              progress={allProgress[book.id]}
              onOpenBook={onOpenBook}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </section>

      {/* Genre Grid Discovery (PRD Section 14) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
              Categories
            </span>
            <h2 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
              Browse by Genre
            </h2>
          </div>
          <button
            onClick={() => onNavigate('genres')}
            className="text-xs font-bold text-[#8B3A2B] hover:underline flex items-center gap-1"
          >
            <span>View All Genres</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {GENRES_DATA.slice(0, 6).map(g => (
            <button
              key={g.id}
              onClick={() => onNavigate('genres', g.id)}
              className="p-4 rounded-2xl bg-[#F7F3EB] hover:bg-[#EFE7D8] border border-[#E5DFD3] hover:border-[#D0C4B4] transition-all text-left group shadow-2xs hover:shadow-xs"
            >
              <div className="w-8 h-8 rounded-lg bg-[#E8DFC8] flex items-center justify-center text-[#8B3A2B] mb-3 group-hover:scale-110 transition-transform">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="font-display-editorial font-bold text-sm text-[#1F1C18] line-clamp-1 group-hover:text-[#8B3A2B] transition-colors">
                {g.name}
              </h3>
              <p className="text-[11px] text-[#7A7366] line-clamp-2 mt-1">
                {g.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Literary Quote of the Day */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-[#F3ECE0] border border-[#E0D7C7] rounded-3xl p-8 sm:p-12 space-y-4">
          <Quote className="w-8 h-8 text-[#8B3A2B] mx-auto opacity-70" />
          <blockquote className="font-display-editorial text-lg sm:text-2xl text-[#23201D] italic leading-relaxed">
            "So we beat on, boats against the current, borne back ceaselessly into the past."
          </blockquote>
          <cite className="block text-xs uppercase tracking-widest font-bold text-[#7A7163] not-italic">
            — F. Scott Fitzgerald, The Great Gatsby
          </cite>
        </div>
      </section>

      {/* Reader Personas Spotlight (PRD Section 6) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
            Tailored Experiences
          </span>
          <h2 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
            Designed for Every Type of Reader
          </h2>
          <p className="text-xs sm:text-sm text-[#6E675C]">
            Explore how Folio adapts to students, casual evening readers, bookworms, and commuters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PERSONAS_DATA.map(persona => (
            <div
              key={persona.id}
              className="bg-[#F7F3EB] border border-[#E7DFD2] rounded-2xl p-5 space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={persona.avatar}
                    alt={persona.name}
                    className="w-11 h-11 rounded-full object-cover border border-[#D5CABB]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-[#1F1C18]">{persona.name}</h3>
                    <span className="text-xs font-medium text-[#8B3A2B]">{persona.role}</span>
                  </div>
                </div>
                <p className="text-xs text-[#635D54] leading-relaxed mb-3">
                  {persona.description}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-[#EAE3D6]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A8275]">Core Needs:</span>
                  {persona.needs.slice(0, 2).map((n, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-[#554E44]">
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onNavigate('profile')}
                className="w-full py-2 rounded-xl bg-[#EBE3D4] hover:bg-[#DFD6C5] text-xs font-semibold text-[#3D372F] transition-colors text-center"
              >
                View Persona Profile
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
