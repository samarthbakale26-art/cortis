import { useState, useEffect } from 'react';
import { 
  User, 
  Flame, 
  Target, 
  Check, 
  Bookmark, 
  Highlighter, 
  DownloadCloud, 
  Settings as SettingsIcon, 
  Award, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { PERSONAS_DATA, Persona } from '../../data/personasData';
import { StorageService } from '../../services/storageService';
import { UserProfile } from '../../types';
import { NavView } from '../Navbar';

interface ProfileViewProps {
  onNavigate: (view: NavView, payload?: string) => void;
  onOpenBook: (bookId: string) => void;
}

export function ProfileView({ onNavigate, onOpenBook }: ProfileViewProps) {
  const [profile, setProfile] = useState<UserProfile>(() => StorageService.getProfile());
  const [activePersonaId, setActivePersonaId] = useState<string>(() => StorageService.getProfile().activePersonaId || 'commuter');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(() => StorageService.getProfile().dailyGoalMinutes || 30);
  const [stats, setStats] = useState(() => StorageService.getReadingStats());

  const activePersona = PERSONAS_DATA.find(p => p.id === activePersonaId) || PERSONAS_DATA[0];

  const handleSelectPersona = (persona: Persona) => {
    setActivePersonaId(persona.id);
    setDailyGoalMinutes(persona.suggestedGoalMinutes);
    const updated = StorageService.saveProfile({
      activePersonaId: persona.id,
      dailyGoalMinutes: persona.suggestedGoalMinutes
    });
    setProfile(updated);
  };

  const handleSaveGoal = (minutes: number) => {
    setDailyGoalMinutes(minutes);
    const updated = StorageService.saveProfile({ dailyGoalMinutes: minutes });
    setProfile(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
      {/* Profile Header Banner */}
      <div className="bg-[#FAF8F5] border border-[#E8E1D5] rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-[#ECE4D8]">
          <div className="flex items-center gap-4">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#8B3A2B]/40 shadow-md"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
                  {profile.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EAE2D5] text-[#8B3A2B]">
                  {activePersona.role}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#7A7368]">
                {profile.email} &bull; Member since {new Date(profile.joinedDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('settings')}
            className="px-4 py-2.5 rounded-xl bg-[#F0EAE0] hover:bg-[#E5DCD0] text-xs font-bold text-[#4A443B] transition-colors flex items-center gap-2"
          >
            <SettingsIcon className="w-4 h-4" />
            <span>Settings & Preferences</span>
          </button>
        </div>

        {/* Reading Goal & Habit Target */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#EAE3D6] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#7A7368]">
              <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[#8B3A2B]" />
                Daily Reading Goal
              </span>
              <span className="font-bold text-[#1F1C18]">{dailyGoalMinutes} min/day</span>
            </div>
            <input
              type="range"
              min="15"
              max="120"
              step="5"
              value={dailyGoalMinutes}
              onChange={(e) => handleSaveGoal(Number(e.target.value))}
              className="w-full accent-[#8B3A2B] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#8C8477]">
              <span>15 mins</span>
              <span>60 mins</span>
              <span>120 mins</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#EAE3D6] flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Flame className="w-6 h-6 fill-amber-500 text-amber-600" />
            </div>
            <div>
              <div className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
                {stats.streakDays} Day Streak
              </div>
              <p className="text-xs text-[#7A7368]">Consistency level: Excellent</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#EAE3D6] flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Award className="w-6 h-6 text-emerald-700" />
            </div>
            <div>
              <div className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
                {stats.booksReadCount} Completed
              </div>
              <p className="text-xs text-[#7A7368]">{stats.totalPagesRead} total pages explored</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reader Persona Switcher (PRD Section 6) */}
      <div className="space-y-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B3A2B]">
            Reader Personas
          </span>
          <h2 className="font-display-editorial text-2xl sm:text-3xl font-bold text-[#1F1C18]">
            Switch Reading Archetype
          </h2>
          <p className="text-xs sm:text-sm text-[#6E675C]">
            Select the reader profile that matches your current lifestyle and reading goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PERSONAS_DATA.map(persona => {
            const isSelected = persona.id === activePersonaId;
            return (
              <div
                key={persona.id}
                onClick={() => handleSelectPersona(persona)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#EFE8DC] border-[#8B3A2B] shadow-md ring-2 ring-[#8B3A2B]/20'
                    : 'bg-[#F7F3EB] hover:bg-[#EFE7D8] border-[#E8E1D5]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={persona.avatar}
                      alt={persona.name}
                      className="w-10 h-10 rounded-full object-cover border"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-[#1F1C18]">{persona.name}</h4>
                      <span className="text-xs font-semibold text-[#8B3A2B]">{persona.role}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#635D54] leading-relaxed">
                    {persona.description}
                  </p>

                  <div className="pt-2 border-t border-[#E5DDD0] space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A8275]">
                      Key Needs:
                    </span>
                    {persona.needs.slice(0, 2).map((n, i) => (
                      <div key={i} className="text-xs text-[#554E44] flex items-start gap-1">
                        <Check className="w-3 h-3 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{n}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5DDD0]">
                  <button
                    className={`w-full py-1.5 rounded-lg text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-[#8B3A2B] text-white shadow-xs'
                        : 'bg-[#E5DDD0] text-[#4A443B] hover:bg-[#DDD3C3]'
                    }`}
                  >
                    {isSelected ? 'Active Archetype' : 'Select Archetype'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
