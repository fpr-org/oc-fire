'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Database, Ruler, Box, Scale, Thermometer, 
  Gauge, Clock, Maximize, Zap, Calculator, 
  LayoutGrid, Hexagon, ChevronRight, User, Settings, HelpCircle, Wind
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUI } from '@/lib/UIContext';
import { converterCategories } from '@/lib/units';

export default function MobileMenu() {
  const { isMenuOpen, closeMenu } = useUI();
  const pathname = usePathname();

  const iconMap: Record<string, any> = {
    'data-storage': Database,
    'length': Ruler,
    'volume': Box,
    'weight': Scale,
    'temperature': Thermometer,
    'speed': Gauge,
    'time': Clock,
    'area': Maximize,
    'energy': Zap,
    'pressure': Wind,
    'math': Calculator,
  };

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] md:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-[85%] max-w-sm bg-white z-[101] shadow-2xl md:hidden overflow-y-auto no-scrollbar"
          >
            <div className="flex flex-col min-h-full">
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
                <Link href="/" onClick={closeMenu} className="flex items-center gap-2 group">
                  <div className="flex items-center justify-center w-8 h-8 rounded bg-primary shadow-lg shadow-blue-500/20">
                    <Hexagon className="w-5 h-5 text-white fill-white" />
                  </div>
                  <span className="text-xl font-black text-slate-800 tracking-tight">Convert<span className="text-primary italic">It</span></span>
                </Link>
                <button 
                  onClick={closeMenu}
                  className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 active:scale-90 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Profile Quick View */}
              <div className="mx-6 mt-6 p-4 bg-gradient-to-br from-primary to-blue-900 rounded-3xl text-white shadow-lg shadow-blue-500/20 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-black text-lg">Guest User</h3>
                      <p className="text-xs font-bold text-white/70 uppercase tracking-widest">Level 1 Rookie</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 bg-white/10 rounded-xl p-2 text-center">
                      <p className="text-[10px] font-bold uppercase text-white/60 mb-0.5">XP Points</p>
                      <p className="font-black">120</p>
                    </div>
                    <div className="flex-1 bg-white/10 rounded-xl p-2 text-center">
                      <p className="text-[10px] font-bold uppercase text-white/60 mb-0.5">Streak</p>
                      <p className="font-black text-white flex items-center justify-center gap-1">2 <Zap className="w-3 h-3 fill-white" /></p>
                    </div>
                  </div>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full pointer-events-none" />
              </div>

              {/* Navigation */}
              <div className="px-4 py-8 flex flex-col gap-8">
                <div>
                  <h4 className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Unit Categories</h4>
                  <nav className="flex flex-col gap-1">
                    {converterCategories.map((cat, idx) => {
                      const Icon = iconMap[cat.id] || Database;
                      const isActive = pathname === `/${cat.slug}` || (pathname === '/' && cat.id === 'data-storage');
                      return (
                        <Link
                          key={idx}
                          href={`/${cat.slug}`}
                          onClick={closeMenu}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all ${
                            isActive
                              ? 'bg-blue-50 text-primary shadow-sm border border-blue-100'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${isActive ? 'bg-primary text-white shadow-md' : 'bg-slate-100 text-slate-400 shadow-inner'}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className={`text-[13px] font-black uppercase tracking-tight ${isActive ? 'text-primary' : 'text-slate-600'}`}>
                              {cat.name}
                            </span>
                          </div>
                          {isActive && <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                <div>
                  <h4 className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Utilities</h4>
                  <nav className="flex flex-col gap-2">
                    <button className="flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all font-bold text-sm w-full text-left">
                      <Settings className="w-5 h-5 text-slate-400" />
                      <span>App Settings</span>
                    </button>
                    <button className="flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all font-bold text-sm w-full text-left">
                      <HelpCircle className="w-5 h-5 text-slate-400" />
                      <span>Help & Support</span>
                    </button>
                  </nav>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-auto p-6 border-t border-slate-50">
                <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">
                    OnlineCalculators<span className="text-primary">.com</span><br/>
                    <span className="font-medium text-[9px]">v1.2.0 Build 2026</span>
                  </p>
                  <Hexagon className="w-6 h-6 text-slate-200 fill-slate-200" />
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
