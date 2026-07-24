import React from 'react';
import { Crown, Sparkles, Award, Zap, CheckCircle2, Lightbulb, ArrowUpRight, User } from 'lucide-react';

export const TopManagerCoaching = ({ sellers = [] }) => {
  const topSeller = sellers[0] || { name: "Jasur Rahimov", scriptCompliance: 98, todayCallsCount: 45 };

  const topSellerPhrases = [
    '"Assalomu alaykum, Xursandman! Bugun sotuvlaringizni 30% oshirish bo\'yicha gaplashamiz."',
    '"Aynan sizning sohaga moslashtirilgan o\'zbek tilidagi AI modelimiz mavjud."',
    '"Bugun soat 15:00 da Zoom orqali demo tayyorlab bera olaman."'
  ];

  const coachingTips = [
    { targetSeller: "Dilshod Vahobov", tip: "Muloqot boshida mijoz ismini kamida 3 marta takrorlang. Bu ishonchni 40% ga oshiradi." },
    { targetSeller: "Shohruh Rahmonov", tip: "Narx aytishdan oldin mahsulotning top-3 afzalligini tushuntiring." },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 border border-amber-500/40 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black uppercase flex items-center space-x-1">
              <Crown className="w-3 h-3 text-amber-400" />
              <span>SOT AI COPILOT & TOP MANAGER SECRETS</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">Eng Kuchli Sotuvchi Sirlari va AI Trening</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            Top Sotuvchi Tajribasi va AI Trener Coaching
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            AI jamoaning eng top sotuvchisi sirlarini aniqlaydi va barcha sotuvchilarni o'sha standartga olib chiqadi
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/30 flex items-center space-x-3">
          <Crown className="w-8 h-8 text-amber-400" />
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Top-1 Sotuvchi</p>
            <p className="text-lg font-black text-amber-400">{topSeller.name}</p>
            <p className="text-[10px] text-emerald-400 font-semibold">{topSeller.scriptCompliance || 98}% Skript Mosligi</p>
          </div>
        </div>
      </div>

      {/* Top Manager Power Phrases */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Top-1 Sotuvchi ({topSeller.name}) Ishlatadigan Kuchli Ibora va So'zlar:</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {topSellerPhrases.map((phrase, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                Power Phrase #{idx + 1}
              </span>
              <p className="text-xs text-slate-200 italic leading-relaxed">{phrase}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Copilot Coaching Cards */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-extrabold text-sm text-slate-100 flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span>Sotuvchilar Uchun Shaxsiy AI Coaching Tavsiyalari:</span>
        </h3>

        <div className="space-y-3">
          {coachingTips.map((tip, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/30 flex items-start space-x-3">
              <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <p className="font-extrabold text-indigo-300">Sotuvchi: {tip.targetSeller}</p>
                <p className="text-slate-300">{tip.tip}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
