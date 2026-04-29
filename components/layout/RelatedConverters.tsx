'use client';

import React from 'react';
import { 
  Database, Ruler, Box, Scale, Thermometer, 
  Gauge, Clock, Maximize, Zap, Calculator, 
  Wind, ArrowRight, Layers, Percent,
  Activity, Wallet, Receipt
} from 'lucide-react';
import Link from 'next/link';
import { converterCategories } from '@/lib/units';
import { motion } from 'motion/react';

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
  'scientific': Calculator,
  'percentage': Percent,
  'geometry': Ruler,
  'algebra': Calculator,
  'statistics': Calculator,
  'trigonometry': Calculator,
  'fractions': Calculator,
  'discrete': Calculator,
  'health': Activity,
  'finance': Wallet,
  'tax': Receipt,
};

const colorConfig: Record<string, { bg: string, text: string, blob: string, hoverText: string, hoverUnder: string, hoverBorder: string }> = {
  'data-storage': { bg: 'bg-blue-50', text: 'text-primary', blob: 'bg-primary/5', hoverText: 'group-hover:text-primary', hoverUnder: 'group-hover:bg-blue-50', hoverBorder: 'group-hover:border-blue-100' },
  'length': { bg: 'bg-blue-50', text: 'text-blue-500', blob: 'bg-blue-500/5', hoverText: 'group-hover:text-blue-500', hoverUnder: 'group-hover:bg-blue-50', hoverBorder: 'group-hover:border-blue-100' },
  'volume': { bg: 'bg-indigo-50', text: 'text-indigo-500', blob: 'bg-indigo-500/5', hoverText: 'group-hover:text-indigo-500', hoverUnder: 'group-hover:bg-indigo-50', hoverBorder: 'group-hover:border-indigo-100' },
  'weight': { bg: 'bg-rose-50', text: 'text-rose-500', blob: 'bg-rose-500/5', hoverText: 'group-hover:text-rose-500', hoverUnder: 'group-hover:bg-rose-50', hoverBorder: 'group-hover:border-rose-100' },
  'temperature': { bg: 'bg-orange-50', text: 'text-orange-500', blob: 'bg-orange-500/5', hoverText: 'group-hover:text-orange-500', hoverUnder: 'group-hover:bg-orange-50', hoverBorder: 'group-hover:border-orange-100' },
  'speed': { bg: 'bg-cyan-50', text: 'text-cyan-500', blob: 'bg-cyan-500/5', hoverText: 'group-hover:text-cyan-500', hoverUnder: 'group-hover:bg-cyan-50', hoverBorder: 'group-hover:border-cyan-100' },
  'time': { bg: 'bg-amber-50', text: 'text-amber-500', blob: 'bg-amber-500/5', hoverText: 'group-hover:text-amber-500', hoverUnder: 'group-hover:bg-amber-50', hoverBorder: 'group-hover:border-amber-100' },
  'area': { bg: 'bg-violet-50', text: 'text-violet-500', blob: 'bg-violet-500/5', hoverText: 'group-hover:text-violet-500', hoverUnder: 'group-hover:bg-violet-50', hoverBorder: 'group-hover:border-violet-100' },
  'energy': { bg: 'bg-yellow-50', text: 'text-yellow-500', blob: 'bg-yellow-500/5', hoverText: 'group-hover:text-yellow-500', hoverUnder: 'group-hover:bg-yellow-50', hoverBorder: 'group-hover:border-yellow-100' },
  'pressure': { bg: 'bg-sky-50', text: 'text-sky-500', blob: 'bg-sky-500/5', hoverText: 'group-hover:text-sky-500', hoverUnder: 'group-hover:bg-sky-50', hoverBorder: 'group-hover:border-sky-100' },
  'math': { bg: 'bg-fuchsia-50', text: 'text-fuchsia-500', blob: 'bg-fuchsia-500/5', hoverText: 'group-hover:text-fuchsia-500', hoverUnder: 'group-hover:bg-fuchsia-50', hoverBorder: 'group-hover:border-fuchsia-100' },
  'scientific': { bg: 'bg-blue-50', text: 'text-primary', blob: 'bg-primary/5', hoverText: 'group-hover:text-primary', hoverUnder: 'group-hover:bg-blue-50', hoverBorder: 'group-hover:border-blue-100' },
  'percentage': { bg: 'bg-blue-50', text: 'text-blue-500', blob: 'bg-blue-500/5', hoverText: 'group-hover:text-blue-500', hoverUnder: 'group-hover:bg-blue-50', hoverBorder: 'group-hover:border-blue-100' },
  'geometry': { bg: 'bg-indigo-50', text: 'text-indigo-500', blob: 'bg-indigo-500/5', hoverText: 'group-hover:text-indigo-500', hoverUnder: 'group-hover:bg-indigo-50', hoverBorder: 'group-hover:border-indigo-100' },
  'algebra': { bg: 'bg-rose-50', text: 'text-rose-500', blob: 'bg-rose-500/5', hoverText: 'group-hover:text-rose-500', hoverUnder: 'group-hover:bg-rose-50', hoverBorder: 'group-hover:border-rose-100' },
  'statistics': { bg: 'bg-orange-50', text: 'text-orange-500', blob: 'bg-orange-500/5', hoverText: 'group-hover:text-orange-500', hoverUnder: 'group-hover:bg-orange-50', hoverBorder: 'group-hover:border-orange-100' },
  'trigonometry': { bg: 'bg-cyan-50', text: 'text-cyan-500', blob: 'bg-cyan-500/5', hoverText: 'group-hover:text-cyan-500', hoverUnder: 'group-hover:bg-cyan-50', hoverBorder: 'group-hover:border-cyan-100' },
  'fractions': { bg: 'bg-amber-50', text: 'text-amber-500', blob: 'bg-amber-500/5', hoverText: 'group-hover:text-amber-500', hoverUnder: 'group-hover:bg-amber-50', hoverBorder: 'group-hover:border-amber-100' },
  'discrete': { bg: 'bg-violet-50', text: 'text-violet-500', blob: 'bg-violet-500/5', hoverText: 'group-hover:text-violet-500', hoverUnder: 'group-hover:bg-violet-50', hoverBorder: 'group-hover:border-violet-100' },
  'health': { bg: 'bg-rose-50', text: 'text-rose-500', blob: 'bg-rose-500/5', hoverText: 'group-hover:text-rose-500', hoverUnder: 'group-hover:bg-rose-50', hoverBorder: 'group-hover:border-rose-100' },
  'finance': { bg: 'bg-indigo-50', text: 'text-indigo-500', blob: 'bg-indigo-500/5', hoverText: 'group-hover:text-indigo-500', hoverUnder: 'group-hover:bg-indigo-50', hoverBorder: 'group-hover:border-indigo-100' },
  'tax': { bg: 'bg-amber-50', text: 'text-amber-500', blob: 'bg-amber-500/5', hoverText: 'group-hover:text-amber-500', hoverUnder: 'group-hover:bg-amber-50', hoverBorder: 'group-hover:border-amber-100' },
};

