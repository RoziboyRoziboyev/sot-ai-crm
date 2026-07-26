import React, { useMemo } from 'react';
import { HelpCircle, PieChart, TrendingUp, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const FALLBACK_OBJECTIONS = [
  { objection: '"Qimmat ekan, narxi to\'g\'ri kelmaydi"', frequencyPct: 38, count: 152, winRate: 48, bestResponse: '"Bizning tizim oylik sotuvlaringizni kamida 30% oshiradi va 1 oyda o\'zini 100% oqlaydi."', color: '#ef4444' },
  { objection: '"O\'ylab ko\'raman, keyinroq bog\'lanaman"', frequencyPct: 29, count: 116, winRate: 35, bestResponse: '"Aynan qaysi nuqta bo\'yicha o\'ylab ko\'rmoqchisiz, hozir aniqlik kiritib beraymi?"', color: '#f97316' },
  { objection: '"Boshqa joyda arzonroq ekan"', frequencyPct: 19, count: 76, winRate: 62, bestResponse: '"Boshqa joyda faqat oddiy CRM. Bizda AI har bir suhbatni baholaydi."', color: '#eab308' },
  { objection: '"Audiolarni eshitishga vaqtimiz yo\'q"', frequencyPct: 14, count: 56, winRate: 78, bestResponse: '"Aynan shuning uchun AI barcha audiolarni o\'zi eshitib, ROP telegramiga yozadi."', color: '#22c55e' },
];

function extractObjectionsFromCalls(calls) {
  const objMap = {};
  let totalCalls = calls.length;

  calls.forEach(call => {
    const objs = call?.aiEvaluation?.objections || [];
    objs.forEach(obj => {
      if (!obj || obj.length < 3) return;
      const key = obj.toLowerCase().trim();
      if (!objMap[key]) objMap[key] = { text: obj, count: 0, wonCount: 0 };
      objMap[key].count++;
      if ((call?.aiEvaluation?.overallScore || 0) >= 7) objMap[key].wonCount++;
    });
  });

  const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899'];
  return Object.values(objMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
    .map((item, i) => ({
      objection: `"${item.text}"`,
      count: item.count,
      frequencyPct: totalCalls > 0 ? Math.round((item.count / totalCalls) * 100) : 0,
      winRate: item.count > 0 ? Math.round((item.wonCount / item.count) * 100) : 0,
      bestResponse: 'AI tavsiya: ' + (item.wonCount > 0 ? `${item.wonCount} ta yutilgan suhbatdan eng yaxshi javob ko\'ring.` : 'Hali yetarli ma\'lumot yo\'q.'),
      color: colors[i % colors.length],
    }));
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs shadow-xl max-w-[200px]">
      <p className="text-white font-bold mb-1">{d.objection?.substring(0, 40)}...</p>
      <p className="text-slate-300">Uchraydi: <span className="text-white font-bold">{d.count} marta</span></p>
      <p className="text-slate-300">Win Rate: <span className={d.winRate >= 60 ? 'text-green-400' : d.winRate >= 40 ? 'text-yellow-400' : 'text-red-400'} style={{fontWeight:'bold'}}>{d.winRate}%</span></p>
    </div>
  );
};

export const ObjectionsAnalytics = ({ calls = [] }) => {
  const objectionsData = useMemo(() => {
    const realData = extractObjectionsFromCalls(calls);
    return realData.length >= 2 ? realData : FALLBACK_OBJECTIONS;
  }, [calls]);

  const isRealData = useMemo(() => extractObjectionsFromCalls(calls).length >= 2, [calls]);
  const totalObjections = objectionsData.reduce((s, o) => s + o.count, 0);
  const avgWinRate = Math.round(objectionsData.reduce((s, o) => s + o.winRate, 0) / objectionsData.length);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-black uppercase flex items-center gap-1">
              <PieChart className="w-3 h-3" /> SOT AI OBJECTIONS INTELLIGENCE
            </span>
            {isRealData ? (
              <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 border border-green-500/30 text-[10px] font-bold">🟢 Real Tahlil Ma'lumotlari</span>
            ) : (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">🔔 Demo Ma'lumotlar</span>
            )}
          </div>
          <h2 className="text-2xl font-black text-slate-100">Mijoz E'tirozlari va Ularni Yengish Statistikasi</h2>
          <p className="text-xs text-slate-400 max-w-xl">
            AI suhbatlardagi mijoz e'tirozlarini guruhlab, har bir turdagi win rate ko'rsatadi.
            {!isRealData && " Haqiqiy ma'lumot uchun qo'ng'iroq tahlillarini boshlang."}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-purple-500/30 text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Jami E'tirozlar</p>
            <p className="text-2xl font-black text-purple-400">{totalObjections}</p>
            <p className="text-[10px] text-slate-400">{calls.length} ta qo'ng'iroqdan</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/30 text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase">O'rt. Win Rate</p>
            <p className="text-2xl font-black text-emerald-400">{avgWinRate}%</p>
            <p className="text-[10px] text-slate-400">e'tirozdan yutish</p>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp size={16} className="text-purple-400" />
          <h3 className="font-bold text-white text-sm">E'tirozlar Chastotasi va Win Rate</h3>
        </div>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={objectionsData.map(o => ({ ...o, label: o.objection?.substring(1, 22) + '...' }))} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="frequencyPct" name="Chastota %" radius={[6, 6, 0, 0]}>
                {objectionsData.map((entry, i) => <Cell key={i} fill={entry.color + '99'} stroke={entry.color} strokeWidth={1} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cards */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <HelpCircle className="w-5 h-5 text-purple-400" />
          <h3 className="font-extrabold text-sm text-slate-100">E'tirozlar va Win Rate Jadval</h3>
        </div>
        <div className="space-y-3">
          {objectionsData.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-purple-500/40 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div>
                  <h4 className="font-extrabold text-sm text-purple-300">{item.objection}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Uchraydi: <span className="font-bold text-slate-200">{item.frequencyPct}%</span> suhbatlarda ({item.count} marta)
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Win Rate</span>
                    <span className={`text-xl font-black ${item.winRate >= 60 ? 'text-emerald-400' : item.winRate >= 40 ? 'text-yellow-400' : 'text-red-400'}`}>{item.winRate}%</span>
                  </div>
                  {/* Mini bar */}
                  <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.winRate}%`, backgroundColor: item.color }} />
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                <span className="font-bold text-emerald-400 block mb-0.5">🏆 AI Tavsiya Etgan Eng Kuchli Javob:</span>
                <p className="text-slate-300 italic">{item.bestResponse}</p>
              </div>
            </div>
          ))}
        </div>
        {!isRealData && (
          <div className="p-3 bg-amber-900/20 border border-amber-500/20 rounded-xl flex items-start gap-2">
            <AlertTriangle size={14} className="text-amber-400 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-300">Hozir demo ma'lumotlar ko'rsatilmoqda. Qo'ng'iroq tahlillari bajarilib, AI e'tirozlarni aniqlasa — bu jadval real statistika bilan to'ladi.</p>
          </div>
        )}
      </div>
    </div>
  );
};
