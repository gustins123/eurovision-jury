// components/BottomNav.tsx
"use client";
import Link from 'next/link';
import { Home, BarChart2 } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 w-full max-w-md bg-euroDark/90 backdrop-blur-md border-t border-white/10 p-4 pb-8 flex justify-around">
      <Link href="/home" className={`flex flex-col items-center gap-1 ${pathname === '/home' ? 'text-euroPink' : 'text-gray-400'}`}>
        <Home size={24} />
        <span className="text-xs">Home</span>
      </Link>
      <Link href="/results" className={`flex flex-col items-center gap-1 ${pathname === '/results' ? 'text-euroPink' : 'text-gray-400'}`}>
        <BarChart2 size={24} />
        <span className="text-xs">Results</span>
      </Link>
    </div>
  );
}