export default function RelatedConverters({ currentCategoryId }: { currentCategoryId: string }) {
  // Filter out current category and take 4 others 
  const related = converterCategories
    .filter(c => c.id !== currentCategoryId)
    // Prioritize math tools if current is math
    .sort((a, b) => {
        const isAMath = ['math', 'scientific', 'percentage', 'geometry', 'algebra', 'statistics', 'trigonometry', 'fractions', 'discrete'].includes(a.id);
        const isBMath = ['math', 'scientific', 'percentage', 'geometry', 'algebra', 'statistics', 'trigonometry', 'fractions', 'discrete'].includes(b.id);
        const isCurrentMath = ['math', 'scientific', 'percentage', 'geometry', 'algebra', 'statistics', 'trigonometry', 'fractions', 'discrete'].includes(currentCategoryId);
        
        if (isCurrentMath && isAMath && !isBMath) return -1;
        if (isCurrentMath && !isAMath && isBMath) return 1;
        return 0;
    })
    .slice(0, 4);

  return (
    <section className="mt-16 px-4 sm:px-0">
      <div className="flex items-center justify-between mb-6 px-1">
        <div>
          <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">Explore More Tools</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Smart conversions for every need</p>
        </div>
        <Link href="/" className="text-[10px] font-black text-primary uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {related.map((cat, idx) => {
          const Icon = iconMap[cat.id] || Database;
          const colors = colorConfig[cat.id] || colorConfig['data-storage'];
          const accentColor = cat.id === 'data-storage' ? 'group-hover:bg-emerald-500' : 
                            cat.id === 'length' ? 'group-hover:bg-blue-500' :
                            cat.id === 'volume' ? 'group-hover:bg-indigo-500' :
                            cat.id === 'weight' ? 'group-hover:bg-rose-500' :
                            cat.id === 'temperature' ? 'group-hover:bg-orange-500' :
                            cat.id === 'speed' ? 'group-hover:bg-cyan-500' :
                            cat.id === 'time' ? 'group-hover:bg-amber-500' :
                            cat.id === 'area' ? 'group-hover:bg-violet-500' :
                            cat.id === 'energy' ? 'group-hover:bg-yellow-500' :
                            cat.id === 'pressure' ? 'group-hover:bg-sky-500' : 'group-hover:bg-fuchsia-500';
          
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link 
                href={`/${cat.slug}`}
                className="group block bg-white border border-slate-100 rounded-[32px] p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Decorative Background Blob */}
                <div className={`absolute -right-4 -top-4 w-24 h-24 ${colors.blob} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                    <Icon className={`w-7 h-7 ${colors.text} transition-colors`} />
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-base font-black text-slate-800 uppercase tracking-tight group-hover:text-primary transition-colors">
                      {cat.name}
                    </h4>
                    <div className="flex items-center gap-2">
                       <Layers className="w-3 h-3 text-slate-300" />
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                         {cat.units.length} Units Available
                       </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className={`text-[9px] font-black uppercase tracking-widest bg-slate-50 text-slate-400 px-2.5 py-1 rounded-lg border border-slate-100 ${colors.hoverUnder} ${colors.hoverText} ${colors.hoverBorder} transition-all`}>
                      Open Tool
                    </span>
                    <div className={`w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 ${accentColor} group-hover:text-white transition-all group-hover:rotate-45`}>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
