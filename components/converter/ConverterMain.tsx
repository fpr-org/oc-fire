'use client';

import { Share, Star, ArrowRightLeft, X, Copy, Lightbulb, ChevronDown, Database, Search, Trophy, Settings, LayoutGrid, ArrowRight, Bookmark, ChevronRight } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { convertValue, Category } from '@/lib/units';
import { useConversion } from '@/lib/ConversionContext';
import { useFavorite } from '@/lib/FavoriteContext';
import StatusBanner from '@/components/gamification/StatusBanner';
import { motion } from 'motion/react';

export default function ConverterMain({ 
  categoryData,
  initialFromUnitId,
  initialToUnitId
}: { 
  categoryData: Category,
  initialFromUnitId?: string,
  initialToUnitId?: string
}) {
  const [fromValue, setFromValue] = useState<string>(categoryData.id === 'math' ? '0.5' : '500');
  const [fromUnitId, setFromUnitId] = useState<string>(initialFromUnitId || categoryData.units.find(u => u.id === 'MB')?.id || categoryData.units[0]?.id || '');
  const [toUnitId, setToUnitId] = useState<string>(initialToUnitId || categoryData.units.find(u => u.id === 'GB')?.id || categoryData.units[1]?.id || (categoryData.units[0]?.id || ''));
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'bits' | 'bytes' | 'binary'>('all');
  
  const { addConversion, recentConversions } = useConversion();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorite();

  const toValue = useMemo(() => {
    if (!fromUnitId || !toUnitId) return '';
    return convertValue(fromValue, fromUnitId, toUnitId, categoryData.id);
  }, [fromValue, fromUnitId, toUnitId, categoryData.id]);

  const fromUnit = categoryData.units.find(u => u.id === fromUnitId) || categoryData.units[0];
  const toUnit = categoryData.units.find(u => u.id === toUnitId) || categoryData.units[0];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (fromValue && toValue && fromUnit && toUnit && fromValue !== '0') {
        addConversion({
          fromValue,
          fromUnit: fromUnit.symbol,
          toValue,
          toUnit: toUnit.symbol
        });
      }
    }, 2000); 
    
    return () => clearTimeout(timer);
  }, [fromValue, fromUnit, toUnit, toValue, addConversion]);

  const handleSwap = () => {
    const oldTo = toUnitId;
    setToUnitId(fromUnitId);
    setFromUnitId(oldTo);
  };

  const handleQuickConvert = (from: string, to: string) => {
    setFromUnitId(from);
    setToUnitId(to);
  };

  const filteredUnits = categoryData.units.filter(unit => {
    if (categoryData.id === 'data-storage') {
       if (filterType === 'bits' && unit.type !== 'bit') return false;
       if (filterType === 'bytes' && unit.type !== 'byte') return false;
       if (filterType === 'binary' && unit.type !== 'binary') return false;
    }
    const q = searchQuery.toLowerCase();
    return unit.name.toLowerCase().includes(q) || unit.symbol.toLowerCase().includes(q);
  });

  const getQuickPills = () => {
    // Return typical units for the category
    if (categoryData.id === 'data-storage') return ['b', 'KB', 'MB', 'GB', 'TB'];
    return categoryData.units.slice(0, 5).map(u => u.id);
  };

  const quickPills = getQuickPills();

  if (!fromUnit || !toUnit) return null;

  const currentIsFav = isFavorite(categoryData.id, fromUnitId, toUnitId);
  const handleToggleFavorite = () => {
    if (currentIsFav) {
      const fav = favorites.find(f => f.categoryId === categoryData.id && f.fromUnit === fromUnitId && f.toUnit === toUnitId);
      if (fav) removeFavorite(fav.id);
    } else {
      addFavorite(categoryData.id, fromUnitId, toUnitId);
    }
  };

  return (
    <main className="flex flex-col gap-4 w-full max-w-2xl mx-auto px-0 sm:px-0 mt-4 md:mt-0">
      
      <div className="px-4">
        <StatusBanner />
      </div>

      {/* Main Converter Card - More Compact on Mobile */}
      <section className="bg-white rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 border border-slate-100 shadow-sm shadow-slate-200/50 mx-2 sm:mx-0">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <div className="flex flex-col">
            <h2 className="text-lg sm:text-xl font-black text-slate-800">{categoryData.name}</h2>
            <div className="flex items-center gap-1">
               <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Engine</p>
            </div>
          </div>
          <button 
            onClick={handleSwap}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 active:scale-90 transition-all hover:bg-slate-100"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 relative">
          <div className="space-y-4 sm:space-y-6">
            {/* FROM FIELD */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Input Value</span>
                 <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{fromUnit.name}</span>
              </div>
              
              <div className="flex flex-col gap-3">
                 <div className="relative group">
                    <input 
                      type="number" 
                      value={fromValue}
                      onChange={(e) => setFromValue(e.target.value)}
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-[20px] text-2xl font-black text-slate-800 focus:outline-none focus:border-primary focus:bg-white transition-all placeholder:text-slate-300"
                      placeholder="0"
                    />
                    {fromValue && (
                      <button onClick={() => setFromValue('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 bg-slate-200/50 rounded-full text-slate-500 hover:text-slate-700 transition-colors">
                        <X className="w-3 h-3" />
                      </button>
                    )}
                 </div>

                 <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                   <div className="relative shrink-0 min-w-[140px]">
                      <select 
                        value={fromUnitId} 
                        onChange={(e) => setFromUnitId(e.target.value)}
                        className="w-full pl-3 pr-8 py-2.5 bg-white border border-slate-100 rounded-xl text-[11px] font-black text-slate-600 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-sm"
                      >
                        {categoryData.units.map(u => (
                          <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                   </div>
                   <div className="flex gap-2">
                      {quickPills.slice(0, 4).map(pid => {
                        const unit = categoryData.units.find(u => u.id === pid);
                        const symbol = unit?.symbol || pid;
                        return (
                          <button 
                            key={pid} 
                            onClick={() => setFromUnitId(pid)}
                            className={`px-3 py-2 min-w-[40px] text-center text-[10px] font-black rounded-xl border transition-all shrink-0 uppercase tracking-tighter ${fromUnitId === pid ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm' : 'bg-white border-slate-100 text-slate-500'}`}
                          >
                            {symbol}
                          </button>
                        )
                      })}
                   </div>
                 </div>
              </div>

              {/* Action divider */}
              <div className="flex items-center justify-center my-1 relative">
                 <div className="absolute inset-0 flex items-center">
                   <div className="w-full border-t border-dashed border-slate-100"></div>
                 </div>
                 <div className="relative z-10 p-1.5 bg-white border border-slate-100 rounded-full shadow-sm text-slate-300">
                   <ChevronDown className="w-4 h-4" />
                 </div>
              </div>

              {/* TO FIELD */}
              <div className="flex flex-col gap-2 mt-1">
                 <div className="flex items-center justify-between px-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Converted Result</span>
                    <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">{toUnit.name}</span>
                 </div>
                 
                 <div className="flex flex-col gap-3">
                    <div className="relative bg-blue-50/50 border-2 border-blue-100 rounded-[20px] px-5 py-4 flex items-center justify-between overflow-hidden">
                       <span className="text-2xl font-black text-primary truncate mr-2">{toValue}</span>
                       <button 
                         onClick={() => {
                           navigator.clipboard.writeText(toValue);
                         }}
                         className="p-2.5 bg-white shadow-sm border border-blue-100 text-primary active:scale-90 rounded-xl transition-all"
                       >
                         <Copy className="w-5 h-5" />
                       </button>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                      <div className="relative shrink-0 min-w-[140px]">
                         <select 
                           value={toUnitId} 
                           onChange={(e) => setToUnitId(e.target.value)}
                           className="w-full pl-3 pr-8 py-2.5 bg-white border border-slate-100 rounded-xl text-[11px] font-black text-slate-600 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm"
                         >
                           {categoryData.units.map(u => (
                             <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>
                           ))}
                         </select>
                         <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                      </div>
                      <div className="flex gap-2">
                         {quickPills.slice(0, 4).map(pid => {
                           const unit = categoryData.units.find(u => u.id === pid);
                           const symbol = unit?.symbol || pid;
                           return (
                             <button 
                               key={pid} 
                               onClick={() => setToUnitId(pid)}
                               className={`px-3 py-2 min-w-[40px] text-center text-[10px] font-black rounded-xl border transition-all shrink-0 uppercase tracking-tighter ${toUnitId === pid ? 'bg-blue-500 border-blue-500 text-white shadow-sm' : 'bg-white border-slate-100 text-slate-500'}`}
                             >
                               {symbol}
                             </button>
                           )
                         })}
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info - More Compact */}
        <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
           <div className="flex items-center gap-2 px-1 py-1 rounded-full text-[10px] sm:text-[11px] font-black bg-slate-50 border border-slate-100/50 pr-3">
              <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white shadow-sm overflow-hidden">
                <Lightbulb className="w-3.5 h-3.5 fill-white" />
              </div>
              <span className="text-slate-600">1 {fromUnit.symbol} ≈ {convertValue('1', fromUnit.id, toUnit.id, categoryData.id)} {toUnit.symbol}</span>
           </div>
           <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:text-primary transition-all flex items-center gap-1 bg-white border border-slate-100 px-3 py-2 rounded-xl shadow-sm active:scale-95 transition-all">
             Formula <ChevronRight className="w-3 h-3" />
           </button>
        </div>
      </section>

      {/* Grid of Shortcuts - New "App" Like Section */}
      <div className="grid grid-cols-4 gap-3 px-2">
         {[
           { icon: <Database className="w-4 h-4" />, label: 'History', active: true },
           { icon: <Star className="w-4 h-4" />, label: 'Saved' },
           { icon: <Trophy className="w-4 h-4" />, label: 'Stats' },
           { icon: <Settings className="w-4 h-4" />, label: 'Settings' }
         ].map((item, i) => (
           <button key={i} className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all active:scale-95 ${item.active ? 'bg-white border-slate-100 shadow-sm' : 'bg-transparent border-transparent opacity-60'}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${item.active ? 'bg-blue-50 text-primary' : 'bg-slate-100 text-slate-400'}`}>
                {item.icon}
              </div>
              <span className="text-[9px] font-black uppercase tracking-tighter text-slate-500">{item.label}</span>
           </button>
         ))}
      </div>

      {/* Quick Conversions Section - Compact Scroll */}
      <section className="mt-1">
        <div className="flex justify-between items-center mb-3 px-3">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Quick Pairings</h3>
          <button className="text-[10px] font-black text-primary tracking-wider">REFRESH</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 px-3 no-scrollbar">
          {[
            { from: 'MB', to: 'GB' },
            { from: 'GB', to: 'MB' },
            { from: 'KB', to: 'MB' },
            { from: 'MB', to: 'KB' },
            { from: 'GB', to: 'TB' },
          ].map((item, idx) => {
            const fUnit = categoryData.units.find(u => u.id === item.from);
            const tUnit = categoryData.units.find(u => u.id === item.to);
            if (!fUnit || !tUnit) return null;
            return (
              <motion.button 
                whileTap={{ scale: 0.95 }}
                key={idx} 
                onClick={() => handleQuickConvert(item.from, item.to)}
                className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-2xl shadow-sm min-w-[130px] shrink-0"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-50 text-slate-600">
                   <ArrowRightLeft className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-[10px] font-black text-slate-700 uppercase tracking-tighter">
                   {item.from} to {item.to}
                </span>
              </motion.button>
            )
          })}
        </div>
      </section>

      {/* All Units Section */}
      <section className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base font-bold text-slate-800">All {categoryData.name} Units</h3>
          <button className="text-xs font-bold text-emerald-500 hover:text-emerald-600 hover:underline">View all</button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 no-scrollbar">
           <button onClick={() => setFilterType('all')} className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all ${filterType === 'all' ? 'bg-blue-100 text-primary' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
             ALL ({categoryData.units.length})
           </button>
           {categoryData.id === 'data-storage' && (
             <>
               <button onClick={() => setFilterType('bits')} className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all ${filterType === 'bits' ? 'bg-blue-100 text-blue-700' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                 BITS ({categoryData.units.filter(u => u.type === 'bit').length})
               </button>
               <button onClick={() => setFilterType('bytes')} className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all ${filterType === 'bytes' ? 'bg-slate-200 text-slate-700' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                 BYTES ({categoryData.units.filter(u => u.type === 'byte').length})
               </button>
               <button onClick={() => setFilterType('binary')} className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all ${filterType === 'binary' ? 'bg-violet-100 text-violet-700' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                 BINARY ({categoryData.units.filter(u => u.type === 'binary').length})
               </button>
             </>
           )}
        </div>

        <div className="grid grid-cols-2 gap-y-3 gap-x-4">
          {filteredUnits.slice(0, filterType === 'all' ? 12 : 24).map((unit) => (
            <div 
              key={unit.id} 
              onClick={() => setFromUnitId(unit.id)} 
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
              <span className="text-[11px] font-bold text-slate-600 group-hover:text-primary transition-colors truncate">
                {unit.name} ({unit.symbol})
              </span>
            </div>
          ))}
        </div>

        <button className="w-full mt-6 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-2xl text-xs font-bold text-primary flex items-center justify-center gap-2 transition-all">
          Show all units ({categoryData.units.length}) <ChevronDown className="w-4 h-4" />
        </button>
      </section>

      {/* Recent Conversions */}
      <section className="mt-2 mb-10">
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="text-base font-bold text-slate-800">Recent Conversions</h3>
          <button className="text-xs font-bold text-primary hover:text-primary hover:underline">See all</button>
        </div>
        <div className="flex flex-col gap-3">
          {recentConversions.length === 0 ? (
            <div className="h-32 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[32px] flex items-center justify-center">
               <p className="text-xs font-bold text-slate-400 italic">No recent conversions yet.</p>
            </div>
          ) : (
            recentConversions.slice(0, 3).map((conv) => (
              <div key={conv.id} className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary">
                    <Database className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-slate-800">{conv.fromValue} {conv.fromUnit.toUpperCase()} → {conv.toUnit.toUpperCase()}</span>
                    <span className="text-[10px] font-bold text-slate-400">Just now</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   <span className="text-sm font-black text-primary">{conv.toValue} {conv.toUnit.toUpperCase()}</span>
                   <button 
                     onClick={() => navigator.clipboard.writeText(conv.toValue)}
                     className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
                   >
                     <Copy className="w-4 h-4" />
                   </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

    </main>
  );
}
