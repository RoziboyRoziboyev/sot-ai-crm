import React from 'react';
import { HelpCircle, AlertOctagon, CheckCircle2, XCircle, Sparkles, PieChart, ShieldAlert } from 'lucide-react';

export const ObjectionsAnalytics = () => {
  const objectionsData = [
    {
      objection: '"Qimmat ekan, narxi to\'g\'ri kelmaydi"',
      frequencyPct: 38,
      count: 152,
      winRate: '48%',
      bestResponse: '"Bizning tizim oylik sotuvlaringizni kamida 30% oshiradi va 1 oyda o\'zini 100% oqlaydi."',
      status: 'high'
    },
    {
      objection: '"O\'ylab ko\'raman, keyinroq bog\'lanaman"',
      frequencyPct: 29,
      count: 116,
      winRate: '35%',
      bestResponse: '"Albatta! Aynan qaysi nuqta bo\'yicha o\'ylab ko\'rmoqchisiz, hozir aniqlik kiritib beraymi?"',
      status: 'medium'
    },
    {
      objection: '"Boshqa joyda arzonroq ekan"',
      frequencyPct: 19,
      count: 76,
      winRate: '62%',
      bestResponse: '"Boshqa joyda faqat oddiy CRM berishadi. Bizda esa sun\'iy intellekt har bir suhbatni avtomatik baholaydi."',
      status: 'low'
    },
    {
      objection: '"Audiolarni eshitishga vaqtimiz yo\'q"',
      frequencyPct: 14,
      count: 56,
      winRate: '78%',
      bestResponse: '"Aynan shuning uchun ham bizning AI barcha audiolarni o\'zi eshitib, 5 dan past ball olganlarini ROP telegramiga yuboradi."',
      status: 'low'
    }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
              <PieChart className="w-3 h-3 text-purple-400" />
              <span>SOT AI OBJECTIONS INTELLIGENCE</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">Eng Ko'p Uchraydigan Mijoz E'tirozlari Analitikasi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            Mijoz E'tirozlari va Ularni Yengish Statistikasi
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            AI suhbatlardagi mijoz e'tirozlarini guruhlab, har bir e'tiroz turi bo'yicha sotuvchilar yutish darajasini (Win Rate) ko'rsatadi
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-purple-500/30">
          <p className="text-[10px] text-slate-400 font-bold uppercase">Jami Taniqlangan E'tirozlar</p>
          <p className="text-2xl font-black text-purple-400">400 ta e'tiroz</p>
          <p className="text-[10px] text-emerald-400 font-semibold">AI tomonidan toifalarga ajratildi</p>
        </div>
      </div>

      {/* Objections Feed Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2">
            <HelpCircle className="w-5 h-5 text-purple-400" />
            <span>Mijozlar E'tirozlari Toifalari va Win Rate</span>
          </h3>
        </div>

        <div className="space-y-4">
          {objectionsData.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 hover:border-purple-500/40 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-extrabold text-sm text-purple-300">{item.objection}</h4>
                  <p className="text-xs text-slate-400">Uchraydi: <span className="font-bold text-slate-200">{item.frequencyPct}% suhbatlarda</span> ({item.count} marta)</p>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Yutish Ko'rsatkichi</span>
                    <span className="text-lg font-black text-emerald-400">{item.winRate}</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                <span className="font-bold text-emerald-400 block mb-0.5">🏆 AI Tavsiya Etgan Eng Kuchli Javob (Best Response):</span>
                <p className="text-slate-300 italic">{item.bestResponse}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
