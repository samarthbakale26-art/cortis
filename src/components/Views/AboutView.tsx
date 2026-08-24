import { BookOpen, DownloadCloud, Sparkles, ShieldCheck, Heart, Layers, ArrowRight } from 'lucide-react';
import { NavView } from '../Navbar';

interface AboutViewProps {
  onNavigate: (view: NavView) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const principles = [
    {
      title: '1. Reading First',
      desc: 'The interface is strictly designed around the written word. We eliminate commercial clutter, shopping carts, and flash sales.'
    },
    {
      title: '2. Discovery Without Overload',
      desc: 'Thoughtfully curated recommendations and genre groupings guide you toward profound stories without endless algorithmic noise.'
    },
    {
      title: '3. Offline by Design',
      desc: 'Offline reading is a fundamental pillar, not an afterthought. Save whole books in one tap to read on subways, flights, or off-grid travels.'
    },
    {
      title: '4. Editorial, Not Commercial',
      desc: 'Cortis treats books as living cultural works to be explored and cherished, never as commoditized checkout carts.'
    },
    {
      title: '5. Personal Bookshelf',
      desc: 'Organize shelves, track reading streaks, attach annotations to passages, and return to your exact reading spot across sessions.'
    },
    {
      title: '6. Highly Accessible',
      desc: 'Full typography controls: specialized dyslexia-friendly fonts, custom line height, warm sepia and midnight OLED themes.'
    },
    {
      title: '7. Calm Aesthetic',
      desc: 'Warm ivory paper tones and subtle typography evoke the quiet dignity of a historic library.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12 pb-12">
      {/* Manifesto Header */}
      <div className="text-center space-y-4 pt-4">
        <div className="w-12 h-12 rounded-2xl bg-[#8B3A2B] text-white flex items-center justify-center mx-auto shadow-md">
          <BookOpen className="w-6 h-6" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#8B3A2B]">
          The Cortis Philosophy
        </span>
        <h1 className="font-display-editorial text-3xl sm:text-5xl font-bold text-[#1F1C18] tracking-tight">
          A library that travels with you.
        </h1>
        <p className="text-base sm:text-lg text-[#615A4F] leading-relaxed max-w-2xl mx-auto font-serif-book">
          "Discover. Read. Save. Read Anywhere."
        </p>
      </div>

      {/* Vision Card */}
      <div className="bg-[#FAF8F5] border border-[#E8E1D5] rounded-3xl p-6 sm:p-10 space-y-6">
        <h2 className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
          Why Cortis Exists
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-[#474137] leading-relaxed font-serif-book">
          <p>
            In a digital world dominated by noisy social feeds, intrusive banner ads, and aggressive storefront checkouts, the serene pleasure of uninterrupted reading has become rare.
          </p>
          <p>
            Cortis was conceived to restore the timeless atmosphere of a physical library to the digital screen. Here, there are no shopping carts, no checkout gates, and no flash discounts. Instead, you enter a calm sanctuary dedicated purely to words, thought, and discovery.
          </p>
          <p>
            Crucially, Cortis recognizes that true mobility requires offline resilience. By integrating local cache storage directly into your browser, your entire bookshelf travels with you on morning commutes, remote trains, and transcontinental flights.
          </p>
        </div>
      </div>

      {/* Core Design Principles (PRD Section 59) */}
      <div className="space-y-6">
        <h3 className="font-display-editorial text-2xl font-bold text-[#1F1C18]">
          Our 7 Guiding Principles
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {principles.map((p, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-2"
            >
              <h4 className="font-bold text-sm text-[#1F1C18]">{p.title}</h4>
              <p className="text-xs text-[#635D54] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright & Legal Compliance Card (PRD Section 55) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#ECE5D8] border border-[#DDD3C0] space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A7163]">
          <ShieldCheck className="w-4 h-4 text-emerald-800" />
          <span>Copyright & Content Integrity</span>
        </div>
        <h3 className="font-display-editorial text-xl font-bold text-[#1F1C18]">
          Public Domain & Open Culture
        </h3>
        <p className="text-xs sm:text-sm text-[#5E574D] leading-relaxed">
          Cortis strictly respects copyright law. All titles hosted within this digital library demonstration are in the public domain or openly licensed for free digital dissemination. We do not circumvent DRM or host unauthorized content.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="text-center pt-4">
        <button
          onClick={() => onNavigate('explore')}
          className="px-8 py-3.5 rounded-xl bg-[#8B3A2B] hover:bg-[#733023] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2"
        >
          <span>Begin Reading</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
