import { useState, useEffect, useMemo, MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MapPin,
  CheckCircle2,
  Circle,
  Clock,
  Utensils,
  Sunset,
  Palmtree,
  Navigation,
  ChevronDown,
  ChevronUp,
  X,
  Sun,
  Moon,
  CloudRain,
  ExternalLink,
  Car,
  RotateCcw,
  Languages,
  Compass,
  ArrowRight,
  Info
} from 'lucide-react';
import { ITINERARY_DATA, LOGISTICS_TIPS, ItineraryItem, Phrase } from './data';
import MangaloreCityImg from './assets/images/NammaKudla.jpg';
import LogoImg from './assets/images/Screenshot_2026-06-23_213845-removebg-preview.png';

export default function App() {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [visitedItems, setVisitedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('kudla_explorer_visited');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Dark mode state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('kudla_explorer_dark');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const [isLogisticsOpen, setIsLogisticsOpen] = useState(false);
  const [logisticsTab, setLogisticsTab] = useState<'auto' | 'weather' | 'phrases'>('auto');
  const [activePhraseCategory, setActivePhraseCategory] = useState<string>('Greetings & Essentials');

  // Sync visited to localStorage
  useEffect(() => {
    localStorage.setItem('kudla_explorer_visited', JSON.stringify(visitedItems));
  }, [visitedItems]);

  // Sync dark mode to localStorage and classList with exact requested palette
  useEffect(() => {
    localStorage.setItem('kudla_explorer_dark', JSON.stringify(darkMode));
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = '#E0E0E0';
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      document.body.style.backgroundColor = '#FDFBF7';
      document.body.style.color = '#1A1A1A';
    }
  }, [darkMode]);

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleVisited = (id: string, e?: MouseEvent) => {
    if (e) e.stopPropagation(); // prevent card toggle expansion
    setVisitedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const markAsVisitedOnDirection = (id: string) => {
    setVisitedItems(prev => ({
      ...prev,
      [id]: true
    }));
  };

  const resetProgress = () => {
    if (window.confirm('Do you want to reset your travel progress?')) {
      setVisitedItems({});
      setExpandedItems({});
    }
  };

  const activeItinerary = useMemo(() => {
    return ITINERARY_DATA[activeDay];
  }, [activeDay]);

  // Statistics
  const stats = useMemo(() => {
    const day1Items = ITINERARY_DATA.day1.filter(item => !item.isBuffer);
    const day2Items = ITINERARY_DATA.day2.filter(item => !item.isBuffer);
    const totalCount = day1Items.length + day2Items.length;

    const visitedCount = Object.keys(visitedItems).filter(id => {
      // confirm it is a real non-buffer location
      return visitedItems[id] && !id.includes('buf');
    }).length;

    const percent = totalCount > 0 ? Math.round((visitedCount / totalCount) * 100) : 0;
    return { visitedCount, totalCount, percent };
  }, [visitedItems]);

  // Get Lucide Icon based on activity details
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'food':
        return <Utensils className="w-5 h-5 text-[#006D77] dark:text-[#83C5BE]" />;
      case 'beach':
        return <Sunset className="w-5 h-5 text-[#006D77] dark:text-[#83C5BE]" />;
      case 'culture':
        return <Compass className="w-5 h-5 text-[#006D77] dark:text-[#83C5BE]" />;
      case 'buffer':
      case 'transit':
        return <Navigation className="rotate-45 w-4 h-4 text-[#D4AF37]" />;
      default:
        return <Palmtree className="w-5 h-5 text-[#006D77] dark:text-[#83C5BE]" />;
    }
  };

  // Color theme helpers based on state (WCAG AA Compliant, Luxury Minimalist Sand & Charcoal Slate)
  const c = {
    bg: darkMode ? 'bg-[#121212] text-[#F5F5F5]' : 'bg-[#FDFBF7] text-[#212121]',
    card: darkMode
      ? 'bg-[#1E1E1E] border border-[#333333] text-[#F5F5F5] shadow-[0_4px_6px_rgba(0,0,0,0.1)] rounded-xl'
      : 'bg-white border-2 border-[#D1D1D1] text-[#212121] shadow-[0_4px_6px_rgba(0,0,0,0.1)] rounded-xl',
    accent: darkMode ? 'bg-[#292929]' : 'bg-[#FDFBF7]',
    border: darkMode ? 'border-[#333333]' : 'border-2 border-[#D1D1D1]',
    textMain: darkMode ? 'text-[#F5F5F5]' : 'text-[#212121]',
    textMuted: darkMode ? 'text-neutral-300 font-semibold' : 'text-[#4A4A4A] font-semibold',
    titleSerif: darkMode ? 'text-[#F5F5F5] font-serif' : 'text-[#212121] font-serif',
    tipBox: darkMode ? 'bg-[#1E1E1E] border-amber-900/30' : 'bg-[#C5A059]/10 border-[#C5A059]/30',
    badgeTulu: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
    badgeKannada: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-semibold',
    badgeMalayalam: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-semibold',
    badgeEnglish: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20 font-semibold',
  };

  return (
    <div className={`min-h-screen ${c.bg} flex flex-col items-center justify-start transition-colors duration-300 antialiased selection:bg-[#EDC9AF] selection:text-[#333]`}>

      {/* Hero Image Section */}
      <div className="relative w-full h-[40vh] sm:h-[50vh] min-h-[300px]">
        <img
          src={MangaloreCityImg}
          alt="Mangalore City"
          className="w-full h-full object-cover"
        />
        {/* Gradient blend at the bottom */}
        <div
          className="absolute inset-0"
          style={{
            background: darkMode
              ? 'linear-gradient(to top, #121212 0%, transparent 50%)'
              : 'linear-gradient(to top, #FDFBF7 0%, transparent 50%)'
          }}
        />
      </div>

      {/* Container fitting both laptop large screen as well as mobile frames */}
      <div className="w-full max-w-6xl mx-auto px-4 py-4 sm:py-8 -mt-16 relative z-10">

        {/* Main Grid Layout - Dual-column on desktop, Flowing column on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* LEFT COLUMN: BRANDING, STATUS, AND PERMANENT DOCKED LOGISTICS ON LAPTOPS */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">

            {/* Header / Info Panel Card */}
            <div className={`border rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,109,119,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-neutral-200/50 dark:border-emerald-950/40 ${c.card} transition-colors duration-300`}>
              {/* Backlight top strip */}
              <div className="h-2 bg-gradient-to-r from-[#006D77] via-[#D4AF37] to-[#83C5BE]" />

              <div className="p-6 space-y-5">
                {/* Branding and Dark Mode Switch */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3.5">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[#006D77] dark:bg-[#005a63] text-white shadow-md shadow-teal-700/10 shrink-0 border border-teal-400/20 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-40" />
                      <img src={LogoImg} alt="Kudla Explorer Logo" className="w-8 h-8 object-contain relative z-10" />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold tracking-tight font-serif text-[#006D77] dark:text-[#83C5BE] leading-none flex items-center gap-1">
                        Kudla <span className="text-[#D4AF37] italic font-normal">Explorer</span>
                      </h1>
                      <div className="flex items-center space-x-1.5 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <p className="text-[8.5px] uppercase tracking-widest text-[#006D77]/80 dark:text-gray-400 font-extrabold">
                          Coastal Digital Concierge
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dark Mode Toggle Switch */}
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2.5 rounded-xl bg-black/5 dark:bg-white/10 text-gray-700 dark:text-[#D4AF37] hover:scale-105 active:scale-95 transition-all outline-none"
                    title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  >
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                </div>

                {/* Progress Tracking Section */}
                <div className={`${c.accent} p-5 rounded-2xl border-2 border-[#D1D1D1] dark:border-[#333333] space-y-4`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono font-black uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Journey Pulse
                    </span>
                    {stats.percent > 0 && (
                      <button
                        onClick={resetProgress}
                        className="text-xs font-bold text-[#006D77] dark:text-[#83C5BE] hover:underline flex items-center space-x-1"
                        title="Reset all progress"
                      >
                        <RotateCcw className="w-3" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-serif font-black tracking-tight block">
                        {stats.visitedCount} <span className="text-sm font-sans font-semibold text-neutral-500 dark:text-neutral-400">/ {stats.totalCount} DESTS</span>
                      </span>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 font-bold uppercase tracking-wider mt-0.5">Destinations Complete</p>
                    </div>

                    {/* Dual-layered metallic progress ring */}
                    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white to-[#E8C29E]/10 dark:from-neutral-800 dark:to-neutral-900 shadow-inner border border-neutral-300/10 dark:border-neutral-700/20" />
                      <svg className="w-full h-full transform -rotate-90 relative z-10 drop-shadow-[0_2px_6px_rgba(0,109,119,0.12)]">
                        <defs>
                          <linearGradient id="conciergeTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#006D77" />
                            <stop offset="100%" stopColor="#83C5BE" />
                          </linearGradient>
                          <radialGradient id="metallicReflection" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
                            <stop offset="100%" stopColor="rgba(0,0,0,0.05)" />
                          </radialGradient>
                        </defs>
                        {/* Background track circle */}
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          fill="transparent"
                          stroke={darkMode ? "#1F2522" : "#F4ECE4"}
                          strokeWidth="5"
                        />
                        {/* Dynamic colorful path */}
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          fill="transparent"
                          stroke="url(#conciergeTeal)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={2 * Math.PI * 26}
                          strokeDashoffset={2 * Math.PI * 26 * (1 - stats.percent / 100)}
                          className="transition-all duration-700 ease-out"
                        />
                        {/* Subtle gloss overlay */}
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          fill="url(#metallicReflection)"
                          stroke="transparent"
                        />
                      </svg>
                      {/* Percent in center matching elegant typeface */}
                      <span className="absolute z-20 text-xs font-sans font-black tracking-tight text-[#006D77] dark:text-[#83C5BE]">{stats.percent}%</span>
                    </div>
                  </div>

                  {/* Refined Mustard-Gold Tip Box */}
                  <div className="bg-[#D4AF37]/10 dark:bg-[#D4AF37]/5 border-2 border-[#D4AF37]/30 dark:border-[#D4AF37]/20 rounded-xl p-4 flex items-start space-x-2.5 shadow-sm">
                    <Info className="w-5 h-5 text-amber-600 dark:text-[#D4AF37] shrink-0 mt-0.5" />
                    <p className="text-[14px] font-bold text-amber-950 dark:text-amber-200 leading-relaxed font-sans">
                      Tap the circle checkmark left of itinerary cards to flag completed locations as you explore.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* LAPTOP ONLY: DOCKED GUIDE AND TRANSLATOR TILES */}
            <div className="hidden lg:block space-y-4">
              <div className={`border rounded-2xl overflow-hidden shadow-md p-5 ${c.card}`}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#006D77] dark:text-[#83C5BE] mb-4 flex items-center space-x-2 font-mono">
                  <Car className="w-4 h-4" />
                  <span>Rickshaws & Weather</span>
                </h3>

                {/* Auto Rickshaw Guide */}
                <div className="space-y-4">
                  <div className={`p-4 rounded-xl ${c.accent} border-2 border-[#D1D1D1] dark:border-[#333333] relative overflow-hidden`}>
                    <h4 className="font-bold text-[#006D77] dark:text-[#4A909E] text-xs uppercase tracking-wider mb-2.5 font-sans">
                      Official Kudla Autos (Strict Meter)
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-[13px] font-sans pb-2 border-b border-neutral-200/50 dark:border-neutral-800">
                      <div>
                        <span className="text-[10px] text-neutral-500 dark:text-neutral-400 uppercase tracking-widest block font-extrabold mb-1">Min Fare</span>
                        <span className="text-[16px] font-black">{LOGISTICS_TIPS.autoFare.minimum}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 dark:text-neutral-400 uppercase tracking-widest block font-extrabold mb-1">Per Km</span>
                        <span className="text-[16px] font-black">{LOGISTICS_TIPS.autoFare.perKm}</span>
                      </div>
                    </div>
                    <p className="text-[16px] text-[#4A4A4A] dark:text-neutral-300 mt-3 font-semibold leading-relaxed">
                      {LOGISTICS_TIPS.autoFare.nightSurcharge}
                    </p>
                  </div>

                  {/* Weather Info */}
                  <div className={`p-4 rounded-xl ${c.accent} border-2 border-[#D1D1D1] dark:border-[#333333] space-y-3`}>
                    <h4 className="font-bold text-[#006D77] dark:text-[#4A909E] text-xs uppercase tracking-wider font-sans">
                      Climate & Hydration
                    </h4>
                    <div className="flex justify-between text-[16px] font-bold pb-2 border-b border-neutral-200/50 dark:border-neutral-800">
                      <span>Temp: <strong className="font-black text-rose-500 dark:text-rose-400">{LOGISTICS_TIPS.weather.temp}</strong></span>
                      <span>Humidity: <strong className="font-black text-blue-500 dark:text-blue-400">{LOGISTICS_TIPS.weather.humidity}</strong></span>
                    </div>
                    <p className="text-[16px] text-[#4A4A4A] dark:text-neutral-300 leading-relaxed font-semibold">
                      {LOGISTICS_TIPS.weather.essentialTip}
                    </p>
                  </div>
                </div>
              </div>

              {/* DOCKED MULTILINGUAL DICTIONARY (English, Tulu, Kannada and Malayalam - Grouped by Intent) */}
              <div className={`border p-5 ${c.card} shadow-md`}>
                <div className="flex items-center space-x-2.5 mb-2">
                  <Languages className="w-5 h-5 text-[#006D77] dark:text-[#4A909E]" />
                  <h3 className="text-sm font-sans font-black uppercase tracking-wider text-[#006D77] dark:text-[#4A909E]">
                    Kudla Polyglot Guide
                  </h3>
                </div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-4">
                  Select Travel Intent for Instant local phrases
                </p>

                {/* Intent/Category Pill List */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {['Greetings & Essentials', 'Transportation & Navigation', 'Dining & Ordering', 'Emergency & Assistance'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActivePhraseCategory(cat)}
                      className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-wider rounded-lg transition-all border outline-none duration-150 ${activePhraseCategory === cat
                        ? 'bg-[#006D77] dark:bg-[#4A909E] text-white border-transparent shadow-sm'
                        : `bg-transparent hover:bg-black/5 dark:hover:bg-white/5 border-neutral-200 dark:border-neutral-800 text-gray-500`
                        }`}
                    >
                      {cat.split(' & ')[0]}
                    </button>
                  ))}
                </div>

                {/* Table for Phrases - Bold Header Row, Highly Spaced Columns, Strong Legibility */}
                <div className="overflow-x-auto border-2 border-[#D1D1D1] dark:border-[#333333] rounded-xl shadow-sm">
                  <table className="w-full text-left border-collapse min-w-[500px]">
                    <thead>
                      <tr className="bg-[#1A1A1A] dark:bg-neutral-900 border-b-2 border-neutral-300 dark:border-neutral-800 text-white text-[11px] uppercase tracking-wider font-mono">
                        <th className="py-4.5 px-4 font-black">English Meaning</th>
                        <th className="py-4.5 px-4 font-black text-orange-400">Tulu</th>
                        <th className="py-4.5 px-4 font-black text-amber-500">Kannada</th>
                        <th className="py-4.5 px-4 font-black text-emerald-400">Malayalam</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                      {LOGISTICS_TIPS.phrases
                        .filter(ph => ph.category === activePhraseCategory)
                        .map((ph, idx) => (
                          <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-zinc-800/40 transition-colors">
                            <td className="py-4.5 px-4 font-bold text-[#212121] dark:text-[#F5F5F5] text-[16px]">
                              <span>"{ph.english}"</span>
                              <span className="block text-[11px] text-[#4A4A4A] dark:text-neutral-400 font-bold italic mt-1.5 font-sans leading-none">
                                Phonetic: {ph.pronunciation}
                              </span>
                            </td>
                            <td className="py-4.5 px-4 font-black text-[#212121] dark:text-[#F5F5F5] text-[16px] tracking-wide">
                              {ph.tulu}
                            </td>
                            <td className="py-4.5 px-4 font-black text-[#212121] dark:text-[#F5F5F5] text-[16px] tracking-wide">
                              {ph.kannada}
                            </td>
                            <td className="py-4.5 px-4 font-black text-[#212121] dark:text-[#F5F5F5] text-[16px] tracking-wide">
                              {ph.malayalam}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: ITINERARY TIMELINE & DYNAMIC CONTROLS */}
          <div className="lg:col-span-8 space-y-6">

            {/* Beautiful Custom Info Box for the Temple Morning Starts with Warm Deep Accents */}
            <div className={`p-5 border-2 rounded-3xl flex flex-col sm:flex-row items-center sm:items-start gap-4 transition-all duration-300 bg-gradient-to-br from-[#FFF9F2] via-white to-[#FDF8F3] dark:from-[#231C13] dark:via-[#1A201C] dark:to-[#121513] border-amber-500/30 dark:border-amber-950/45 shadow-xl shadow-amber-900/5`}>
              <div className="shrink-0">
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#9B6B1F] via-[#D4AF37] to-[#F59E0B] flex items-center justify-center shadow-lg shadow-amber-500/20 border border-amber-300/30 overflow-hidden">
                  <div className="absolute inset-2.5 rounded-full border border-white/20 flex items-center justify-center">
                    {/* Sunrise inspired glowing source instead of hands */}
                    <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#fff] animate-pulse" />
                    <span className="absolute w-6 h-6 rounded-full border border-dashed border-white/15 animate-spin-slow" />
                  </div>
                  {/* Stylized Morning Temple roof architecture on top */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-neutral-900 absolute top-2.5 shrink-0 opacity-80" strokeWidth="1.5">
                    <path d="M12 2l-6 5h12l-6-5z" fill="rgba(255,255,255,0.15)" />
                    <path d="M4 11h16M7 11v8m5-8v8m5-8v8M3 19h18" />
                  </svg>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20" />
                </div>
              </div>

              <div className="space-y-2 text-center sm:text-left flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <h3 className="font-serif font-black text-[18px] text-amber-800 dark:text-[#E9D7C1] tracking-tight">
                    🌅 Optional Early Morning Temple Starts
                  </h3>
                  <div className="inline-flex self-center sm:self-start">
                    <span className="bg-[#1A1A1A] text-white dark:bg-amber-500/10 dark:text-amber-400 px-3 py-1 rounded-lg font-mono font-bold tracking-wider text-[11px] border border-neutral-400/30 dark:border-amber-500/20">
                      07:00 AM
                    </span>
                  </div>
                </div>
                <p className="text-[16px] text-[#4A4A4A] dark:text-neutral-300 leading-relaxed font-semibold font-sans">
                  Both days are loaded with iconic temple tracks for deep coastal immersion. Start your pilgrimage early at <strong>07:00 AM</strong> to participate in early morning rituals and beat the intense coastal heat.
                </p>
              </div>
            </div>

            {/* Day switch indicator with Refined Typography and Sleek Toggle */}
            <div className={`border-2 rounded-2xl p-5 md:p-6 ${c.card} flex flex-col md:flex-row items-center justify-between gap-5 shadow-[0_4px_6px_rgba(0,0,0,0.1)] transition-all`}>

              <div className="flex flex-col text-center md:text-left">
                <span className="text-[12px] font-sans tracking-widest text-[#006D77] dark:text-[#E9D7C1] uppercase font-black">
                  Active Adventure Roadmap
                </span>
                <h2 className="text-xl md:text-2xl font-serif font-black tracking-tight mt-1 text-[#212121] dark:text-[#F5F5F5]">
                  {activeDay === 'day1' ? 'Day 1: Saturday Coastal & Sea Classics' : 'Day 2: Sunday Sacred Rocks & Springs'}
                </h2>
              </div>

              {/* Sleek Single Horizontal Unit Segmented Day switch bar with Soft Edges */}
              <div className="w-full md:w-auto flex bg-neutral-100 dark:bg-neutral-800/40 p-1.5 rounded-xl border border-neutral-200/40 dark:border-neutral-800" id="day-switcher-responsive">
                <button
                  onClick={() => setActiveDay('day1')}
                  className={`relative flex-1 md:flex-none px-6 py-2.5 text-xs font-black rounded-xl transition-all duration-300 outline-none select-none flex items-center justify-center space-x-1 ${activeDay === 'day1'
                    ? 'text-gray-950 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 shadow-[0_4px_15px_rgba(212,175,55,0.3)] border border-amber-300/40 relative overflow-hidden font-serif'
                    : 'text-[#4A4A4A] dark:text-gray-400 hover:text-gray-200 bg-transparent font-sans'
                    }`}
                >
                  <span className="relative z-10">Saturday</span>
                </button>
                <button
                  onClick={() => setActiveDay('day2')}
                  className={`relative flex-1 md:flex-none px-6 py-2.5 text-xs font-black rounded-xl transition-all duration-300 outline-none select-none flex items-center justify-center space-x-1 ${activeDay === 'day2'
                    ? 'text-gray-950 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 shadow-[0_4px_15px_rgba(212,175,55,0.3)] border border-amber-300/40 relative overflow-hidden font-serif'
                    : 'text-[#4A4A4A] dark:text-gray-400 hover:text-gray-200 bg-transparent font-sans'
                    }`}
                >
                  <span className="relative z-10">Sunday</span>
                </button>
              </div>

            </div>

            {/* Timeline Wrapper (Responsive spacing) */}
            <div className="relative pl-2 sm:pl-4 py-2">
              <div className="absolute left-[30px] top-4 bottom-8 w-0.5 border-l-2 border-dashed border-[#A0A0A0] dark:border-neutral-700 pointer-events-none" />

              <AnimatePresence mode="popLayout">
                {activeItinerary.map((item, index) => {
                  const isVisited = visitedItems[item.id] || false;
                  const isExpanded = expandedItems[item.id] || false;

                  // Render Buffer/Transit blocks in elegant tiny cards
                  if (item.isBuffer) {
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.25, delay: index * 0.05 }}
                        className="mb-6 ml-14 flex items-center"
                        id={item.id}
                      >
                        {/* Bullet */}
                        <span className="absolute left-[24px] flex items-center justify-center w-3 h-3 rounded-full bg-[#D4AF37] border-2 border-white dark:border-[#1E1E1E] shadow-sm" />

                        <div className={`px-4 py-2 rounded-xl text-xs font-bold text-[#D4AF37] uppercase tracking-wider font-mono flex items-center space-x-2 border-2 border-[#D1D1D1] dark:border-[#333333] ${darkMode ? 'bg-[#1E1E1E]' : 'bg-white'}`}>
                          <Navigation className="rotate-45 w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{item.time} • {item.shortDescription}</span>
                        </div>
                      </motion.div>
                    );
                  }

                  // Render Standard Itinerary Cards
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.98, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.04 }}
                      id={item.id}
                      className={`relative mb-6 ml-14 group transition-all duration-300 ${isVisited ? 'opacity-40 grayscale-[15%]' : ''
                        }`}
                    >
                      {/* Interactive Floating Checklist Toggle Badge on Timeline Line */}
                      <button
                        onClick={(e) => toggleVisited(item.id, e)}
                        className={`absolute -left-[42px] top-4 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all shadow-sm ${isVisited
                          ? 'bg-[#006D77] border-2 border-[#006D77] text-white'
                          : 'bg-white dark:bg-[#1E1E1E] border-2 border-[#A0A0A0] text-[#A0A0A0] hover:border-[#006D77] hover:text-[#006D77]'
                          }`}
                        title={isVisited ? 'Mark as active' : 'Mark as Visited'}
                      >
                        {isVisited ? (
                          <CheckCircle2 className="w-5 h-5 text-white stroke-[3.5]" />
                        ) : (
                          <Circle className="w-4 h-4 hover:text-[#006D77] stroke-[2.2]" />
                        )}
                      </button>

                      {/* Travel Itinerary Body Box */}
                      <div
                        onClick={() => toggleExpand(item.id)}
                        className={`border-2 rounded-2xl cursor-pointer transition-all duration-200 overflow-hidden ${c.card} ${isExpanded
                          ? 'ring-2 ring-[#006D77]/40 border-[#006D77]'
                          : 'hover:border-neutral-400 dark:hover:border-neutral-600'
                          }`}
                      >
                        {/* Header Details */}
                        <div className="p-4 select-none">
                          <div className="flex items-center justify-between mb-2 pb-1 border-b border-neutral-100 dark:border-neutral-800">
                            <span className="text-[14px] sm:text-[15px] font-black text-[#006D77] dark:text-[#D4AF37] uppercase tracking-wider font-mono">
                              {item.time} {item.id.includes('mangaladevi') || item.id.includes('kadri') ? '🌅 7 AM OPTIONAL' : ''}
                            </span>

                            {/* Checkbox text indicator */}
                            {isVisited && (
                              <span className="text-[10px] bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-black font-mono">
                                COMPLETED
                              </span>
                            )}
                          </div>

                          <div className="flex items-start justify-between">
                            <div className="flex space-x-3 items-center mr-2">
                              <div className="p-2.5 rounded-lg bg-[#006D77]/5 dark:bg-[#83C5BE]/5 border-2 border-[#D1D1D1] dark:border-[#333333] shrink-0">
                                {getActivityIcon(item.type)}
                              </div>
                              <div>
                                <h3 className={`font-serif text-[18px] sm:text-[20px] tracking-tight leading-snug ${isVisited ? 'line-through text-neutral-400 dark:text-neutral-500 font-bold' : 'font-black text-[#212121] dark:text-[#F5F5F5]'
                                  }`}>
                                  {item.title}
                                </h3>
                                {item.subtitle && (
                                  <p className="text-[16px] text-[#4A4A4A] dark:text-neutral-300 font-semibold font-sans mt-0.5">
                                    {item.subtitle}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="text-[#006D77]/60 dark:text-gray-400 mt-1 shrink-0 group-hover:text-[#D4AF37] transition-colors">
                              {isExpanded ? (
                                <ChevronUp className="w-5 h-5 stroke-[2.5]" />
                              ) : (
                                <ChevronDown className="w-5 h-5 stroke-[2.5]" />
                              )}
                            </div>
                          </div>

                          {!isExpanded && (
                            <p className="text-[16px] text-[#4A4A4A] dark:text-neutral-300 mt-3.5 line-clamp-2 italic pl-1 leading-relaxed font-semibold">
                              {item.shortDescription}
                            </p>
                          )}
                        </div>

                        {/* Expanding Photo & Action Drawer */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden border-t-2 border-[#D1D1D1] dark:border-[#333333] bg-gradient-to-b from-transparent to-[#FDF8F3]/5"
                            >

                              {/* Visual photo attachment */}
                              {item.image && (
                                <div className="relative h-48 w-full bg-black/10 flex items-center justify-center overflow-hidden">
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className={`w-full h-full object-cover transition-all duration-300 ${isVisited ? 'grayscale opacity-60 scale-100' : 'group-hover:scale-102 duration-700'
                                      }`}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
                                  <span className="absolute bottom-3 left-3 text-[10px] text-white bg-[#006D77] font-black tracking-widest px-3 py-1 roundeduppercase font-mono">
                                    {item.type}
                                  </span>
                                </div>
                              )}

                              {/* Detailed Description */}
                              <div className="p-4 space-y-4">
                                <p className="text-[16px] text-[#4A4A4A] dark:text-[#E0E0E0] font-semibold leading-relaxed font-sans">
                                  {item.description}
                                </p>

                                {/* Map Navigator Block */}
                                {item.mapUrl && (
                                  <div className={`p-4 rounded-xl flex items-center justify-between border-2 border-[#D1D1D1] dark:border-[#333333] ${c.accent}`}>
                                    <div className="flex items-center space-x-3.5">
                                      <div className="w-10 h-10 bg-[#006D77]/10 rounded-lg flex items-center justify-center text-[#006D77] dark:text-[#83C5BE]">
                                        <MapPin className="w-5 h-5" />
                                      </div>
                                      <div>
                                        <div className="text-[11px] font-black text-[#006D77] dark:text-[#83C5BE] tracking-wider uppercase font-mono">
                                          Geographic Anchor
                                        </div>
                                        <div className="text-[16px] font-bold truncate max-w-[180px] sm:max-w-xs text-[#212121] dark:text-[#F5F5F5]">
                                          {item.subtitle || item.title}
                                        </div>
                                      </div>
                                    </div>

                                    <a
                                      href={item.mapUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => markAsVisitedOnDirection(item.id)}
                                      className="px-3.5 py-2 bg-[#006D77] hover:bg-[#005a63] text-white font-black text-xs rounded-lg tracking-wide transition-all flex items-center shrink-0 shadow-sm border-b-2 border-[#004a52]"
                                    >
                                      Directions
                                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                                    </a>
                                  </div>
                                )}

                                {/* Footer Action Links */}
                                <div className="flex gap-3 pt-2.5 border-t-2 border-neutral-200/50 dark:border-neutral-800">
                                  {item.mapUrl && (
                                    <a
                                      href={item.mapUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() => markAsVisitedOnDirection(item.id)}
                                      className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 bg-[#006D77] text-white rounded-xl text-[14px] font-black tracking-normal transition-all text-center shadow-sm border-b-2 border-[#004a52] active:translate-y-0.5"
                                    >
                                      <Navigation className="w-4 h-4 rotate-45" />
                                      <span>Navigate Route Map</span>
                                    </a>
                                  )}

                                  {item.additionalLinkText && item.additionalLinkUrl && (
                                    <a
                                      href={item.additionalLinkUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-4 border-2 border-[#D1D1D1] dark:border-neutral-800 text-[#006D77] dark:text-[#83C5BE] hover:bg-black/5 dark:hover:bg-white/5 text-[14px] font-black py-3 rounded-xl transition-all flex items-center justify-center bg-white dark:bg-transparent"
                                    >
                                      <ExternalLink className="w-4 h-4 mr-1.5" />
                                      <span className="truncate">{item.additionalLinkText}</span>
                                    </a>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </div>

        {/* MOBILE OR TABLET ONLY COLLAPSED FLOATING ACTION SHEET CONTROLS */}
        <div className="lg:hidden fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsLogisticsOpen(true)}
            className="w-16 h-16 bg-white dark:bg-zinc-950 rounded-full shadow-[0_15px_35px_rgba(212,175,55,0.3)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center border-2 border-[#D4AF37] hover:border-amber-400 dark:border-[#D4AF37]/95 transition-all hover:scale-105 active:scale-95 cursor-pointer outline-none relative group"
          >
            {/* Shimmer effect inside the FAB */}
            <div className="absolute inset-0.5 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-60 pointer-events-none" />
            <div className="relative">
              <Car className="w-5 h-5 text-[#D4AF37] stroke-[2.2]" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-zinc-950 animate-pulse" />
            </div>
            <span className="text-[8px] uppercase font-black text-gray-800 dark:text-[#D4AF37] tracking-widest mt-1">
              GUIDE
            </span>
          </button>
        </div>

        {/* Dynamic footer matching general layout */}
        <footer className={`mt-12 p-6 border-t text-center sm:flex sm:justify-between sm:items-center ${c.border} text-xs ${c.textMuted}`}>
          <div>
            <p className="font-bold uppercase tracking-wider mb-1 sm:mb-0">
              © 2026 Kudla Explorer Terminal
            </p>
            <p className="text-[10px] text-gray-400">Perfectly fitted for High-DPI screens, mobile ricks, and desktop dashboards.</p>
          </div>
          <div className="mt-3 sm:mt-0 flex items-center justify-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-bold uppercase tracking-wider font-mono text-[9px]">
              Offline Database & Live Coordinates Ready
            </span>
          </div>
        </footer>

        {/* LOGISTICS SLIDE-UP DRAWER MODAL SHEET (FOR MOBILE VIEWPORTS) */}
        <AnimatePresence>
          {isLogisticsOpen && (
            <>
              {/* Cover transparent clickable layer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsLogisticsOpen(false)}
                className="fixed inset-0 bg-black/70 z-40 cursor-pointer"
              />

              {/* Slided up sheet */}
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className={`fixed bottom-0 left-0 right-0 max-h-[85%] rounded-t-3xl shadow-2xl z-50 flex flex-col overflow-hidden border-t ${c.border} ${darkMode ? 'bg-[#1A201C] text-white' : 'bg-white text-gray-800'}`}
              >

                {/* Visual drag handle top segment */}
                <div
                  className="py-3 flex justify-center items-center cursor-pointer border-b border-gray-500/10"
                  onClick={() => setIsLogisticsOpen(false)}
                >
                  <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full" />
                </div>

                {/* Logistics Header area */}
                <div className={`px-5 py-4 flex justify-between items-center ${c.accent}`}>
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#333]">
                      <Car className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold font-serif">
                        Kudla Quick Guide Book
                      </h2>
                      <p className="text-[9px] text-[#006D77] dark:text-[#83C5BE] font-bold uppercase tracking-wider">
                        Autos, climates, and multi-lingual dialogues
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsLogisticsOpen(false)}
                    className="p-1 rounded-full bg-black/10 dark:bg-white/10 text-gray-400 hover:text-white transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Multi selection segment buttons */}
                <div className={`px-5 py-3 border-b border-gray-500/10 flex gap-2 ${darkMode ? 'bg-[#121513]' : 'bg-white'}`}>
                  <button
                    onClick={() => setLogisticsTab('auto')}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1 ${logisticsTab === 'auto'
                      ? 'bg-[#006D77] text-white shadow-sm'
                      : `text-gray-400 border ${c.border}`
                      }`}
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>Autos</span>
                  </button>
                  <button
                    onClick={() => setLogisticsTab('weather')}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1 ${logisticsTab === 'weather'
                      ? 'bg-[#006D77] text-white shadow-sm'
                      : `text-gray-400 border ${c.border}`
                      }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Weather</span>
                  </button>
                  <button
                    onClick={() => setLogisticsTab('phrases')}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1 ${logisticsTab === 'phrases'
                      ? 'bg-[#006D77] text-white shadow-sm'
                      : `text-gray-400 border ${c.border}`
                      }`}
                  >
                    <Languages className="w-3.5 h-3.5" />
                    <span>Translator</span>
                  </button>
                </div>

                {/* Panel Drawer content wrapper */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">

                  {logisticsTab === 'auto' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4 text-xs"
                    >
                      <div className={`p-4 rounded-xl space-y-3 border-2 border-[#D1D1D1] dark:border-[#333333] ${c.accent}`}>
                        <h4 className="font-bold text-[#006D77] dark:text-[#83C5BE] text-xs uppercase tracking-wider font-mono">
                          Official Digital Meter Rates
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div className={`p-3.5 rounded-lg border-2 border-[#D1D1D1] dark:border-[#333333] bg-black/10`}>
                            <span className="text-[10px] text-neutral-500 dark:text-neutral-400 block uppercase font-mono font-black mb-1">First 1.5 Km</span>
                            <span className="text-[16px] font-black font-mono">{LOGISTICS_TIPS.autoFare.minimum}</span>
                          </div>
                          <div className={`p-3.5 rounded-lg border-2 border-[#D1D1D1] dark:border-[#333333] bg-black/10`}>
                            <span className="text-[10px] text-neutral-500 dark:text-neutral-400 block uppercase font-mono font-black mb-1">Subsequent rate</span>
                            <span className="text-[16px] font-black font-mono">{LOGISTICS_TIPS.autoFare.perKm}</span>
                          </div>
                        </div>
                        <p className="text-[#4A4A4A] dark:text-gray-300 text-[16px] font-semibold leading-relaxed font-sans mt-2">
                          {LOGISTICS_TIPS.autoFare.nightSurcharge}
                        </p>
                      </div>

                      <div className={`p-4 rounded-xl border-2 border-amber-400 dark:border-amber-400/50 bg-amber-500/5 ${c.tipBox}`}>
                        <span className="font-black text-amber-950 dark:text-amber-200 block text-sm mb-1">💡 Travel Pro Tip:</span>
                        <p className="text-[16px] text-amber-950 dark:text-amber-200 leading-relaxed font-semibold">{LOGISTICS_TIPS.autoFare.proTip}</p>
                      </div>
                    </motion.div>
                  )}

                  {logisticsTab === 'weather' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4 text-xs"
                    >
                      <div className="grid grid-cols-2 gap-3 text-center">
                        <div className={`p-4 rounded-xl border-2 border-[#D1D1D1] dark:border-[#333333] ${c.accent}`}>
                          <span className="text-[10px] text-neutral-500 dark:text-neutral-400 uppercase font-mono font-black block mb-1">Avg Temp</span>
                          <span className="text-[18px] font-black text-[#212121] dark:text-neutral-100">{LOGISTICS_TIPS.weather.temp}</span>
                        </div>
                        <div className={`p-4 rounded-xl border-2 border-[#D1D1D1] dark:border-[#333333] ${c.accent}`}>
                          <span className="text-[10px] text-neutral-500 dark:text-neutral-400 uppercase font-mono font-black block mb-1">Humidity</span>
                          <span className="text-[18px] font-black text-[#212121] dark:text-neutral-100">{LOGISTICS_TIPS.weather.humidity}</span>
                        </div>
                      </div>

                      <div className={`p-4 rounded-xl border-2 border-[#D1D1D1] dark:border-[#333333] ${c.accent} flex items-start space-x-3`}>
                        <CloudRain className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-black block text-[#006D77] dark:text-[#83C5BE] uppercase font-mono text-[11px] mb-1">What to Pack</span>
                          <p className="text-[16px] text-[#4A4A4A] dark:text-neutral-300 font-semibold leading-relaxed">{LOGISTICS_TIPS.weather.essentialTip}</p>
                        </div>
                      </div>

                      <div className={`p-4 rounded-xl border-2 border-[#D1D1D1] dark:border-[#333333] ${c.accent} flex items-start space-x-3`}>
                        <Sun className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-black block text-[#006D77] dark:text-[#83C5BE] uppercase font-mono text-[11px] mb-1">Local Cool Down</span>
                          <p className="text-[16px] text-[#4A4A4A] dark:text-neutral-300 font-semibold leading-relaxed">{LOGISTICS_TIPS.weather.hydrationTip}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {logisticsTab === 'phrases' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      {/* Subtitle / Header info */}
                      <div className="bg-[#006D77]/10 dark:bg-[#4A909E]/10 border-2 border-[#006D77]/20 dark:border-[#4A909E]/20 px-4 py-2 text-center rounded-xl">
                        <p className="text-xs font-black text-[#006D77] dark:text-[#83C5BE] uppercase tracking-wider">
                          🏆 Grouped by Intent for Travel-Friendly Dialogues
                        </p>
                      </div>

                      {/* Horizontal scrollable category pill chips for Mobile Drawer */}
                      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none snap-x">
                        {['Greetings & Essentials', 'Transportation & Navigation', 'Dining & Ordering', 'Emergency & Assistance'].map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setActivePhraseCategory(cat)}
                            className={`snap-center shrink-0 px-3.5 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all border outline-none ${activePhraseCategory === cat
                              ? 'bg-[#006D77] dark:bg-[#4A909E] text-white border-transparent shadow-sm'
                              : `bg-black/5 dark:bg-white/5 border-neutral-200 dark:border-neutral-800 text-gray-400`
                              }`}
                          >
                            {cat.split(' & ')[0]}
                          </button>
                        ))}
                      </div>

                      {/* Phrases List with 16px (text-base) bold Romanized translations */}
                      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                        {LOGISTICS_TIPS.phrases
                          .filter(ph => ph.category === activePhraseCategory)
                          .map((phrase, idx) => (
                            <div key={idx} className={`p-4 rounded-xl border-2 border-[#D1D1D1] dark:border-[#333333] ${c.accent} space-y-3`}>
                              {/* English Meaning */}
                              <div className="pb-1.5 border-b border-gray-500/10 flex justify-between items-center">
                                <div>
                                  <span className="text-[10px] block text-neutral-400 uppercase tracking-widest font-black leading-none mb-1">English</span>
                                  <span className="text-[16px] font-black text-[#212121] dark:text-[#E0E0E0]">"{phrase.english}"</span>
                                </div>
                              </div>

                              {/* Dialect Translations with minimum 16px (text-base) bold text */}
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] text-orange-400 uppercase font-mono tracking-wider font-extrabold w-16">Tulu</span>
                                  <span className="text-base font-black text-[#212121] dark:text-[#E0E0E0] text-right">{phrase.tulu}</span>
                                </div>

                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] text-amber-500 uppercase font-mono tracking-wider font-extrabold w-16">Kannada</span>
                                  <span className="text-base font-black text-[#212121] dark:text-[#E0E0E0] text-right">{phrase.kannada}</span>
                                </div>

                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] text-emerald-500 uppercase font-mono tracking-wider font-extrabold w-16">Malayalam</span>
                                  <span className="text-base font-black text-[#212121] dark:text-[#E0E0E0] text-right">{phrase.malayalam}</span>
                                </div>
                              </div>

                              {/* Pronunciation helpful banner */}
                              <div className="bg-[#C5A059]/5 dark:bg-[#D4AF37]/5 border border-[#C5A059]/20 dark:border-amber-950/40 rounded-lg p-2.5 text-center">
                                <span className="text-[10px] text-gray-500 dark:text-gray-400 block uppercase tracking-widest font-black leading-none mb-1">How to Pronounce</span>
                                <span className="text-[14px] font-mono font-black text-[#C5A059] dark:text-[#D4AF37] tracking-wider block">"{phrase.pronunciation}"</span>
                              </div>
                            </div>
                          ))}
                      </div>
                    </motion.div>
                  )}

                </div>

                {/* Close trigger bottom action */}
                <div className="p-4 bg-black/10 border-t border-gray-500/10 flex justify-center">
                  <button
                    onClick={() => setIsLogisticsOpen(false)}
                    className="w-full py-3 bg-[#006D77] hover:bg-[#005a63] text-white font-bold text-xs rounded-xl"
                  >
                    Return to Timeline
                  </button>
                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
