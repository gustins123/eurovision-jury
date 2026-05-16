"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, User, Menu, Loader2 } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import { runningOrder } from '@/lib/data';
import { useUser } from '@/context/UserContext';

export default function Home() {
  const { jurorName } = useUser();
  const [myVotes, setMyVotes] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);

  // Fetch the user's previous votes when the page loads
  useEffect(() => {
    const fetchMyVotes = async () => {
      if (!jurorName) return;
      
      try {
        // We append ?juror=Name to the URL to trigger our new Apps Script logic
        const url = `${process.env.NEXT_PUBLIC_SHEETS_API_URL}?juror=${encodeURIComponent(jurorName)}`;
        const res = await fetch(url);
        const data = await res.json();
        
        // Data comes back as { "Sweden": 45, "Croatia": 52 }
        setMyVotes(data);
      } catch (error) {
        console.error("Failed to fetch votes", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyVotes();
  }, [jurorName]);

  return (
    <div className="pb-28">
      {/* Header */}
      <header className="flex justify-between items-center p-6 pt-10 border-b border-white/5 sticky top-0 bg-euroDark/80 backdrop-blur-xl z-20">
        <button className="text-gray-300"><Menu size={24} /></button>
        <div className="text-center">
          <h1 className="font-bold text-lg tracking-wide">Running Order</h1>
          <p className="text-euroPink text-xs font-semibold tracking-wider">Grand Final 2026</p>
        </div>
        <div className="flex items-center gap-2">
          {isLoading && <Loader2 size={16} className="text-euroPink animate-spin" />}
          <button className="bg-white/5 p-2 rounded-full border border-white/10 text-euroPink">
            <User size={18} />
          </button>
        </div>
      </header>

      {/* Greeting */}
      {jurorName && (
         <div className="px-6 pt-4 pb-2">
           <p className="text-gray-400 text-sm">Welcome back, <span className="text-white font-bold">{jurorName}</span>!</p>
         </div>
      )}

      {/* List */}
      <div className="px-5 mt-2 flex flex-col gap-3">
        {runningOrder.map((entry) => {
          const myScore = myVotes[entry.country]; // Check if we have a score for this country
          
          return (
            <Link href={`/vote/${entry.id}`} key={entry.id}>
              <div className="bg-glass-gradient border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:bg-euroCardHover transition-all backdrop-blur-md relative overflow-hidden group">
                
                {/* Subtle highlight if already voted */}
                {myScore && <div className="absolute inset-0 bg-euroPurple/5 z-0"></div>}

                <span className="text-gray-400 font-semibold w-5 text-center relative z-10">{entry.id}</span>
                
                {/* Circular Flag Wrapper */}
                <div className="w-10 h-10 rounded-full overflow-hidden bg-white/10 flex items-center justify-center text-3xl shadow-inner border border-white/10 relative z-10">
                  {entry.flag}
                </div>
                
                <div className="flex-1 relative z-10">
                  <h3 className="font-bold text-white text-base tracking-wide">{entry.country}</h3>
                  <p className="text-gray-400 text-xs mt-0.5">"{entry.song}"</p>
                </div>
                
                {/* SCORE BADGE OR CHEVRON */}
                <div className="relative z-10">
                  {myScore ? (
                    <div className="bg-euroPurple/20 border border-euroPink/40 text-euroPink font-extrabold px-3 py-1.5 rounded-lg text-sm shadow-[0_0_10px_rgba(232,28,255,0.2)]">
                      {myScore} pts
                    </div>
                  ) : (
                    <ChevronRight size={20} className="text-gray-600 group-hover:text-euroPink transition-colors" />
                  )}
                </div>

              </div>
            </Link>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
}