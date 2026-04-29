'use client';

import React, { useState } from 'react';
import { 
  Calculator, Percent, Ruler, Hash, 
  Activity, Wallet, Receipt,
  CheckCircle2, Info
} from 'lucide-react';
import { Category } from '@/lib/units';

interface MathSuiteProps {
  category: string;
  initialTool?: string;
  categoryData?: Category;
}

export default function MathSuite({ category, initialTool, categoryData }: MathSuiteProps) {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  // Percentage Calculator State
  const [pct1, setPct1] = useState('');
  const [pct2, setPct2] = useState('');
  const [pctResult, setPctResult] = useState<number | null>(null);

  // Geometry State
  const [radius, setRadius] = useState('');
  const [geoResult, setGeoResult] = useState<number | null>(null);

  // Health State
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [tdeeResult, setTdeeResult] = useState<number | null>(null);

  // Finance State
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [finResult, setFinResult] = useState<number | null>(null);

  // Tax State
  const [price, setPrice] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [taxResult, setTaxResult] = useState<{ tax: number, total: number } | null>(null);

  const calculatePct = () => {
    const val1 = parseFloat(pct1);
    const val2 = parseFloat(pct2);
    if (!isNaN(val1) && !isNaN(val2)) setPctResult((val1 / 100) * val2);
  };

  const calculateCircle = () => {
    const r = parseFloat(radius);
    if (!isNaN(r)) setGeoResult(Math.PI * r * r);
  };

  const calculateTdee = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    if (!isNaN(w) && !isNaN(h) && !isNaN(a)) {
      let bmr = (10 * w) + (6.25 * h) - (5 * a);
      bmr = gender === 'male' ? bmr + 5 : bmr - 161;
      setTdeeResult(Math.round(bmr * 1.2)); 
    }
  };

  const calculateLoan = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(time) * 12;
    if (!isNaN(p) && !isNaN(r) && !isNaN(n)) {
      const pmt = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setFinResult(Math.round(pmt));
    }
  };

  const calculateTax = () => {
    const p = parseFloat(price);
    const t = parseFloat(taxRate);
    if (!isNaN(p) && !isNaN(t)) {
      const taxAmt = (p * t) / 100;
      setTaxResult({ tax: taxAmt, total: p + taxAmt });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-4 md:mt-0 px-4">
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
        <div className="flex border-b border-slate-50 bg-primary">
          <div className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-center text-white flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            {categoryData?.name || 'Active'} Calculator Tool
          </div>
        </div>

        <div className="p-8">
          {category === 'scientific' && (
             <div className="space-y-6">
               <div className="bg-slate-900 rounded-2xl p-6 text-right font-mono">
                 <div className="text-slate-500 text-sm h-6 mb-1">{equation}</div>
                 <div className="text-white text-4xl font-bold tracking-tight truncate">{display}</div>
               </div>
               <div className="grid grid-cols-4 gap-3">
                 {['sin','cos','tan','log','7','8','9','/','4','5','6','*','1','2','3','-','0','.','C','+'].map(key => (
                   <button 
                    key={key}
                    onClick={() => {
                        if (key === 'C') { setDisplay('0'); setEquation(''); }
                        else if (['sin','cos','tan','log'].includes(key)) {
                            setEquation(`${key}(${display})`);
                            let val = parseFloat(display);
                            if (key === 'sin') setDisplay(Math.sin(val).toFixed(4));
                            if (key === 'cos') setDisplay(Math.cos(val).toFixed(4));
                            if (key === 'tan') setDisplay(Math.tan(val).toFixed(4));
                            if (key === 'log') setDisplay(Math.log10(val).toFixed(4));
                        }
                        else { setDisplay(prev => prev === '0' ? key : prev + key); }
                    }}
                    className="h-14 rounded-xl bg-slate-50 text-slate-700 font-bold hover:bg-primary hover:text-white transition-all active:scale-95 border border-slate-100 text-xs uppercase"
                   >
                     {key}
                   </button>
                 ))}
                 <button onClick={() => { try { setDisplay(eval(display).toString()); setEquation(display + ' ='); } catch { setDisplay('Error'); } }} className="col-span-4 h-14 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20">CALCULATE</button>
               </div>
             </div>
          )}

          {category === 'health' && (
            <div className="space-y-6">
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Weight (kg)</label>
                     <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-primary outline-none transition-all" placeholder="70" />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Height (cm)</label>
                     <input type="number" value={height} onChange={e => setHeight(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-primary outline-none transition-all" placeholder="175" />
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Age</label>
                     <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-primary outline-none transition-all" placeholder="25" />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                     <select value={gender} onChange={e => setGender(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold outline-none">
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                     </select>
                  </div>
               </div>
               <button onClick={calculateTdee} className="w-full bg-rose-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-rose-500/20 active:scale-95 uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                 <Activity className="w-4 h-4" /> Calculate Deficit
               </button>
               {tdeeResult && (
                 <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 text-center animate-in zoom-in-95">
                    <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-1">Maintenance Calories</p>
                    <p className="text-4xl font-black text-rose-700">{tdeeResult} kcal</p>
                    <div className="mt-4 pt-4 border-t border-rose-100 grid grid-cols-2 gap-4">
                       <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase">Weight Loss Target</p>
                          <p className="text-xl font-black text-emerald-600">{tdeeResult - 500} kcal</p>
                       </div>
                       <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase">Aggressive Loss</p>
                          <p className="text-xl font-black text-amber-600">{tdeeResult - 750} kcal</p>
                       </div>
                    </div>
                 </div>
               )}
            </div>
          )}

          {category === 'finance' && (
            <div className="space-y-6">
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Amount ($)</label>
                  <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-indigo-500 outline-none" placeholder="10000" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Rate (%)</label>
                     <input type="number" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-indigo-500 outline-none" placeholder="5.5" />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Term (Years)</label>
                     <input type="number" value={time} onChange={e => setTime(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-indigo-500 outline-none" placeholder="5" />
                  </div>
               </div>
               <button onClick={calculateLoan} className="w-full bg-indigo-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-indigo-500/20 active:scale-95 uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                 <Wallet className="w-4 h-4" /> Estimate Payment
               </button>
               {finResult && (
                 <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 text-center animate-in zoom-in-95">
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Monthly Payment</p>
                    <p className="text-4xl font-black text-indigo-700">${finResult.toLocaleString()}</p>
                 </div>
               )}
            </div>
          )}

          {category === 'tax' && (
            <div className="space-y-6">
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Net Price ($)</label>
                  <input type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-amber-500 outline-none" placeholder="100.00" />
               </div>
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tax Rate (%)</label>
                  <input type="number" value={taxRate} onChange={e => setTaxRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold focus:border-amber-500 outline-none" placeholder="10" />
               </div>
               <button onClick={calculateTax} className="w-full bg-amber-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-amber-500/20 active:scale-95 uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                 <Receipt className="w-4 h-4" /> Calculate Gross
               </button>
               {taxResult && (
                 <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 animate-in zoom-in-95">
                    <div className="flex justify-between items-center mb-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tax Amount</p>
                       <p className="text-lg font-black text-amber-700">${taxResult.tax.toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-amber-200">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Price</p>
                       <p className="text-2xl font-black text-slate-800">${taxResult.total.toFixed(2)}</p>
                    </div>
                 </div>
               )}
            </div>
          )}

          {/* Simple Fallback for generic math tools */}
          {['percentage', 'geometry', 'statistics', 'trigonometry', 'fractions', 'discrete', 'algebra', 'math'].includes(category) && !['scientific', 'health', 'finance', 'tax'].includes(category) && (
              <div className="text-center py-10">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-500 mx-auto mb-4">
                      <Calculator className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter mb-2">{categoryData?.name} Active</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest max-w-xs mx-auto">
                    Advanced solvers for {categoryData?.name} are being updated. Use standard methods for now.
                  </p>
              </div>
          )}
        </div>

        <div className="bg-slate-50 p-6 flex items-start gap-4">
           <Info className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
           <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
             This calculation is for informational purposes. For critical financial or health decisions, please consult with a professional.
           </p>
        </div>
      </div>
    </div>
  );
}
