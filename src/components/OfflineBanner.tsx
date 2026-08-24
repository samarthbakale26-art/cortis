import { useState, useEffect } from 'react';
import { Wifi, WifiOff, Sparkles, CheckCircle2, DownloadCloud } from 'lucide-react';
import { StorageService } from '../services/storageService';

interface OfflineBannerProps {
  isOffline: boolean;
  onToggleSimulatedOffline?: (enabled: boolean) => void;
  onOpenOfflineLibrary?: () => void;
  onDisableSimulation?: () => void;
}

export function OfflineBanner({ 
  isOffline, 
  onToggleSimulatedOffline,
  onOpenOfflineLibrary,
  onDisableSimulation
}: OfflineBannerProps) {
  const [offlineBooksCount, setOfflineBooksCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      setOfflineBooksCount(StorageService.getOfflineDownloadedBooks().length);
    };
    updateCount();
    window.addEventListener('storage', updateCount);
    window.addEventListener('folio-library-updated', updateCount);
    return () => {
      window.removeEventListener('storage', updateCount);
      window.removeEventListener('folio-library-updated', updateCount);
    };
  }, []);

  const handleToggle = () => {
    if (onDisableSimulation && isOffline) {
      onDisableSimulation();
    } else if (onToggleSimulatedOffline) {
      onToggleSimulatedOffline(!isOffline);
    } else {
      StorageService.setOfflineSimulated(!isOffline);
    }
  };

  return (
    <div className={`transition-colors duration-300 ${
      isOffline 
        ? 'bg-[#2A2723] text-[#F3EFEA] border-b border-[#3E3A34]' 
        : 'bg-[#F2ECE1] text-[#4A453E] border-b border-[#E3DBD0]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          {isOffline ? (
            <div className="flex items-center gap-2 text-amber-300 font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
              </span>
              <WifiOff className="w-4 h-4" />
              <span>Offline Mode Active — You have access to {offlineBooksCount} downloaded {offlineBooksCount === 1 ? 'book' : 'books'}.</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-[#5E584F]">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              <Wifi className="w-3.5 h-3.5 text-emerald-600" />
              <span>Connected &bull; {offlineBooksCount} books downloaded for offline reading</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {isOffline && onOpenOfflineLibrary && (
            <button
              onClick={onOpenOfflineLibrary}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <DownloadCloud className="w-3 h-3" />
              <span>View Offline Books</span>
            </button>
          )}

          <button
            id="toggle-offline-simulation-btn"
            onClick={handleToggle}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
              isOffline
                ? 'bg-amber-400/20 text-amber-200 hover:bg-amber-400/30 border border-amber-400/40'
                : 'bg-[#E5DCD0] text-[#3D3831] hover:bg-[#DDD3C5] border border-[#D5CABE]'
            }`}
            title="Test offline reading directly in browser without disconnecting network"
          >
            {isOffline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            <span>{isOffline ? 'Switch to Online' : 'Simulate Offline Mode'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
