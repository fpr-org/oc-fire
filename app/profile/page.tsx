'use client';

import { useAuth } from '@/lib/AuthContext';
import { Flame, Star, Trophy, Activity, Award, Crown, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function ProfilePage() {
  const { user, userProfile } = useAuth();

  if (!user || !userProfile) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const badges = [
    { name: '10 Day Streak', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-100', earned: userProfile.streakCount >= 10 },
    { name: 'Power Converter', icon: Star, color: 'text-amber-500', bg: 'bg-amber-100', earned: true },
    { name: 'Unit Master', icon: Crown, color: 'text-violet-500', bg: 'bg-violet-100', earned: false },
    { name: 'Quick Math', icon: Activity, color: 'text-primary', bg: 'bg-blue-100', earned: true },
  ];

  return (
    <div className="max-w-4xl mx-auto w-full min-w-0 flex flex-col gap-8">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-primary to-blue-800 z-0"></div>
        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-end gap-6 mt-16">
          <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-indigo-100 flex items-center justify-center overflow-hidden shrink-0">
             {user.photoURL ? (
                <Image src={user.photoURL} alt="Avatar" width={128} height={128} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full bg-violet-600 text-white flex items-center justify-center text-4xl font-bold">
                  {user.email?.[0]?.toUpperCase() || 'U'}
                </div>
              )}
          </div>
          <div className="flex-1 text-center sm:text-left mb-2">
            <h1 className="text-3xl font-extrabold text-slate-800">{userProfile.displayName || 'Anonymous User'}</h1>
            <p className="text-slate-500 font-medium">{user.email}</p>
          </div>
          <div className="flex gap-4">
             <div className="flex flex-col items-center justify-center bg-orange-50 rounded-2xl p-4 border border-orange-100 min-w-[100px]">
                <Flame className="w-8 h-8 text-orange-500 fill-orange-500 mb-1" />
                <span className="text-2xl font-black text-slate-800">{userProfile.streakCount}</span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Streak</span>
             </div>
             <div className="flex flex-col items-center justify-center bg-blue-50 rounded-2xl p-4 border border-blue-100 min-w-[100px]">
                <Trophy className="w-8 h-8 text-amber-400 fill-amber-400 mb-1" />
                <span className="text-2xl font-black text-slate-800">2</span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Badges</span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Badges Section */}
         <div className="lg:col-span-2 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-slate-800">Your Badges</h2>
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4">
               {badges.map((badge, idx) => (
                 <div key={idx} className={`flex flex-col items-center justify-center p-4 rounded-2xl border ${badge.earned ? 'border-slate-100 bg-slate-50' : 'border-slate-100 bg-slate-50/50 opacity-60 grayscale'}`}>
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 ${badge.bg}`}>
                      <badge.icon className={`w-7 h-7 ${badge.color} ${badge.earned ? 'fill-current opacity-20' : ''}`} />
                    </div>
                    <span className="text-sm font-semibold text-slate-700 text-center leading-tight">{badge.name}</span>
                    {badge.earned && <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2 hidden" />}
                 </div>
               ))}
            </div>

            <h2 className="text-xl font-bold text-slate-800 mt-4">Activity Chart</h2>
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm h-64 flex items-center justify-center">
               <p className="text-slate-400 font-medium">Activity visualization coming soon!</p>
            </div>
         </div>

         {/* Sidebar Stats */}
         <div className="flex flex-col gap-4">
           <h2 className="text-xl font-bold text-slate-800">Stats</h2>
           <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col gap-6">
              <div>
                <p className="text-sm text-slate-500 font-semibold mb-1">Total Conversions</p>
                <p className="text-3xl font-black text-slate-800">1,248</p>
              </div>
              <div className="h-px bg-slate-100"></div>
              <div>
                <p className="text-sm text-slate-500 font-semibold mb-1">Favorite Category</p>
                <p className="text-xl font-bold text-primary">Data Storage</p>
              </div>
              <div className="h-px bg-slate-100"></div>
              <div>
                <p className="text-sm text-slate-500 font-semibold mb-1">Rank</p>
                <div className="flex items-center gap-2">
                   <Award className="w-5 h-5 text-indigo-500" />
                   <p className="text-xl font-bold text-slate-800">Silver Converter</p>
                </div>
              </div>
           </div>
         </div>
      </div>
    </div>
  );
}
