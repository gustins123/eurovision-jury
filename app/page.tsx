"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { Heart, User } from 'lucide-react';

export default function Login() {
  const [name, setName] = useState('');
  const { setJurorName } = useUser();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setJurorName(name.trim());
      router.push('/home');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center relative overflow-hidden">
      {/* Glowing Heart Logo */}
      <div className="relative mb-12 mt-10">
        <div className="absolute inset-0 bg-euroPink blur-[80px] opacity-40 rounded-full w-40 h-40 left-1/2 -translate-x-1/2"></div>
        <Heart size={130} className="text-transparent stroke-white drop-shadow-lg relative z-10" style={{ strokeWidth: 1.5, stroke: 'url(#heart-grad)' }} />
        <svg width="0" height="0">
          <linearGradient id="heart-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop stopColor="#E81CFF" offset="0%" />
            <stop stopColor="#6D28D9" offset="100%" />
          </linearGradient>
        </svg>
      </div>
      
      <h1 className="text-4xl font-extrabold tracking-[0.2em] mb-2 text-white">EUROVISION</h1>
      <h2 className="text-2xl font-bold tracking-[0.3em] mb-10 bg-clip-text text-transparent bg-neon-gradient">JURY 2026</h2>
      
      <p className="text-gray-300 mb-10 text-sm font-medium">Welcome! Please enter your<br/>name to continue.</p>

      <form onSubmit={handleLogin} className="w-full max-w-sm flex flex-col gap-5 z-10">
        <div className="bg-euroCard border border-white/10 rounded-2xl px-5 py-4 flex items-center gap-3 backdrop-blur-md focus-within:border-euroPink/50 transition-colors">
          <User size={20} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Your name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-transparent border-none outline-none w-full text-white placeholder-gray-500 font-medium"
            required
          />
        </div>
        <button 
          type="submit" 
          className="bg-neon-gradient text-white py-4 rounded-2xl font-bold text-lg hover:shadow-neon-glow active:scale-[0.98] transition-all"
        >
          Continue
        </button>
      </form>

      <div className="absolute bottom-10 flex items-center gap-2 text-sm text-gray-400 font-medium">
        <Heart size={16} className="text-euroPink fill-euroPink" /> Let's find the best performance!
      </div>
    </div>
  );
}