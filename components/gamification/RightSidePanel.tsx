'use client';

import { Clock, Gift, Flame, Gem, Hexagon, Shield, Star, Copy, Info, Crown, Trophy, Award, Target, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useConversion } from '@/lib/ConversionContext';
import { useAuth } from '@/lib/AuthContext';
import { useEffect, useState, useMemo } from 'react';
import { getDailyChallenge } from '@/lib/units';
import { doc, setDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';

function getRelativeTime(d: Date | any): string {
  if (!d) return 'Just now';
  const time = typeof d.toDate === 'function' ? d.toDate().getTime() : new Date(d).getTime();
  const diff = Math.floor((new Date().getTime() - time) / 1000); // in seconds
  if (diff < 30) return 'Just now';
  if (diff < 60) return `${diff} sec ago`;
  const mins = Math.floor(diff / 60);
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  return 'Older';
}

export default function RightSidePanel() {
  const { recentConversions } = useConversion();
  const { userProfile, user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [timeNow, setTimeNow] = useState(new Date());

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const timer = setInterval(() => setTimeNow(new Date()), 30000); // Update relative times every 30s
    return () => clearInterval(timer);
  }, []);

  const challenge = useMemo(() => getDailyChallenge(), []);

  const challengeCompleted = useMemo(() => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    return recentConversions.some(c => {
       const d = c.timestamp ? (typeof c.timestamp.toDate === 'function' ? c.timestamp.toDate() : new Date(c.timestamp)) : new Date();
       return d >= startOfDay && 
              c.fromValue === challenge.value && 
              (c.fromUnit === challenge.fromSymbol || c.fromUnit === challenge.fromId) &&
              (c.toUnit === challenge.toSymbol || c.toUnit === challenge.toId);
    });
  }, [recentConversions, challenge]);

  const dayOfYear = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
  }, []);

  const [localClaimed, setLocalClaimed] = useState(false);
  const claimed = localClaimed || (userProfile?.lastClaimedChallengeDay === dayOfYear);

  const handleClaim = async () => {
    if (!user || claimed || !challengeCompleted) return;
    setLocalClaimed(true); // Optimistic UI update
    try {
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, { 
        gems: increment(challenge.xp),
        lastClaimedChallengeDay: dayOfYear
      }, { merge: true });
    } catch (err) {
      console.error(err);
      setLocalClaimed(false); // Revert on failure
    }
  };

  const timeRemaining = useMemo(() => {
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    const diff = endOfDay.getTime() - timeNow.getTime();
    if (diff <= 0) return '00:00:00';
    const h = Math.floor(diff / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }, [timeNow]);

  const { rank, icon: RankIcon, color } = useMemo(() => {
    const conversions = recentConversions.length;
    if (conversions >= 50) return { rank: 'Unit Master', icon: Crown, color: 'text-violet-500' };
    if (conversions >= 10) return { rank: 'Gold Converter', icon: Trophy, color: 'text-amber-500' };
    if (conversions >= 1) return { rank: 'Silver Converter', icon: Award, color: 'text-slate-400' };
    return { rank: 'Novice', icon: Star, color: 'text-blue-400' };
  }, [recentConversions.length]);


  const uniqueUnitsCount = useMemo(() => {
    const units = new Set<string>();
    recentConversions.forEach(c => {
      units.add(c.fromUnit);
      units.add(c.toUnit);
    });
    return units.size;
  }, [recentConversions]);

  const hasFirstConvert = recentConversions.length >= 1;
  const explorerProgress = Math.min(recentConversions.length, 10);
  const masterProgress = Math.min(uniqueUnitsCount, 5);

  return (
    <aside className="hidden xl:flex w-full xl:w-[320px] shrink-0 flex flex-col gap-6">
      
      {/* Daily Challenge */}
      <div className={`border text-center shadow-sm rounded-3xl p-5 relative overflow-hidden transition-all duration-300 ${challengeCompleted ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'}`}>
        {!challengeCompleted ? (
          <>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-slate-800">Daily Challenge</h3>
              {mounted && (
                <div className="flex items-center gap-1.5 px-2 py-1 text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full">
                  <Clock className="w-3 h-3" />
                  {timeRemaining}
                </div>
              )}
            </div>
            
            <p className="text-base font-bold text-slate-800 text-left mt-4 mb-3">{challenge.title}</p>
            
            <div className="flex justify-between items-center mt-2 relative z-10 mb-4">
              <div className="flex items-center gap-3">
                 <div className="flex items-center gap-1.5 text-sm font-bold text-violet-600">
                   <Gem className="w-4 h-4 text-violet-500 fill-violet-500" /> +{challenge.xp} Gems
                 </div>
              </div>
            </div>

            <Link href={`/${challenge.categoryId}?from=${challenge.fromId}&to=${challenge.toId}&value=${challenge.value}`}>
              <button className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold w-full shadow-sm hover:shadow-md hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                Start Challenge <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center justify-center py-2 h-full gap-3 relative z-10">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-1 border-4 border-white shadow-sm">
                 <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Challenge Complete!</h3>
              
              {!claimed && (
                <button onClick={handleClaim} className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow-md hover:bg-primary/90 transition-all flex items-center gap-2 animate-pulse mt-1">
                  Claim {challenge.xp} Gems <Gem className="w-4 h-4 fill-white" />
                </button>
              )}
              {claimed && (
                <div className="bg-white/80 border border-blue-100 px-4 py-2 rounded-xl text-sm font-bold text-primary flex items-center gap-2 shadow-sm">
                  Rewards Claimed!
                </div>
              )}
            </div>
            {/* Confetti / bg elements */}
            <Star className="absolute top-4 left-4 w-6 h-6 text-blue-200 fill-blue-200 opacity-50 rotate-12" />
            <Star className="absolute bottom-4 right-4 w-8 h-8 text-blue-200 fill-blue-200 opacity-50 -rotate-12" />
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-200/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-2xl"></div>
          </>
        )}
      </div>

      {/* Your Stats */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-bold text-slate-800">Your Stats</h3>
          <span className={`px-3 py-1 text-xs font-bold bg-white border rounded-full flex items-center gap-1 ${color} border-slate-200`}>
            <RankIcon className="w-3 h-3" />
            {rank}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl flex flex-col items-center justify-center p-3 py-4">
             <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center mb-2">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
             </div>
             <span className="text-xl font-bold text-slate-800 leading-none mb-1">{userProfile?.streakCount || 0}</span>
             <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">Day Streak</span>
          </div>
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl flex flex-col items-center justify-center p-3 py-4">
             <div className="w-10 h-10 bg-violet-50 rounded-full flex items-center justify-center mb-2">
                <Gem className="w-5 h-5 text-violet-500 fill-violet-500" />
             </div>
             <span className="text-xl font-bold text-slate-800 leading-none mb-1">{userProfile?.gems || 0}</span>
             <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">Total Gems</span>
          </div>
          <div className="bg-white border border-blue-200 shadow-sm shadow-blue-100 rounded-2xl flex flex-col items-center justify-center p-3 py-4 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-blue-100/30"></div>
             <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-2 relative z-10">
                <Hexagon className="w-5 h-5 text-primary fill-primary" />
             </div>
             <span className="text-xl font-bold text-primary leading-none mb-1 relative z-10">{recentConversions.length}</span>
             <span className="text-[10px] font-semibold text-primary uppercase tracking-wide relative z-10">Conversions</span>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="flex flex-col gap-3 mt-2">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-bold text-slate-800">Achievements</h3>
          <button className="text-sm font-semibold text-blue-500 hover:text-blue-600">View all</button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className={`bg-white border border-slate-200 shadow-sm rounded-2xl flex flex-col items-center p-3 text-center ${!hasFirstConvert ? 'opacity-60 grayscale cursor-not-allowed' : ''}`}>
             <div className="relative w-14 h-14 mb-2 flex items-center justify-center bg-blue-50 rounded-full border-[3px] border-primary border-b-primary shadow-inner">
                <Shield className="w-6 h-6 text-primary fill-primary" />
                {hasFirstConvert && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full border-2 border-white flex items-center justify-center">
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                )}
             </div>
             <span className="text-xs font-bold text-slate-800 leading-tight block h-[28px] flex items-center mb-1">First Convert</span>
             <span className="text-[10px] font-medium text-slate-500 leading-tight">Complete 1 conversion</span>
          </div>
          <div className={`bg-white border border-slate-200 shadow-sm rounded-2xl flex flex-col items-center p-3 text-center ${explorerProgress < 10 ? 'opacity-60 grayscale' : ''}`}>
             <div className="relative w-14 h-14 mb-2 flex items-center justify-center bg-blue-50 rounded-full border-[3px] border-blue-400 border-b-blue-500 shadow-inner">
                <Star className="w-6 h-6 text-blue-500 fill-blue-500" />
             </div>
             <span className="text-xs font-bold text-slate-800 leading-tight block h-[28px] flex items-center mb-1">Data Explorer</span>
             <span className="text-[10px] font-medium text-slate-500 leading-tight mb-2">Convert 10 times</span>
             <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
               <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${(explorerProgress / 10) * 100}%` }}></div>
             </div>
             <span className="text-[9px] font-bold text-slate-400 mt-1 self-end">{explorerProgress}/10</span>
          </div>
          <div className={`bg-white border border-slate-200 shadow-sm rounded-2xl flex flex-col items-center p-3 text-center ${masterProgress < 5 ? 'opacity-60 grayscale' : ''}`}>
             <div className="relative w-14 h-14 mb-2 flex items-center justify-center bg-amber-50 rounded-full border-[3px] border-amber-400 border-b-amber-500 shadow-inner">
                <Hexagon className="w-7 h-7 text-amber-500 fill-amber-500" />
                <Star className="w-3 h-3 text-amber-100 fill-amber-100 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
             </div>
             <span className="text-xs font-bold text-slate-800 leading-tight block h-[28px] flex items-center mb-1">Unit Master</span>
             <span className="text-[10px] font-medium text-slate-500 leading-tight mb-2">Use 5 different units</span>
             <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
               <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${(masterProgress / 5) * 100}%` }}></div>
             </div>
             <span className="text-[9px] font-bold text-slate-400 mt-1 self-end">{masterProgress}/5</span>
          </div>
        </div>
      </div>

      {/* Recent Conversions */}
      <div className="flex flex-col gap-3 mt-2 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-base font-bold text-slate-800">Recent Conversions</h3>
          <button className="text-sm font-semibold text-blue-500 hover:text-blue-600">View all</button>
        </div>
        <div className="flex flex-col gap-3">
           {recentConversions.map((conv) => (
             <div key={conv.id} className="flex items-center justify-between group">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-700">{conv.fromValue} {conv.fromUnit} → {conv.toUnit}</span>
                  <div className="flex gap-4 border-b border-dashed border-slate-200 mt-1 opacity-0 w-0"></div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-emerald-600 truncate max-w-[100px] text-right" title={`${conv.toValue} ${conv.toUnit}`}>
                    {conv.toValue} {conv.toUnit}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400 w-12 text-right">
                    {getRelativeTime(conv.timestamp)}
                  </span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(conv.toValue)}
                    className="text-slate-300 hover:text-emerald-500 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
             </div>
           ))}
           {recentConversions.length === 0 && (
             <div className="text-center text-sm text-slate-500 py-2">No recent conversions.</div>
           )}
        </div>
      </div>

    </aside>
  );
}
