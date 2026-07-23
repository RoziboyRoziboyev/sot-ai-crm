import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Award, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  BarChart3, 
  Users,
  Target,
  ArrowUpRight,
  ShieldAlert,
  Brain
} from 'lucide-react';

export const CEODashboard = ({ sellers, calls, leads }) => {
  const totalRevenue = 145000000; // UZS
  const pipelineValue = 380000000; // UZS
  const conversionRate = 28.4; // %
  const companyAiHealth = 8.6; // / 10

  const topSellers = [...sellers].sort((a, b) => b.assignedLeadsCount - a.assignedLeadsCount);
  const flaggedCalls = calls.filter(c => c.flagged || (c.aiEvaluation && c.aiEvaluation.overallScore < 5.0));

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Executive Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-black uppercase">
              CEO Executive Mode
            </span>
            <span className="text-xs text-slate-400 font-mono">Bosh Boshqaruv Analitikasi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            Kompaniya Sotuvlari va AI Salomatlik Ko'rsatkichi
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Sotuvchilar samaradorligi, oylik tushum va suhbatlar sifati bo'yicha yuqori darajadagi strategik hisobot
          </p>
        </div>

        {/* AI Health Gauge Widget */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center space-x-4 min-w-64">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-emerald-500/30">
            {companyAiHealth}
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">AI Salomatlik Bali</p>
            <p className="text-sm font-extrabold text-emerald-400">A'lo Darajada (86%)</p>
            <p className="text-[10px] text-slate-500">Skript rioyasi va mijoz qoniqishi</p>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Revenue */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Oylik Yopilgan Bitimlar:</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-slate-100">145,000,000 UZS</p>
          <div className="flex items-center text-[11px] text-emerald-400 font-bold">
            <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
            <span>O'tgan oyga nisbatan +18%</span>
          </div>
        </div>

        {/* Pipeline Potential */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Kutilayotgan Voronka Byudjeti:</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-slate-100">380,000,000 UZS</p>
          <p className="text-[11px] text-slate-400">Jami faol lidlar summasi</p>
        </div>

        {/* Conversion Rate */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Konversiya Ko'rsatkichi:</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-slate-100">{conversionRate}%</p>
          <div className="flex items-center text-[11px] text-purple-400 font-bold">
            <span>Liddan xaridgacha o'rtacha</span>
          </div>
        </div>

        {/* Flagged Alert Summary */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Sifatsiz Qo'ng'iroqlar:</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-rose-400">{flaggedCalls.length} ta suhbat</p>
          <p className="text-[11px] text-slate-400">ROP aralashuvini talab etadi</p>
        </div>

      </div>

      {/* Strategic AI Executive Insights */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-extrabold text-slate-100">CEO Uchun Strategik AI Tavsiyalari</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
          <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/30 space-y-1">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Bitim Yopish (Closing) Konversiyasini Oshirish:</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Sotuvchilar suhbat oxirida aniq qadam (Follow-up meeting) belgilashda 22% holatda susaymoqda. ROP skriptiga majburiy taqvim uchrashuvi bandini qo'shish tavsiya etiladi.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-1">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Top Sotuvchi Tajribasini Ommalashtirish:</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Sotuvchi <strong>Jasur Rahimov</strong> e'tirozlar bilan ishlashda 94% ball olgan. Uning suhbatlarining AI transkriptlarini boshqa sotuvchilar uchun namuna sifatida tarqatish lozim.
            </p>
          </div>
        </div>
      </div>

      {/* CEO Leaderboard Preview */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Sotuvchilar Top Reytingi (CEO View)</span>
        </h3>

        <div className="divide-y divide-slate-800 text-xs">
          {topSellers.map((seller, idx) => (
            <div key={seller.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[11px] ${
                  idx === 0 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}>
                  #{idx + 1}
                </span>
                <div>
                  <p className="font-bold text-slate-100">{seller.name}</p>
                  <p className="text-[10px] text-slate-400">{seller.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-right">
                <div>
                  <p className="font-extrabold text-indigo-300">{seller.assignedLeadsCount} ta lid</p>
                  <p className="text-[10px] text-slate-500">Taqsimlangan</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/30">
                  ONLINE
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
