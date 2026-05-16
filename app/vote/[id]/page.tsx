"use client";
import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Heart, Save, Music, Mic2, Star, MonitorPlay, Lightbulb } from 'lucide-react';
import { runningOrder } from '@/lib/data';
import { useUser } from '@/context/UserContext';
import { motion } from 'framer-motion';

export default function Vote({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params); 
  const router = useRouter();
  const { jurorName } = useUser();
  
  const countryData = runningOrder.find(c => c.id === parseInt(resolvedParams.id));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [scores, setScores] = useState({
    songMusic: 0, vocals: 0, performance: 0, staging: 0, originality: 0, overall: 0
  });

  if (!countryData) return <div className="p-6 text-center">Country not found</div>;

  const updateScore = (category: keyof typeof scores, value: number) => {
    setScores(prev => ({ ...prev, [category]: value }));
  };

  const handleSave = async () => {
    setIsSubmitting(true);
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const payload = { jurorName, country: countryData.country, ...scores, totalScore };

    try {
      await fetch(process.env.NEXT_PUBLIC_SHEETS_API_URL as string, { method: "POST", body: JSON.stringify(payload) });
      router.push('/home');
    } catch (error) {
      alert("Failed to save score.");
      setIsSubmitting(false);
    }
  };

  const RatingRow = ({ title, category, Icon }: { title: string, category: keyof typeof scores, Icon: any }) => (
    <div className="mb-6 bg-euroCard border border-white/5 p-4 rounded-2xl backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className="text-euroPink" />
        <h4 className="text-sm font-semibold text-white">{title}</h4>
      </div>
      <div className="flex justify-between gap-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
          <motion.button
            key={num}
            whileTap={{ scale: 0.85 }}
            onClick={() => updateScore(category, num)}
            className={`w-[30px] h-9 rounded-lg text-xs font-bold flex items-center justify-center transition-all ${
              scores[category] === num 
                ? 'bg-neon-gradient text-white shadow-neon-glow border-none' 
                : 'bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10'
            }`}
          >
            {num}
          </motion.button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col pb-8">
      {/* Header */}
      <header className="flex justify-between items-center p-6 pt-10">
        <button onClick={() => router.back()} className="text-white"><ChevronLeft size={28} /></button>
        <div className="text-center">
          <h1 className="font-bold text-lg tracking-wide">Voting</h1>
          <p className="text-euroPink text-xs font-semibold">{countryData.id} of {runningOrder.length}</p>
        </div>
        <button className="text-euroPink"><Heart size={24} /></button>
      </header>

      {/* Artist "Photo" Card */}
      <div className="px-5 mb-6">
        <div className="relative rounded-2xl overflow-hidden border border-white/10 h-40 flex items-end p-5 shadow-lg">
          {/* Simulate Stage Background Image using CSS gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-purple-900/40 to-black z-0"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,28,255,0.3),transparent_50%)] z-0"></div>
          
          <div className="relative z-10 flex items-center gap-4 w-full">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-white/20 flex items-center justify-center text-4xl shadow-md border-2 border-white/20">
              {countryData.flag}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white drop-shadow-md">{countryData.country}</h2>
              <p className="text-gray-300 text-sm font-medium drop-shadow-md">"{countryData.song}"</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 flex-1">
        <p className="text-[11px] text-gray-400 mb-4 uppercase tracking-widest font-semibold">Rate this performance <br/> <span className="text-gray-500">1 (Poor) – 10 (Excellent)</span></p>
        
        <RatingRow title="Song / Music" category="songMusic" Icon={Music} />
        <RatingRow title="Vocals" category="vocals" Icon={Mic2} />
        <RatingRow title="Performance" category="performance" Icon={Star} />
        <RatingRow title="Staging / Visuals" category="staging" Icon={MonitorPlay} />
        <RatingRow title="Originality" category="originality" Icon={Lightbulb} />
        <RatingRow title="Overall Impression" category="overall" Icon={Heart} />
      </div>

      <div className="px-5 mt-2">
        <button 
          onClick={handleSave}
          disabled={isSubmitting}
          className="w-full bg-neon-gradient text-white py-4 rounded-2xl font-bold flex justify-center items-center gap-2 hover:shadow-neon-glow active:scale-[0.98] disabled:opacity-50 transition-all text-lg"
        >
          <Save size={20} /> {isSubmitting ? 'Saving...' : 'Save Score'}
        </button>
        <p className="text-center text-xs text-gray-500 mt-4 font-medium">Your score will be saved to the leaderboard</p>
      </div>
    </div>
  );
}