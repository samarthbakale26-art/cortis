import { useState, useEffect } from 'react';
import { NavView, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OfflineBanner } from './components/OfflineBanner';
import { SearchModal } from './components/SearchModal';
import { ReaderModal } from './components/Reader/ReaderModal';
import { StorageService } from './services/storageService';

// Import Views
import { HomeView } from './components/Views/HomeView';
import { ExploreView } from './components/Views/ExploreView';
import { GenresView } from './components/Views/GenresView';
import { BookDetailView } from './components/Views/BookDetailView';
import { MyLibraryView } from './components/Views/MyLibraryView';
import { OfflineView } from './components/Views/OfflineView';
import { ReadingHistoryView } from './components/Views/ReadingHistoryView';
import { ProfileView } from './components/Views/ProfileView';
import { SettingsView } from './components/Views/SettingsView';
import { AboutView } from './components/Views/AboutView';

export default function App() {
  const [currentView, setCurrentView] = useState<NavView>('home');
  const [viewPayload, setViewPayload] = useState<string | undefined>(undefined);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [readingBookId, setReadingBookId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(() => !navigator.onLine || StorageService.isOfflineSimulated());

  // Listen to connectivity & simulated offline changes
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(StorageService.isOfflineSimulated());
    };
    const handleOffline = () => {
      setIsOffline(true);
    };
    const handleCustomConnectivity = (e: any) => {
      setIsOffline(e.detail.isOffline);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('folio-connectivity-change', handleCustomConnectivity);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('folio-connectivity-change', handleCustomConnectivity);
    };
  }, []);

  // Global Keyboard shortcuts: Cmd+K / Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (view: NavView, payload?: string) => {
    setCurrentView(view);
    setViewPayload(payload);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBook = (bookId: string) => {
    setReadingBookId(bookId);
  };

  const handleOpenDetail = (bookId: string) => {
    setSelectedBookId(bookId);
    setCurrentView('book-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSimulatedOffline = (enabled: boolean) => {
    StorageService.setOfflineSimulated(enabled);
    setIsOffline(enabled);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#24211D] font-sans-ui selection:bg-[#8B3A2B]/20 selection:text-[#8B3A2B]">
      {/* Offline Status Banner */}
      <OfflineBanner
        isOffline={isOffline}
        onOpenOfflineLibrary={() => handleNavigate('offline')}
        onDisableSimulation={() => handleToggleSimulatedOffline(false)}
      />

      {/* Main Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        isOffline={isOffline}
      />

      {/* Primary Main Content Area */}
      <main className="flex-1 w-full pb-16">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
            onOpenDetail={handleOpenDetail}
            isOffline={isOffline}
          />
        )}

        {currentView === 'explore' && (
          <ExploreView
            initialFilter={viewPayload}
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {currentView === 'genres' && (
          <GenresView
            initialGenreId={viewPayload}
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {currentView === 'book-detail' && (
          <BookDetailView
            bookId={selectedBookId || 'pride-and-prejudice'}
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {currentView === 'library' && (
          <MyLibraryView
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {currentView === 'offline' && (
          <OfflineView
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
            onOpenDetail={handleOpenDetail}
            isOffline={isOffline}
            onToggleSimulatedOffline={handleToggleSimulatedOffline}
          />
        )}

        {currentView === 'history' && (
          <ReadingHistoryView
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {currentView === 'profile' && (
          <ProfileView
            onNavigate={handleNavigate}
            onOpenBook={handleOpenBook}
          />
        )}

        {currentView === 'settings' && (
          <SettingsView
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'about' && (
          <AboutView
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenBook={handleOpenBook}
        onOpenDetail={handleOpenDetail}
      />

      {/* Dedicated Reader Modal */}
      {readingBookId && (
        <ReaderModal
          bookId={readingBookId}
          isOffline={isOffline}
          onClose={() => {
            setReadingBookId(null);
            window.dispatchEvent(new CustomEvent('folio-library-updated'));
          }}
        />
      )}
    </div>
  );
}
