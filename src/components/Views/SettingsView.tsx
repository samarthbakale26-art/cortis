import { useState, FormEvent } from 'react';
import { 
  Settings as SettingsIcon, 
  Type, 
  Moon, 
  Sun, 
  Coffee, 
  HardDrive, 
  Bell, 
  User, 
  Check, 
  Trash2,
  DownloadCloud,
  ShieldCheck
} from 'lucide-react';
import { ReaderSettings, ReaderTheme, ReaderFontFamily, ReaderLineSpacing, ReaderPageWidth } from '../../types';
import { StorageService } from '../../services/storageService';
import { NavView } from '../Navbar';

interface SettingsViewProps {
  onNavigate: (view: NavView) => void;
}

export function SettingsView({ onNavigate }: SettingsViewProps) {
  const [settings, setSettings] = useState<ReaderSettings>(() => StorageService.getReaderSettings());
  const [profile, setProfile] = useState(() => StorageService.getProfile());
  const [offlineStorageMb, setOfflineStorageMb] = useState(() => StorageService.getTotalOfflineStorageUsedMb());
  const [savedNotification, setSavedNotification] = useState(false);

  const updateSetting = (newPartial: Partial<ReaderSettings>) => {
    const updated = StorageService.saveReaderSettings(newPartial);
    setSettings(updated);
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 1500);
  };

  const handleProfileSave = (e: FormEvent) => {
    e.preventDefault();
    StorageService.saveProfile(profile);
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 1500);
  };

  const handleClearOffline = () => {
    StorageService.clearAllOfflineStorage();
    setOfflineStorageMb(0);
    window.dispatchEvent(new CustomEvent('folio-library-updated'));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
      {/* Header */}
      <div className="space-y-2 pt-2">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
          Preferences & Controls
        </span>
        <h1 className="font-display-editorial text-3xl sm:text-4xl font-bold text-[#1F1C18]">
          Settings
        </h1>
        <p className="text-sm text-[#696256]">
          Configure your default reading typography, offline device storage, and account settings.
        </p>
      </div>

      {savedNotification && (
        <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2 animate-in fade-in-50">
          <Check className="w-4 h-4 text-emerald-700" />
          <span>Preferences saved successfully!</span>
        </div>
      )}

      {/* Reader Typography & Layout Settings (PRD Section 19 & 34) */}
      <div className="bg-[#FAF8F5] border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-[#ECE4D8]">
          <div className="w-9 h-9 rounded-xl bg-[#EAE2D5] text-[#8B3A2B] flex items-center justify-center">
            <Type className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
              Default Reader Typography & Theme
            </h3>
            <p className="text-xs text-[#7A7368]">
              Applied automatically whenever you open a book
            </p>
          </div>
        </div>

        {/* Theme */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[#7A7368] block">
            Color Palette Theme
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'light', label: 'Day Ivory', bg: 'bg-[#FAF8F5]', text: 'text-[#23201D]' },
              { id: 'sepia', label: 'Warm Sepia', bg: 'bg-[#F4EAD4]', text: 'text-[#3E3326]' },
              { id: 'dark', label: 'Charcoal Dark', bg: 'bg-[#1E1E1E]', text: 'text-[#E2DFD8]' },
              { id: 'midnight', label: 'Midnight OLED', bg: 'bg-[#121214]', text: 'text-[#CBC8C2]' }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => updateSetting({ theme: t.id as ReaderTheme })}
                className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${t.bg} ${t.text} ${
                  settings.theme === t.id ? 'ring-2 ring-[#8B3A2B] font-bold shadow-xs' : 'border-[#E0D7C9]'
                }`}
              >
                <span className="w-3 h-3 rounded-full border border-current"></span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Font Family */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[#7A7368] block">
            Font Choice
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { id: 'serif', label: 'Newsreader Serif (Classic Book)', font: 'font-serif-book' },
              { id: 'sans', label: 'Plus Jakarta Sans (Modern Clean)', font: 'font-sans-ui' },
              { id: 'display', label: 'Lora Editorial (Display)', font: 'font-display-editorial' },
              { id: 'dyslexia', label: 'Lexend (Dyslexia Friendly)', font: 'font-readable-dyslexia' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => updateSetting({ fontFamily: f.id as ReaderFontFamily })}
                className={`p-3 rounded-xl border text-xs text-left transition-all ${f.font} ${
                  settings.fontFamily === f.id
                    ? 'bg-[#8B3A2B] text-white font-bold shadow-xs'
                    : 'bg-white border-[#E0D7C9] text-[#24211D] hover:bg-[#F7F3EB]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Page Width & Line Spacing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7368] block">
              Page Column Width
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'narrow', label: 'Narrow' },
                { id: 'medium', label: 'Medium' },
                { id: 'wide', label: 'Wide' }
              ].map(w => (
                <button
                  key={w.id}
                  onClick={() => updateSetting({ pageWidth: w.id as ReaderPageWidth })}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium text-center transition-all ${
                    settings.pageWidth === w.id
                      ? 'bg-[#8B3A2B] text-white font-bold shadow-xs'
                      : 'bg-white border-[#E0D7C9] text-[#24211D] hover:bg-[#F7F3EB]'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7368] block">
              Line Spacing
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'compact', label: 'Compact' },
                { id: 'comfortable', label: 'Comfortable' },
                { id: 'spacious', label: 'Spacious' }
              ].map(l => (
                <button
                  key={l.id}
                  onClick={() => updateSetting({ lineSpacing: l.id as ReaderLineSpacing })}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium text-center transition-all ${
                    settings.lineSpacing === l.id
                      ? 'bg-[#8B3A2B] text-white font-bold shadow-xs'
                      : 'bg-white border-[#E0D7C9] text-[#24211D] hover:bg-[#F7F3EB]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Storage Management Panel (PRD Section 35) */}
      <div className="bg-[#FAF8F5] border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#ECE4D8]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EAE2D5] text-[#8B3A2B] flex items-center justify-center">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
                Offline Storage Management
              </h3>
              <p className="text-xs text-[#7A7368]">
                {offlineStorageMb} MB currently cached for offline reading
              </p>
            </div>
          </div>

          <button
            onClick={handleClearOffline}
            className="px-3.5 py-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold border border-red-200 transition-colors flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Storage</span>
          </button>
        </div>

        <p className="text-xs text-[#6B6357] leading-relaxed">
          Downloaded books are stored directly in your browser's persistent cache. Removing offline downloads does not delete books from your online saved library.
        </p>
      </div>

      {/* Account Profile Details */}
      <form onSubmit={handleProfileSave} className="bg-[#FAF8F5] border border-[#E8E1D5] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-[#ECE4D8]">
          <div className="w-9 h-9 rounded-xl bg-[#EAE2D5] text-[#8B3A2B] flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display-editorial text-lg font-bold text-[#1F1C18]">
              Account Profile
            </h3>
            <p className="text-xs text-[#7A7368]">
              Update your display name and contact preferences
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7368]">
              Full Name
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#DDD3C3] bg-white text-xs text-[#24211D] focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A7368]">
              Email Address
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#DDD3C3] bg-white text-xs text-[#24211D] focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#8B3A2B] hover:bg-[#733023] text-white text-xs font-bold shadow-xs transition-colors"
          >
            Save Account Info
          </button>
        </div>
      </form>
    </div>
  );
}
