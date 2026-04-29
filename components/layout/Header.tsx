'use client';

import { Hexagon, ChevronDown, Star, Clock, Target, BookOpen, Flame, Gem, Plus, User, LogOut, Search } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useUI } from '@/lib/UIContext';
import Image from 'next/image';
import Link from 'next/link';
import { getDailyChallenge } from '@/lib/units';
import { useMemo } from 'react';

export default function Header() {
  const { user, userProfile, signIn, logOut } = useAuth();
  const { openSearch } = useUI();
  const challenge = useMemo(() => getDailyChallenge(), []);

  return (
    <header className="hidden md:flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-primary group-hover:bg-primary/90 transition-colors">
            <Hexagon className="w-5 h-5 text-white fill-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-800">
            OnlineCalculators<span className="font-normal text-primary">.com</span>
          </h1>
        </Link>

        {/* Global Search Button */}
        <button 
          onClick={openSearch}
          className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all group min-w-[200px]"
        >
          <Search className="w-4 h-4 group-hover:text-primary" />
          <span className="text-xs font-medium">Search converters...</span>
          <span className="ml-auto text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-400 font-bold">⌘K</span>
        </button>
      </div>

      <nav className="hidden items-center gap-8 lg:flex">
        <button className="flex items-center text-sm font-medium gap-1.5 text-primary hover:text-primary/80">
          Converters <ChevronDown className="w-4 h-4" />
        </button>
        <Link href="/favorites" className="flex justify-center items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary transition-colors">
          <Star className="w-4 h-4" /> Favorites
        </Link>
        <Link href="/conversions" className="flex justify-center items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary transition-colors">
          <Clock className="w-4 h-4" /> History
        </Link>
        <Link href={`/${challenge.categoryId}?from=${challenge.fromId}&to=${challenge.toId}&value=${challenge.value}`} className="flex justify-center items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary transition-colors">
          <Target className="w-4 h-4" /> 
          Daily Challenge
          <span className="px-1.5 py-0.5 text-[10px] font-bold text-white bg-violet-500 rounded-full">New</span>
        </Link>
        <Link href="/learn" className="flex justify-center items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary transition-colors">
          <BookOpen className="w-4 h-4" /> Learn
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <div className="flex items-center gap-4 px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-full">
              <div className="flex items-center gap-1.5">
                <Flame className={`w-5 h-5 ${userProfile && userProfile.streakCount > 0 ? 'text-orange-500 fill-orange-500' : 'text-slate-300 fill-slate-300'}`} />
                <div className="flex flex-col text-xs font-bold leading-none">
                  <span className="text-slate-700 text-sm">{userProfile?.streakCount || 0}</span>
                  <span className="text-slate-400 font-medium text-[10px] whitespace-nowrap">Day streak</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 px-1.5 py-1.5 bg-slate-50 border border-slate-100 rounded-full">
               <div className="flex items-center gap-1.5 pl-2">
                <Gem className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span className="font-bold text-slate-700 text-sm">{userProfile?.gems || 0}</span>
               </div>
               <button className="flex items-center justify-center w-6 h-6 text-white rounded-full bg-primary hover:bg-primary/90 transition-colors">
                 <Plus className="w-4 h-4" />
               </button>
            </div>

            <div className="flex items-center gap-2 group relative">
              <Link href="/profile" className="flex items-center justify-center w-10 h-10 overflow-hidden bg-indigo-100 border-2 rounded-full border-indigo-200">
                {user.photoURL ? (
                  <Image src={user.photoURL} alt="Avatar" width={40} height={40} referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-violet-600 text-white flex items-center justify-center rounded-full text-lg font-bold">
                    {user.email?.[0]?.toUpperCase() || 'U'}
                  </div>
                )}
              </Link>
              <div className="absolute right-0 top-12 bg-white border border-slate-200 rounded-xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 overflow-hidden min-w-[200px]">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-800 truncate">{user.displayName || 'User'}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
                <Link href="/profile" className="w-full flex items-center gap-2 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors border-b border-slate-100">
                  <User className="w-4 h-4" /> My Profile
                </Link>
                <button onClick={logOut} className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-slate-50 transition-colors">
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </div>
            </div>
          </>
        ) : (
          <button onClick={signIn} className="px-5 py-2 text-sm font-bold text-white bg-primary rounded-xl hover:bg-primary/90 transition-colors shadow-sm">
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
