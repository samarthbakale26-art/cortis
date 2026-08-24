import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  DownloadCloud, 
  Library, 
  Compass, 
  History, 
  Menu, 
  X, 
  User, 
  Layers, 
  Info,
  Settings as SettingsIcon,
  WifiOff
} from 'lucide-react';
import { StorageService } from '../services/storageService';

export type NavView = 
  | 'home'
  | 'explore'
  | 'genres'
  | 'library'
  | 'offline'
  | 'history'
  | 'profile'
  | 'settings'
  | 'about'
  | 'book-detail';

interface NavbarProps {
  currentView: NavView;
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenSearch: () => void;
  isOffline: boolean;
}

export function Navbar({ currentView, onNavigate, onOpenSearch, isOffline }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [offlineCount, setOfflineCount] = useState(0);

  useEffect(() => {
    const update = () => {
      setOfflineCount(StorageService.getOfflineDownloadedBooks().length);
    };
    update();
    window.addEventListener('storage', update);
    window.addEventListener('folio-library-updated', update);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('folio-library-updated', update);
    };
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: BookOpen },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'genres', label: 'Genres', icon: Layers },
    { id: 'library', label: 'My Library', icon: Library },
    { 
      id: 'offline', 
      label: 'Offline', 
      icon: DownloadCloud, 
      badge: offlineCount > 0 ? `${offlineCount}` : undefined 
    },
    { id: 'history', label: 'History', icon: History },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#ECE5DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <button 
            id="brand-logo-btn"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#2D2A26] text-[#F7F4EF] flex items-center justify-center shadow-xs group-hover:bg-[#8B3A2B] transition-colors duration-300">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display-editorial text-2xl font-bold tracking-tight text-[#1F1C18]">
                  CORTIS
                </span>
                {isOffline && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-900 border border-amber-300">
                    <WifiOff className="w-2.5 h-2.5" />
                    Offline
                  </span>
                )}
              </div>
              <p className="text-[11px] tracking-widest uppercase text-[#7D766C] font-medium hidden sm:block">
                Digital Library & Reader
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => onNavigate(item.id as NavView)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-[#1F1C18] bg-[#EDE6DB] font-semibold'
                      : 'text-[#635D54] hover:text-[#1F1C18] hover:bg-[#F3EDE3]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#8B3A2B]' : 'text-[#8E867B]'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#8B3A2B] text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              id="global-search-trigger-btn"
              onClick={onOpenSearch}
              className="flex items-center gap-2.5 px-3 sm:px-4 py-2 rounded-xl bg-[#F0EAE0] hover:bg-[#E7DFC4]/80 text-[#5E574E] text-xs sm:text-sm font-medium border border-[#E0D7C9] transition-all"
              aria-label="Search books and authors"
            >
              <Search className="w-4 h-4 text-[#7A7368]" />
              <span className="hidden sm:inline">Search library...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-sans font-semibold text-[#8C8477] bg-[#FAF8F5] border border-[#DDD3C3] rounded">
                ⌘K
              </kbd>
            </button>

            {/* Profile Avatar / Link */}
            <button
              id="nav-profile-btn"
              onClick={() => onNavigate('profile')}
              className={`p-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                currentView === 'profile'
                  ? 'bg-[#2D2A26] text-[#F7F4EF]'
                  : 'bg-[#F0EAE0] text-[#4A443B] hover:bg-[#E5DCD0]'
              }`}
              title="User Profile & Settings"
            >
              <User className="w-4 h-4" />
              <span className="hidden md:inline text-xs font-semibold">Account</span>
            </button>

            {/* Settings Link */}
            <button
              id="nav-settings-btn"
              onClick={() => onNavigate('settings')}
              className={`p-2 rounded-xl text-sm font-medium transition-all hidden sm:flex items-center ${
                currentView === 'settings'
                  ? 'bg-[#2D2A26] text-[#F7F4EF]'
                  : 'bg-[#F0EAE0] text-[#4A443B] hover:bg-[#E5DCD0]'
              }`}
              title="Reader & Storage Settings"
            >
              <SettingsIcon className="w-4 h-4" />
            </button>

            {/* Mobile menu hamburger */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#F0EAE0] text-[#4A443B] hover:bg-[#E5DCD0]"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#ECE5DA] bg-[#FAF8F5] px-4 pt-3 pb-6 space-y-1 shadow-lg animate-in slide-in-from-top-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  onNavigate(item.id as NavView);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? 'bg-[#EDE6DB] text-[#1F1C18] font-semibold'
                    : 'text-[#635D54] hover:bg-[#F3EDE3]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#8B3A2B]' : 'text-[#8E867B]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#8B3A2B] text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#ECE5DA] flex gap-2">
            <button
              onClick={() => {
                onNavigate('settings');
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#F0EAE0] text-xs font-semibold text-[#4A443B]"
            >
              <SettingsIcon className="w-4 h-4" />
              Settings
            </button>
            <button
              onClick={() => {
                onNavigate('profile');
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#2D2A26] text-xs font-semibold text-[#F7F4EF]"
            >
              <User className="w-4 h-4" />
              My Profile
            </button>
          </div>
        </div>
      )}

      {/* Bottom Sticky Mobile Navigation for easy thumb navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-lg border-t border-[#ECE5DA] px-2 py-1.5 flex items-center justify-around">
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors ${
            currentView === 'home' ? 'text-[#8B3A2B] font-bold' : 'text-[#7D766C]'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => onNavigate('explore')}
          className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors ${
            currentView === 'explore' ? 'text-[#8B3A2B] font-bold' : 'text-[#7D766C]'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Explore</span>
        </button>

        <button
          onClick={() => onNavigate('library')}
          className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors ${
            currentView === 'library' ? 'text-[#8B3A2B] font-bold' : 'text-[#7D766C]'
          }`}
        >
          <Library className="w-5 h-5" />
          <span>Library</span>
        </button>

        <button
          onClick={() => onNavigate('offline')}
          className={`relative flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors ${
            currentView === 'offline' ? 'text-[#8B3A2B] font-bold' : 'text-[#7D766C]'
          }`}
        >
          <DownloadCloud className="w-5 h-5" />
          <span>Offline</span>
          {offlineCount > 0 && (
            <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-[#8B3A2B]"></span>
          )}
        </button>

        <button
          onClick={() => onNavigate('profile')}
          className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors ${
            currentView === 'profile' ? 'text-[#8B3A2B] font-bold' : 'text-[#7D766C]'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Profile</span>
        </button>
      </div>
    </header>
  );
}
