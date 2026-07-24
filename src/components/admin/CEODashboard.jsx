import React, { useEffect, useRef, useState } from 'react';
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
  Brain,
  Activity
} from 'lucide-react';

/* ── Animated Count-Up Hook ────────────────────── */
function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setValue(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return value;
}

/* ── SVG Progress Ring ─────────────────────────── */
function MetricRing({ pct = 0, size = 64, strokeW = 5, color = '#6366f1', label, value }) {
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const [animPct, setAnimPct] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setAnimPct(pct), 100);
    return () => clearTimeout(t);
  }, [pct]);

  const dash = circ * (animPct / 100);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(51,65,85,0.4)" strokeWidth={strokeW} />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={strokeW}
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1.2s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <div className="text-center z-10">
        <p className="text-[10px] font-black leading-none" style={{ color }}>{value}</p>
      </div>
    </div>
  );
}

/* ── Sparkline Mini Chart ─────────────────────── */
function Sparkline({ data = [], color = '#6366f1' }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80, h = 28;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="opacity-70">
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </linearGradient>
      </defs>
      <polyline
        points={pts}
        fill="none"
        stroke={`url(#sg-${color.replace('#', '')})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Animated Metric Card ────────────────────── */
function MetricCard({ icon, label, value, displayValue, unit = '', trend, trendLabel, ringPct, ringColor, sparkData, sparkColor, delay = 0 }) {
  const animVal = useCountUp(value, 1000);

  return (
    <div
      className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 spotlight-card hover-lift animate-fadeUp"
      style={{ animationDelay: `${delay}s`, animationFillMode: 'both' }}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">{label}</p>
          <div className="flex items-end space-x-1">
            <p className="text-xl font-black text-slate-100 font-outfit shimmer-text">
              {displayValue || animVal.toLocaleString()}
            </p>
            {unit && <span className="text-xs text-slate-400 font-bold mb-0.5">{unit}</span>}
          </div>
          {trend !== undefined && (
            <div className={`flex items-center text-[11px] font-bold ${trend >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              <ArrowUpRight className={`w-3.5 h-3.5 mr-0.5 ${trend < 0 ? 'rotate-180' : ''}`} />
              <span>{trend >= 0 ? '+' : ''}{trend}% {trendLabel}</span>
            </div>
          )}
        </div>

        {ringPct !== undefined ? (
          <MetricRing pct={ringPct} color={ringColor} value={`${ringPct}%`} />
        ) : (
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${ringColor}18` }}>
            <span style={{ color: ringColor }}>{icon}</span>
          </div>
        )}
      </div>

      {sparkData && (
        <div className="pt-1">
          <Sparkline data={sparkData} color={sparkColor || ringColor} />
        </div>
      )}
    </div>
  );
}

/* ── Main CEO Dashboard ──────────────────────── */
export const CEODashboard = ({ sellers, calls, leads }) => {
  const totalRevenue    = 145000000;
  const pipelineValue  = 380000000;
  const conversionRate = 28.4;
  const companyAiHealth = 8.6;

  const topSellers   = [...sellers].sort((a, b) => b.assignedLeadsCount - a.assignedLeadsCount);
  const flaggedCalls = calls.filter(c => c.flagged || (c.aiEvaluation && c.aiEvaluation.overallScore < 5.0));

  const sparkRevenue = [82, 91, 78, 95, 88, 103, 112, 98, 120, 115, 130, 145];
  const sparkPipeline= [210, 250, 280, 310, 290, 330, 360, 355, 370, 368, 378, 380];
  const sparkConv    = [22, 24, 21, 26, 25, 27, 28, 27, 29, 28, 28, 28];

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Executive Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/25 shadow-2xl glow-indigo flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        {/* background decoration */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle at 80% 50%, #6366f1 0%, transparent 60%)'
        }} />

        <div className="space-y-2 relative">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-black uppercase tracking-wider">
              CEO Executive Mode
            </span>
            <span className="text-xs text-slate-400 font-mono">Bosh Boshqaruv Analitikasi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100 font-outfit">
            Kompaniya Sotuvlari & AI Salomatlik Ko'rsatkichi
          </h2>
          <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
            Sotuvchilar samaradorligi, oylik tushum va suhbatlar sifati bo'yicha strategik hisobot
          </p>
        </div>

        {/* AI Health Gauge */}
        <div className="p-5 rounded-2xl glass flex items-center space-x-4 min-w-64 relative shrink-0">
          <div className="relative">
            <MetricRing pct={86} size={72} strokeW={6} color="#10b981" value={`${companyAiHealth}`} />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">AI Salomatlik Bali</p>
            <p className="text-lg font-black text-emerald-400 font-outfit">{companyAiHealth} <span className="text-slate-500 text-sm">/ 10</span></p>
            <p className="text-[10px] text-slate-500 mt-0.5">Skript rioyasi va mijoz qoniqishi</p>
          </div>
        </div>
      </div>

      {/* CEO Credentials Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-slate-950 border border-indigo-500/30 shadow-xl space-y-3 animate-fadeUp-d1">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 font-bold text-xs">🔑 LOGIN PAROLLAR</span>
            <h3 className="font-extrabold text-sm text-slate-100">Kompaniya ROP va Operatorlar Kirish Kalitlari</h3>
          </div>
          <span className="text-[11px] text-indigo-300 font-mono">CEO uchun ma'lumotlar</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-slate-950 border border-purple-500/30 space-y-1 text-xs hover-lift">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-100">🛡️ ROP (Boshliq)</span>
              <span className="text-[10px] text-purple-400 font-mono">ROP</span>
            </div>
            <p className="text-[11px] font-mono text-purple-300">Email: <span className="text-slate-200">rop@sotai.uz</span></p>
            <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">123456</span></p>
          </div>

          {sellers.map((s) => (
            <div key={s.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs hover-lift">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100">📱 {s.name}</span>
                <span className="text-[10px] text-emerald-400 font-mono">Operator</span>
              </div>
              <p className="text-[11px] font-mono text-indigo-300">Email: <span className="text-slate-200">{s.email || `${s.name.toLowerCase().replace(/\s+/g, '')}@sotai.uz`}</span></p>
              <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">{s.password || '123456'}</span></p>
            </div>
          ))}
        </div>
      </div>

      {/* Animated Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Oylik Yopilgan Bitimlar"
          value={145}
          displayValue="145,000,000"
          unit="UZS"
          trend={18}
          trendLabel="o'tgan oyga nisbatan"
          ringColor="#10b981"
          ringPct={72}
          sparkData={sparkRevenue}
          sparkColor="#10b981"
          icon={<DollarSign className="w-5 h-5" />}
          delay={0.05}
        />
        <MetricCard
          label="Kutilayotgan Voronka"
          value={380}
          displayValue="380,000,000"
          unit="UZS"
          ringColor="#6366f1"
          ringPct={85}
          sparkData={sparkPipeline}
          sparkColor="#6366f1"
          icon={<TrendingUp className="w-5 h-5" />}
          delay={0.1}
        />
        <MetricCard
          label="Konversiya Ko'rsatkichi"
          value={28}
          displayValue="28.4"
          unit="%"
          ringColor="#a855f7"
          ringPct={57}
          sparkData={sparkConv}
          sparkColor="#a855f7"
          icon={<Target className="w-5 h-5" />}
          delay={0.15}
        />
        <MetricCard
          label="Sifatsiz Qo'ng'iroqlar"
          value={flaggedCalls.length}
          displayValue={String(flaggedCalls.length)}
          unit="ta"
          ringColor="#f43f5e"
          ringPct={flaggedCalls.length * 10}
          icon={<ShieldAlert className="w-5 h-5" />}
          delay={0.2}
        />
      </div>

      {/* Strategic AI Insights */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 animate-fadeUp-d3">
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-extrabold text-slate-100 font-outfit">CEO Uchun Strategik AI Tavsiyalari</h3>
          <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 text-[10px] font-black border border-indigo-500/20">AI GENERATED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
          <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/25 space-y-2 hover-lift spotlight-card">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Bitim Yopish Konversiyasini Oshirish:</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Sotuvchilar suhbat oxirida aniq qadam (Follow-up meeting) belgilashda <strong className="text-indigo-300">22% holatda</strong> susaymoqda. ROP skriptiga majburiy taqvim uchrashuvi bandini qo'shish tavsiya etiladi.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/25 space-y-2 hover-lift spotlight-card">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Top Sotuvchi Tajribasini Ommalashtirish:</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Sotuvchi <strong className="text-emerald-300">Jasur Rahimov</strong> e'tirozlar bilan ishlashda 94% ball olgan. Uning AI transkriptlarini boshqa sotuvchilar uchun namuna sifatida tarqatish lozim.
            </p>
          </div>
        </div>
      </div>

      {/* CEO Leaderboard Preview */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 animate-fadeUp-d4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Sotuvchilar Top Reytingi (CEO View)</span>
        </h3>

        <div className="divide-y divide-slate-800 text-xs">
          {topSellers.map((seller, idx) => (
            <div key={seller.id} className="py-3 flex items-center justify-between group hover:bg-slate-950/50 px-2 -mx-2 rounded-xl transition-colors">
              <div className="flex items-center space-x-3">
                <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-[11px] ${
                  idx === 0 ? 'bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 shadow-lg shadow-amber-500/30' 
                            : idx === 1 ? 'bg-slate-400 text-slate-950' 
                            : idx === 2 ? 'bg-amber-700 text-amber-100' 
                            : 'bg-slate-800 text-slate-400'
                }`}>
                  {idx + 1}
                </span>
                <div>
                  <p className="font-bold text-slate-100">{seller.name}</p>
                  <p className="text-[10px] text-slate-500">{seller.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-right">
                <div>
                  <p className="font-extrabold text-indigo-300">{seller.assignedLeadsCount} ta lid</p>
                  <p className="text-[10px] text-slate-600">Taqsimlangan</p>
                </div>
                <span className={`px-2.5 py-1 rounded-lg font-bold border text-[10px] ${
                  seller.status === 'online' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-pulse-ring' :
                  seller.status === 'break'  ? 'bg-amber-500/10  text-amber-400  border-amber-500/30' :
                  'bg-slate-700/40 text-slate-400 border-slate-700'
                }`}>
                  {seller.status === 'online' ? 'ONLINE' : seller.status === 'break' ? 'TANAFFUS' : 'OFFLINE'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
