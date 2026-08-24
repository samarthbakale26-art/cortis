import { useState, useEffect } from 'react';
import { 
  DownloadCloud, 
  Wifi, 
  WifiOff, 
  HardDrive, 
  Trash2, 
  CheckCircle2, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { Book } from '../../types';
import { StorageService } from '../../services/storageService';
import { BookCard } from '../BookCard';
import { NavView } from '../Navbar';

interface OfflineViewProps {
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
  onOpenDetail: (bookId: string) => void;
  isOffline: boolean;
  onToggleSimulatedOffline: (enabled: boolean) => void;
}

export function OfflineView({
  onNavigate,
  onOpenBook,
  onOpenDetail,
  isOffline,
  onToggleSimulatedOffline
}: OfflineViewProps) {
  const [offlineBooks, setOfflineBooks] = useState<Book[]>([]);
  const [totalStorageMb, setTotalStorageMb] = useState<number>(0);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const allProgress = StorageService.getAllProgress();

  const refreshOfflineData = () => {
    const books = StorageService.getOfflineDownloadedBooks();
    setOfflineBooks(books);
    setTotalStorageMb(StorageService.getTotalOfflineStorageUsedMb());
  };

  useEffect(() => {
    refreshOfflineData();
    window.addEventListener('folio-library-updated', refreshOfflineData);
    return () => window.removeEventListener('folio-library-updated', refreshOfflineData);
  }, []);

  const handleRemoveDownload = (bookId: string) => {
    StorageService.removeOfflineDownload(bookId);
    refreshOfflineData();
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  const handleClearAllStorage = () => {
    StorageService.clearAllOfflineStorage();
    setConfirmClearAll(false);
    refreshOfflineData();
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
      {/* Header */}
      <div className="space-y-2 pt-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold">
          <DownloadCloud className="w-3.5 h-3.5" />
          <span>Offline Reading Center</span>
        </div>
        <h1 className="font-display-editorial text-3xl sm:text-4xl font-bold text-[#1F1C18]">
          Offline Library & Storage
        </h1>
        <p className="text-sm text-[#696256] max-w-2xl">
          Books stored on your local device for uninterrupted reading on flights, subways, and remote areas.
        </p>
      </div>

      {/* Connection Status & Offline Simulator Card */}
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
        isOffline 
          ? 'bg-[#2D2A26] text-[#F3EFEA] border-[#443F39]' 
          : 'bg-[#F2EFE9] text-[#2F2A23] border-[#E0D7C9]'
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
              {isOffline ? (
                <span className="text-amber-400 flex items-center gap-1.5">
                  <WifiOff className="w-4 h-4" />
                  Currently in Offline Mode
                </span>
              ) : (
                <span className="text-emerald-700 flex items-center gap-1.5">
                  <Wifi className="w-4 h-4" />
                  Online & Connected
                </span>
              )}
            </div>
            <h3 className="font-display-editorial text-xl sm:text-2xl font-bold">
              {isOffline 
                ? "You're offline. Your downloaded books remain 100% accessible." 
                : "All downloaded books are synced and stored in local cache."}
            </h3>
            <p className={`text-xs sm:text-sm ${isOffline ? 'text-[#C5BEB3]' : 'text-[#6B6357]'}`}>
              Reading progress, highlights, and bookmarks created offline will automatically persist and synchronize once you reconnect.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleSimulatedOffline(!isOffline)}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-2 ${
                isOffline
                  ? 'bg-amber-400 text-black hover:bg-amber-300'
                  : 'bg-[#2D2A26] text-white hover:bg-[#8B3A2B]'
              }`}
            >
              {isOffline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
              <span>{isOffline ? 'Switch Online' : 'Simulate Offline Mode'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Storage Management Panel (PRD Section 35) */}
      <div className="bg-[#FAF8F5] border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#ECE4D8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBE3D4] text-[#8B3A2B] flex items-center justify-center">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
                Device Storage Usage
              </h3>
              <p className="text-xs text-[#7A7368]">
                Local IndexedDB & Browser Storage allocation
              </p>
            </div>
          </div>

          <div className="text-right flex items-center gap-3">
            <div>
              <span className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
                {totalStorageMb} MB
              </span>
              <span className="text-xs text-[#7A7368] block">used by {offlineBooks.length} books</span>
            </div>

            {offlineBooks.length > 0 && (
              <button
                onClick={() => setConfirmClearAll(true)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All Downloads</span>
              </button>
            )}
          </div>
        </div>

        {/* Clear All Confirmation Dialog */}
        {confirmClearAll && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-900 flex items-center justify-between gap-4 animate-in fade-in-50">
            <div>
              <span className="font-bold block">Are you sure you want to delete all offline copies?</span>
              <span className="text-[11px] text-red-700">This will free up {totalStorageMb} MB of device storage. Books will stay saved in your online library.</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setConfirmClearAll(false)}
                className="px-3 py-1.5 rounded-lg bg-white text-gray-700 font-semibold border border-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAllStorage}
                className="px-3 py-1.5 rounded-lg bg-red-700 text-white font-bold"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        )}

        {/* Storage Bar Indicator */}
        <div className="space-y-1.5">
          <div className="w-full bg-[#E8E1D5] rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(8, (totalStorageMb / 50) * 100))}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-[10px] text-[#8C8477] font-medium">
            <span>{totalStorageMb} MB downloaded</span>
            <span>Estimated local quota: 50.0 MB</span>
          </div>
        </div>

        {/* List of Offline Files */}
        {offlineBooks.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A8275]">
              Cached Offline Book Files
            </h4>
            <div className="divide-y divide-[#ECE4D8] border border-[#ECE4D8] rounded-2xl bg-white overflow-hidden">
              {offlineBooks.map(book => (
                <div
                  key={book.id}
                  className="p-3.5 flex items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
                >
                  <div className="flex items-center gap-3 truncate">
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-8 h-12 object-cover rounded shadow-xs shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="truncate">
                      <h5 className="text-xs font-bold text-[#1F1C18] truncate">{book.title}</h5>
                      <span className="text-[10px] text-[#7A7368]">{book.author} &bull; {book.fileSizeMb} MB</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onOpenBook(book.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#2D2A26] text-white text-xs font-semibold hover:bg-[#8B3A2B] transition-colors"
                    >
                      Read
                    </button>
                    <button
                      onClick={() => handleRemoveDownload(book.id)}
                      className="p-1.5 text-[#999] hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      title="Delete offline download"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Downloaded Books Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
            Downloaded Shelf ({offlineBooks.length})
          </h3>
          <button
            onClick={() => onNavigate('explore', 'offline')}
            className="text-xs font-bold text-[#8B3A2B] hover:underline flex items-center gap-1"
          >
            <span>Browse More Offline Titles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {offlineBooks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {offlineBooks.map(book => (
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
          <div className="py-20 text-center space-y-4 bg-[#F7F3EB] rounded-3xl border border-[#E7DFD2] p-8 max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#EAE2D5] text-[#7A7368] flex items-center justify-center mx-auto">
              <DownloadCloud className="w-6 h-6" />
            </div>
            <h3 className="font-display-editorial text-xl font-bold text-[#1F1C18]">
              No Offline Books Yet
            </h3>
            <p className="text-xs sm:text-sm text-[#736B60] max-w-sm mx-auto leading-relaxed">
              "Download a book and take your library anywhere." Save your favorite stories so they are ready whenever you travel.
            </p>
            <button
              onClick={() => onNavigate('explore')}
              className="px-5 py-2.5 rounded-xl bg-[#8B3A2B] hover:bg-[#733023] text-white text-xs font-bold shadow-xs transition-colors"
            >
              Find Books to Download
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
