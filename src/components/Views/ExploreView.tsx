import { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Clock, 
  Layers, 
  ArrowUpDown, 
  DownloadCloud, 
  BookOpen,
  Check
} from 'lucide-react';
import { Book } from '../../types';
import { BOOKS_DATA } from '../../data/booksData';
import { GENRES_DATA } from '../../data/genresData';
import { StorageService } from '../../services/storageService';
import { BookCard } from '../BookCard';
import { NavView } from '../Navbar';

interface ExploreViewProps {
  initialFilter?: string;
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
}

type TabCategory = 'all' | 'trending' | 'editor-picks' | 'classics' | 'short-reads' | 'offline';
type SortOption = 'popularity' | 'reading-time' | 'title' | 'year';

export function ExploreView({
  initialFilter,
  onNavigate,
  onOpenBook,
  onOpenDetail
}: ExploreViewProps) {
  const [selectedTab, setSelectedTab] = useState<TabCategory>(() => {
    if (initialFilter === 'trending') return 'trending';
    if (initialFilter === 'editor-picks') return 'editor-picks';
    if (initialFilter === 'classics') return 'classics';
    if (initialFilter === 'short-reads') return 'short-reads';
    if (initialFilter === 'offline') return 'offline';
    return 'all';
  });

  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const allProgress = StorageService.getAllProgress();

  const filteredBooks = useMemo(() => {
    return BOOKS_DATA.filter(book => {
      // Tab Category filter
      if (selectedTab === 'trending' && !book.trending) return false;
      if (selectedTab === 'editor-picks' && !book.editorPick) return false;
      if (selectedTab === 'classics' && !book.tags.includes('Classics') && book.publicationYear > 1930) return false;
      if (selectedTab === 'short-reads' && book.pageCount > 150) return false;
      if (selectedTab === 'offline' && !book.isOfflineAvailable) return false;

      // Genre filter
      if (selectedGenre !== 'all') {
        const matchesGenre = book.genre.toLowerCase() === selectedGenre.toLowerCase() ||
          book.subGenres.some(sg => sg.toLowerCase() === selectedGenre.toLowerCase());
        if (!matchesGenre) return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = book.title.toLowerCase().includes(q);
        const matchesAuthor = book.author.toLowerCase().includes(q);
        const matchesDesc = book.description.toLowerCase().includes(q);
        const matchesTag = book.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesAuthor && !matchesDesc && !matchesTag) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'reading-time') return a.pageCount - b.pageCount;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'year') return a.publicationYear - b.publicationYear;
      return (b.rating || 4.5) - (a.rating || 4.5);
    });
  }, [selectedTab, selectedGenre, searchQuery, sortBy]);

  const tabs: { id: TabCategory; label: string }[] = [
    { id: 'all', label: 'All Catalog' },
    { id: 'trending', label: 'Trending This Week' },
    { id: 'editor-picks', label: 'Editor’s Picks' },
    { id: 'classics', label: 'Literary Classics' },
    { id: 'short-reads', label: 'Short Reads (<150 pgs)' },
    { id: 'offline', label: 'Offline Ready' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
      {/* Header Banner */}
      <div className="space-y-2 pt-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
          Digital Library Catalog
        </span>
        <h1 className="font-display-editorial text-3xl sm:text-4xl font-bold text-[#1F1C18]">
          Explore & Discover
        </h1>
        <p className="text-sm text-[#696256] max-w-2xl">
          Browse timeless literature across genres. Every title is curated for deep focus, complete with offline downloading and customizable reading controls.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#ECE4D8] no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            id={`explore-tab-${tab.id}`}
            onClick={() => setSelectedTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              selectedTab === tab.id
                ? 'bg-[#8B3A2B] text-white shadow-xs'
                : 'bg-[#F2ECE0] text-[#554E43] hover:bg-[#EAE2D4]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="bg-[#F7F3EB] border border-[#E6DFD2] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search inside Explore */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#8C8477] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter books, authors..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-[#DDD4C4] text-[#24211D] focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]"
          />
        </div>

        {/* Genre and Sort Dropdowns */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {/* Genre selector */}
          <div className="flex items-center gap-1.5 text-xs text-[#5E574D]">
            <Layers className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="px-2.5 py-2 rounded-xl bg-white border border-[#DDD4C4] text-xs font-medium text-[#24211D] focus:outline-none"
            >
              <option value="all">All Genres</option>
              {GENRES_DATA.map(g => (
                <option key={g.id} value={g.name}>{g.name}</option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5 text-xs text-[#5E574D]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#8B3A2B]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-2.5 py-2 rounded-xl bg-white border border-[#DDD4C4] text-xs font-medium text-[#24211D] focus:outline-none"
            >
              <option value="popularity">Curator Rating</option>
              <option value="reading-time">Shortest First</option>
              <option value="title">Title (A-Z)</option>
              <option value="year">Publication Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Book Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              progress={allProgress[book.id]}
              onOpenBook={onOpenBook}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-3 bg-[#F7F3EB] rounded-2xl border border-[#E7DFD2]">
          <BookOpen className="w-10 h-10 text-[#8C8477] mx-auto opacity-50" />
          <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
            No matching books found
          </h3>
          <p className="text-xs text-[#7A7366] max-w-sm mx-auto">
            Try adjusting your search query, genre filter, or switching back to the All Catalog tab.
          </p>
          <button
            onClick={() => {
              setSelectedTab('all');
              setSelectedGenre('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-[#8B3A2B] text-white text-xs font-bold shadow-xs hover:bg-[#733023]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
