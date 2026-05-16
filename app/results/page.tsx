"use client";
import { useEffect, useState } from 'react';
import BottomNav from '@/components/BottomNav';
import { RefreshCw, Menu, BarChart2 } from 'lucide-react';
import { runningOrder } from '@/lib/data';

// Define the expanded API Result type
type ApiResult = { 
  country: string, 
  totalScore: number,
  songMusic: number,
  vocals: number,
  performance: number,
  staging: number,
  originality: number,
  overall: number
};

// Define available categories for the UI filter
type CategoryKey = keyof Omit<ApiResult, 'country'>;
const CATEGORIES: { key: CategoryKey, label: string }[] = [
  { key: 'totalScore', label: 'Total Score' },
  { key: 'songMusic', label: 'Song / Music' },
  { key: 'vocals', label: 'Vocals' },
  { key: 'performance', label: 'Performance' },
  { key: 'staging', label: 'Staging / Visuals' },
  { key: 'originality', label: 'Originality' },
  { key: 'overall', label: 'Overall Impression' },
];

export default function Results() {
  const [results, setResults] = useState<(ApiResult & { flag: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('totalScore');

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_SHEETS_API_URL as string);
      const data: ApiResult[] = await res.json();
      const merged = data.map(item => ({
        ...item, flag: runningOrder.find(c => c.country === item.country)?.flag || '🏳️'
      }));
      setResults(merged);
    } catch (error) { console.error(error); }
    setLoading(false);
  };

  useEffect(() => { fetchResults(); }, []);

  // Dynamically sort the results based on the currently selected category!
  const sortedResults = [...results].sort((a, b) => b[activeCategory] - a[activeCategory]);
  
  const top3 = sortedResults.slice(0, 3);
  const rest = sortedResults.slice(3);

  return (
    <div className="pb-28 min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center p-6 pt-10 sticky top-0 z-20 bg-euroDark/80 backdrop-blur-xl">
        <button className="text-white"><Menu size={24} /></button>
        <div className="text-center">
          <h1 className="font-bold text-lg tracking-wide">Results</h1>
          <p className="text-euroPink text-xs font-semibold tracking-wider">Grand Final 2024</p>
        </div>
        <button onClick={fetchResults} className={`text-white p-2 ${loading ? 'animate-spin' : ''}`}>
          <RefreshCw size={20} />
        </button>
      </header>

      {/* Category Filter - Horizontal Scroll */}
      <div className="w-full overflow-x-auto no-scrollbar px-5 mb-8 mt-2 pb-2">
        <div className="flex gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat.key
                  ? 'bg-euroPink text-white shadow-[0_0_15px_rgba(232,28,255,0.4)]'
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Podium */}
      <div className="flex justify-center items-end gap-6 h-64 px-4 mb-10">
        {/* 2nd Place */}
        {top3.length >= 2 && (
          <div className="flex flex-col items-center mb-6 transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center text-4xl mb-3 border-4 border-gray-300 shadow-[0_0_15px_rgba(209,213,219,0.3)] z-10">{top3[1].flag}</div>
            <span className="font-bold text-gray-300 text-lg">2</span>
            <span className="text-xs text-gray-400 font-medium mb-1">{top3[1].country}</span>
            <span className="text-xl font-bold text-white">{top3[1][activeCategory]}</span>
          </div>
        )}
        
        {/* 1st Place */}
        {top3.length >= 1 && (
          <div className="flex flex-col items-center mb-12 relative transition-all duration-500">
            <div className="absolute top-4 w-20 h-20 bg-yellow-500 blur-2xl opacity-40 rounded-full"></div>
            <div className="w-20 h-20 rounded-full bg-yellow-900 flex items-center justify-center text-5xl mb-3 border-4 border-yellow-400 shadow-gold-glow z-10 relative">{top3[0].flag}</div>
            <span className="font-bold text-yellow-400 text-2xl">1</span>
            <span className="text-xs text-yellow-100 font-medium mb-1">{top3[0].country}</span>
            <span className="text-3xl font-extrabold text-white">{top3[0][activeCategory]}</span>
          </div>
        )}

        {/* 3rd Place */}
        {top3.length >= 3 && (
          <div className="flex flex-col items-center mb-2 transition-all duration-500">
            <div className="w-14 h-14 rounded-full bg-orange-900 flex items-center justify-center text-3xl mb-3 border-4 border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.3)] z-10">{top3[2].flag}</div>
            <span className="font-bold text-orange-400 text-lg">3</span>
            <span className="text-xs text-gray-400 font-medium mb-1">{top3[2].country}</span>
            <span className="text-lg font-bold text-white">{top3[2][activeCategory]}</span>
          </div>
        )}
      </div>

      {/* Leaderboard List */}
      <div className="px-5 flex flex-col gap-2">
        {rest.map((entry, idx) => (
          <div key={entry.country} className="flex items-center bg-euroCard border border-white/5 rounded-xl p-3 hover:bg-euroCardHover transition-colors backdrop-blur-sm">
            <span className="w-6 text-gray-500 font-bold text-center text-sm">{idx + 4}</span>
            <div className="w-8 h-8 rounded-full overflow-hidden bg-white/10 flex items-center justify-center text-xl mx-4 border border-white/5">
              {entry.flag}
            </div>
            <span className="flex-1 font-semibold text-white tracking-wide">{entry.country}</span>
            <span className="font-bold text-euroPink tracking-wider">{entry[activeCategory]}</span>
          </div>
        ))}
        
        {results.length > 0 && (
          <button className="mt-6 w-full bg-euroDark border border-euroPurple/50 rounded-xl p-4 text-sm font-semibold text-euroPurple hover:bg-euroPurple hover:text-white transition-all flex justify-center items-center gap-2 shadow-[0_0_15px_rgba(109,40,217,0.2)]">
             <BarChart2 size={18} /> Detailed Breakdown Options Coming Soon
          </button>
        )}
      </div>

      <BottomNav />
    </div>
  );
}