import React from 'react';
import { TrendingDown, AlertTriangle, ShieldAlert, Sparkles, ArrowRight, BarChart2, Layers } from 'lucide-react';

export const WhereDealsAreLost = ({ calls = [] }) => {
  const stagesLossData = [
    { stage: 'Salomlashuv va Brend Kirishi', lossPct: 4, count: 12, reason: 'Nomer xato yoki mijoz ko\'tarmagan' },
    { stage: 'Mijoz Ehtiyoji va Og\'riqli Nuqtalari', lossPct: 14, count: 42, reason: 'Ehtiyoj aniqlanmasdan darhol narx aytilgan' },
    { stage: 'Mahsulot va Yechim Taqdimoti', lossPct: 22, count: 66, reason: 'Mahsulot afzalligi tushuntirilmagan' },
    { stage: 'Mijoz E\'tirozlarini Yengish', lossPct: 42, count: 126, reason: 'Mijoz e\'tirozi ("qimmat", "o\'ylayman") ijobiy hal etilmagan', critical: true },
    { stage: 'Bitimni Yopish va To\'lovga Kelishuv (Closing)', lossPct: 18, count: 54, reason: 'Uchrashuv / demo vaqti aniq belgilanmagan' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 border border-rose-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
              <TrendingDown className="w-3 h-3 text-rose-400" />
              <span>SOT AI FUNNEL LOSS ENGINE</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">Bitimlar Voronkaning Qaysi Bosqichida Yo'qotilmoqda?</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            Bitimlar Yo'qotilishi va Sabablari Analitikasi
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            AI har bir suhbatni eshitib, miyoz rad etishi va bitim boy berilishi voronkaning aynan qaysi bosqichida yuz berganini aniqlaydi
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-rose-500/30 flex items-center space-x-4">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Eng Katta Yo'qotish Bosqichi</p>
            <p className="text-xl font-black text-rose-400">E'tirozlarni Yengish (42%)</p>
            <p className="text-[10px] text-amber-400 font-semibold">ROP diqqatini shunga qaratish zarur</p>
          </div>
        </div>
      </div>

      {/* Stage Loss Breakdown Chart & Cards */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2">
            <Layers className="w-5 h-5 text-rose-400" />
            <span>Voronka Bosqichlari Bo'yicha Rad Etish Statistikasi</span>
          </h3>
          <span className="text-xs font-mono text-slate-400">Jami 300 ta rad etilgan suhbat tahlili</span>
        </div>

        <div className="space-y-4">
          {stagesLossData.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl bg-slate-950 border transition-all ${
                item.critical ? 'border-rose-500/50 shadow-lg shadow-rose-500/10' : 'border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-900 text-slate-300 font-mono text-xs font-bold flex items-center justify-center border border-slate-800">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-xs text-slate-100 flex items-center space-x-2">
                      <span>{item.stage}</span>
                      {item.critical && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold">
                          Kritik NNuqta
                        </span>
                      )}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Asosiy sabab: <span className="text-slate-300 font-semibold">{item.reason}</span></p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-lg font-black text-rose-400">{item.lossPct}%</span>
                  <span className="text-[11px] text-slate-400 block font-mono">({item.count} ta suhbat)</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    item.critical ? 'bg-rose-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${item.lossPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* AI Action Plan */}
        <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <h4 className="font-extrabold text-indigo-300">AI Tavsiyasi va Harakatlar Rejasi:</h4>
            <p className="text-slate-300 leading-relaxed">
              Bitimlarning 42% qismi "Mijoz E'tirozlarini Yengish" bosqichida boy berilmoqda. ROP uchun skript konstruktorida e'tirozlarni ijobiy hal etish bo'yicha 3 ta tayyor javob ssenariysini qo'shish va sotuvchilarga trening o'tkazish tavsiya etiladi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
