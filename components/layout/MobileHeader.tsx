'use client';

import React from 'react';
import { Menu, LayoutGrid, Search, Hexagon } from 'lucide-react';
import Link from 'next/link';
import { useUI } from '@/lib/UIContext';

export default function MobileHeader() {
  const { toggleMenu, openSearch } = useUI();

  return (
    <header className="flex items-center justify-between md:hidden px-4 py-3 bg-white border-b border-slate-100 sticky top-0 z-[40]">
      <button 
        onClick={toggleMenu}
        className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 active:scale-90 transition-all"
      >
        <Menu className="w-5 h-5" />
      </button>
      
      <Link href="/" className="flex items-center gap-1.5">
        <div className="w-7 h-7 rounded bg-primary flex items-center justify-center shadow-sm shadow-blue-500/20">
          <Hexagon className="w-4 h-4 text-white fill-white" />
        </div>
        <span className="text-lg font-black text-slate-800 tracking-tight">Convert<span className="text-primary italic">It</span></span>
      </Link>

      <div className="flex items-center gap-2">
        <button 
          onClick={openSearch}
          className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 active:scale-90 transition-all"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
