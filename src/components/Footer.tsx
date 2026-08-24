import { BookOpen, WifiOff, Feather, ArrowUp } from 'lucide-react';
import { NavView } from './Navbar';

interface FooterProps {
  onNavigate: (view: NavView, payload?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#24211D] text-[#E5DFD5] border-t border-[#38332D] pt-16 pb-24 lg:pb-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Quote & Brand Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#38332D]">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#8B3A2B] text-white flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-display-editorial text-2xl font-bold tracking-tight text-white">
                CORTIS
              </span>
            </div>
            <p className="text-sm text-[#ABA295] leading-relaxed max-w-md">
              A serene digital sanctuary for discovering, reading, and treasuring timeless literature. Designed for pure reading immersion — online or offline, anywhere your journey takes you.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#8C8477]">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>All titles in this demo are legally available in the public domain.</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/90 mb-4">
                Explore Library
              </h4>
              <ul className="space-y-2.5 text-xs text-[#ABA295]">
                <li>
                  <button onClick={() => onNavigate('explore')} className="hover:text-white transition-colors">
                    Featured Titles
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('genres')} className="hover:text-white transition-colors">
                    Genre Collections
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('explore', 'classics')} className="hover:text-white transition-colors">
                    Literary Classics
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('explore', 'short-reads')} className="hover:text-white transition-colors">
                    Short Reads
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/90 mb-4">
                Reader Features
              </h4>
              <ul className="space-y-2.5 text-xs text-[#ABA295]">
                <li>
                  <button onClick={() => onNavigate('offline')} className="hover:text-white transition-colors">
                    Offline Reading Mode
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('library')} className="hover:text-white transition-colors">
                    Personal Shelves
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('history')} className="hover:text-white transition-colors">
                    Reading Statistics & Streaks
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('settings')} className="hover:text-white transition-colors">
                    Typography & Theme Setup
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/90 mb-4">
                About Cortis
              </h4>
              <ul className="space-y-2.5 text-xs text-[#ABA295]">
                <li>
                  <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                    Digital Library Philosophy
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('profile')} className="hover:text-white transition-colors">
                    Reader Personas
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('settings')} className="hover:text-white transition-colors">
                    Storage Manager
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#827A6E]">
          <p>© {new Date().getFullYear()} Cortis Digital Library. Discover. Read. Save. Read Anywhere.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2E2A25] hover:bg-[#3B362F] text-[#DDD5C7] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
