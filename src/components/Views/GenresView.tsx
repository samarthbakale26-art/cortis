import { useState } from 'react';
import { 
  BookOpen, 
  Heart, 
  Compass, 
  Sparkles, 
  Atom, 
  Scroll, 
  Sun, 
  TrendingUp, 
  Brain, 
  Crown, 
  UserCheck, 
  Feather,
  ArrowRight,
  Filter
} from 'lucide-react';
import { GENRES_DATA, GenreInfo } from '../../data/genresData';
import { BOOKS_DATA } from '../../data/booksData';
import { StorageService } from '../../services/storageService';
import { BookCard } from '../BookCard';
import { NavView } from '../Navbar';

interface GenresViewProps {
  initialGenreId?: string;
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
}

const ICON_MAP: Record<string, any> = {
  BookOpen,
  Heart,
  Compass,
  Sparkles,
  Atom,
  Scroll,
  Sun,
  TrendingUp,
  Brain,
  Crown,
  UserCheck,
  Feather
};

export function GenresView({
  initialGenreId,
  onNavigate,
  onOpenBook,
  onOpenDetail
}: GenresViewProps) {
  const [selectedGenreId, setSelectedGenreId] = useState<string | null>(initialGenreId || null);
  const allProgress = StorageService.getAllProgress();

  const selectedGenre = GENRES_DATA.find(g => g.id === selectedGenreId);

  const genreBooks = selectedGenreId
    ? BOOKS_DATA.filter(b => {
        if (!selectedGenre) return false;
        return (
          b.genre.toLowerCase() === selectedGenre.name.toLowerCase() ||
          b.subGenres.some(sg => sg.toLowerCase().includes(selectedGenre.name.toLowerCase()))
        );
      })
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
      {/* Header */}
      <div className="space-y-2 pt-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
          Literary Taxonomy
        </span>
        <h1 className="font-display-editorial text-3xl sm:text-4xl font-bold text-[#1F1C18]">
          Browse by Genre
        </h1>
        <p className="text-sm text-[#696256] max-w-2xl">
          Explore our collections organized by genre, from romantic Regency satires and Victorian gothic thrillers to ancient Stoic treatises and philosophical allegories.
        </p>
      </div>

      {/* Selected Genre Banner & Book Grid */}
      {selectedGenre && (
        <div className="space-y-6 bg-[#F5EFE4] border border-[#E3D8C8] rounded-3xl p-6 sm:p-8 animate-in fade-in-50">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#E0D4C2]">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B3A2B] mb-1">
                <span>Selected Genre</span>
                <span>&bull;</span>
                <span>{genreBooks.length} {genreBooks.length === 1 ? 'Book' : 'Books'} Available</span>
              </div>
              <h2 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
                {selectedGenre.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#635C50] mt-1 max-w-xl">
                {selectedGenre.description}
              </p>
            </div>

            <button
              onClick={() => setSelectedGenreId(null)}
              className="px-4 py-2 rounded-xl bg-white border border-[#D5CABB] text-xs font-bold text-[#443E36] hover:bg-[#FAF8F5] transition-colors"
            >
              Show All Genres
            </button>
          </div>

          {/* Book List for this genre */}
          {genreBooks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
              {genreBooks.map(book => (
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
            <div className="py-12 text-center text-xs text-[#7A7366]">
              No titles currently indexed in this subcategory.
            </div>
          )}
        </div>
      )}

      {/* All Genres Cards Grid */}
      <div className="space-y-4">
        <h3 className="font-display-editorial text-xl font-bold text-[#1F1C18]">
          All Genre Collections
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GENRES_DATA.map(genre => {
            const Icon = ICON_MAP[genre.iconName] || BookOpen;
            const count = BOOKS_DATA.filter(b => 
              b.genre.toLowerCase() === genre.name.toLowerCase() ||
              b.subGenres.some(sg => sg.toLowerCase().includes(genre.name.toLowerCase()))
            ).length;

            const isSelected = selectedGenreId === genre.id;

            return (
              <div
                key={genre.id}
                onClick={() => setSelectedGenreId(isSelected ? null : genre.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-[#EFE8DC] border-[#8B3A2B] shadow-md ring-2 ring-[#8B3A2B]/20'
                    : 'bg-[#F7F3EB] hover:bg-[#EFE7D8] border-[#E8E1D5] hover:border-[#D5CABB] shadow-2xs hover:shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs"
                      style={{ backgroundColor: genre.color, color: '#FFF' }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EAE2D5] text-[#554E44]">
                      {count} {count === 1 ? 'book' : 'books'}
                    </span>
                  </div>

                  <h4 className="font-display-editorial text-lg font-bold text-[#1F1C18] group-hover:text-[#8B3A2B] transition-colors mb-1.5">
                    {genre.name}
                  </h4>

                  <p className="text-xs text-[#6A6357] leading-relaxed line-clamp-2">
                    {genre.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAE2D5] flex items-center justify-between text-xs font-bold text-[#8B3A2B]">
                  <span>{isSelected ? 'Viewing Books' : 'Browse Collection'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
