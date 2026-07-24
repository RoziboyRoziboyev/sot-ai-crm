import React, { useState, useEffect } from 'react';
import { Crown, Trophy, Flame, TrendingUp, Clock, Phone, Star, Zap } from 'lucide-react';

/* ── SVG Score Ring ──────────────────────────────── */
function ScoreRing({ score = 0, max = 10, size = 52, strokeW = 4 }) {
  const pct = score / max;
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const [animPct, setAnimPct] = useState(0);

  useEffect(() => { const t = setTimeout(() => setAnimPct(pct), 200); return () => clearTimeout(t); }, [pct]);

  const color = pct >= 0.8 ? '#10b981' : pct >= 0.6 ? '#f59e0b' : '#f43f5e';
  const dash = circ * animPct;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(51,65,85,0.5)" strokeWidth={strokeW} />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={strokeW}
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1.3s cubic-bezier(0.16,1,0.3,1)' }}
        />
      </svg>
      <span className="relative z-10 text-xs font-black" style={{ color }}>{score}</span>
    </div>
  );
}

/* ── Podium Card ─────────────────────────────────── */
function PodiumCard({ seller, rank, sortBy }) {
  const isPod1 = rank === 1;
  const isPod2 = rank === 2;
  const isPod3 = rank === 3;

  const borderColor = isPod1 ? 'border-amber-500/50' : isPod2 ? 'border-slate-400/30' : 'border-amber-700/40';
  const bgGrad      = isPod1
    ? 'bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-900'
    : 'bg-gradient-to-b from-slate-900 to-slate-950';
  const ringColor   = isPod1 ? 'ring-amber-400' : isPod2 ? 'ring-slate-400/50' : 'ring-amber-700/60';
  const avatarSize  = isPod1 ? 'w-20 h-20' : 'w-16 h-16';
  const animCls     = isPod1 ? 'animate-podiumRise-d2' : isPod2 ? 'animate-podiumRise-d1' : 'animate-podiumRise-d3';

  const rankBadge = isPod1
    ? <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center shadow-xl shadow-amber-500/40 ring-4 ring-slate-900"><Crown className="w-5 h-5 text-slate-950 fill-slate-950" /></div>
    : isPod2
    ? <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-md">2</div>
    : <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-700 text-amber-100 font-black text-sm flex items-center justify-center shadow-md">3</div>;

  const metricValue = sortBy === 'revenue'
    ? `${(seller.todayRevenue / 1000000).toFixed(1)}M`
    : sortBy === 'aiScore'
    ? `${seller.avgAiScore}/10`
    : `${seller.todayTalkTimeMinutes} dq`;

  return (
    <div className={`relative p-5 pt-7 rounded-3xl border-2 ${borderColor} ${bgGrad} flex flex-col items-center text-center shadow-2xl ${animCls} ${isPod1 ? '-translate-y-2' : ''} hover-lift spotlight-card`}>
      {rankBadge}

      {/* Avatar */}
      <div className={`${avatarSize} rounded-full overflow-hidden ring-4 ${ringColor} shadow-xl mt-1 ${isPod1 ? 'shadow-amber-500/20' : ''}`}>
        <img src={seller.avatar} alt={seller.name} className="w-full h-full object-cover" />
      </div>

      {/* Name */}
      <div className="flex items-center space-x-1 mt-3">
        <h3 className={`font-extrabold text-slate-100 ${isPod1 ? 'text-base' : 'text-sm'}`}>{seller.name}</h3>
        {isPod1 && <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />}
      </div>

      {isPod1 && (
        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black mt-1 uppercase tracking-wider">
          Top Lider
        </span>
      )}

      {/* Score Ring + Key Metric */}
      <div className="mt-4 flex items-center space-x-3">
        <ScoreRing score={seller.avgAiScore} />
        <div className="text-left">
          <p className="text-[10px] text-slate-500 font-semibold">AI Ball</p>
          <p className={`font-black text-lg ${isPod1 ? 'text-gradient-gold' : 'text-slate-300'}`}>{metricValue}</p>
        </div>
      </div>

      {/* Stats mini grid */}
      <div className="mt-3 w-full grid grid-cols-2 gap-2 pt-3 border-t border-slate-800 text-xs">
        <div className={`p-2 rounded-xl border ${isPod1 ? 'bg-amber-950/40 border-amber-500/20' : 'bg-slate-950/60 border-slate-800/80'}`}>
          <span className="text-[10px] text-slate-500 block">Tushum</span>
          <span className={`font-black ${isPod1 ? 'text-amber-400' : 'text-emerald-400'}`}>{(seller.todayRevenue / 1000000).toFixed(1)}M</span>
        </div>
        <div className={`p-2 rounded-xl border ${isPod1 ? 'bg-purple-950/40 border-purple-500/20' : 'bg-slate-950/60 border-slate-800/80'}`}>
          <span className="text-[10px] text-slate-500 block">Suhbat</span>
          <span className={`font-black ${isPod1 ? 'text-purple-300' : 'text-sky-400'}`}>{seller.todayCallsCount} ta</span>
        </div>
      </div>
    </div>
  );
}

/* ── Main Leaderboard ────────────────────────────── */
export const Leaderboard = ({ sellers }) => {
  const [sortBy, setSortBy]           = useState('revenue');
  const [periodFilter, setPeriodFilter] = useState('today');

  const sortedSellers = [...sellers].sort((a, b) => {
    if (sortBy === 'revenue')  return b.todayRevenue - a.todayRevenue;
    if (sortBy === 'aiScore')  return b.avgAiScore - a.avgAiScore;
    if (sortBy === 'talkTime') return b.todayTalkTimeMinutes - a.todayTalkTimeMinutes;
    return 0;
  });

  const [top1, top2, top3] = sortedSellers;

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass p-4 rounded-2xl animate-fadeUp">
        <div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-extrabold text-slate-100 font-outfit">Sotuvchilar Reytingi</h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Tushum, muloqot vaqti va AI sifat ballari bo'yicha dinamik reyting</p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Sort Buttons */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {[
              { key: 'revenue',  label: 'Tushum',   color: 'bg-emerald-600' },
              { key: 'aiScore',  label: 'AI Ball',  color: 'bg-purple-600' },
              { key: 'talkTime', label: 'Muloqot',  color: 'bg-sky-600' },
            ].map(btn => (
              <button
                key={btn.key}
                onClick={() => setSortBy(btn.key)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  sortBy === btn.key ? `${btn.color} text-white shadow-md` : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Period */}
          <select
            value={periodFilter}
            onChange={e => setPeriodFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 rounded-xl text-xs px-3 py-2 font-medium focus:outline-none"
          >
            <option value="today">Kunlik</option>
            <option value="weekly">Haftalik</option>
            <option value="monthly">Oylik</option>
          </select>
        </div>
      </div>

      {/* ── Podium Top 3 ─────────────────────────── */}
      {sortedSellers.length >= 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          {/* Render order: 2, 1, 3 for visual podium */}
          {top2 && <PodiumCard seller={top2} rank={2} sortBy={sortBy} />}
          {top1 && <PodiumCard seller={top1} rank={1} sortBy={sortBy} />}
          {top3 && <PodiumCard seller={top3} rank={3} sortBy={sortBy} />}
        </div>
      )}

      {/* ── Full Table ───────────────────────────── */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden animate-fadeUp-d3">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-slate-100 font-outfit">Barcha Sotuvchilar Natijalari</h3>
          <div className="flex items-center space-x-2">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs text-slate-400 font-medium">{sortedSellers.length} ta sotuvchi faol</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800 text-[10px]">
              <tr>
                <th className="py-3.5 px-4"># Reyting</th>
                <th className="py-3.5 px-4">Sotuvchi</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Qo'ng'iroqlar</th>
                <th className="py-3.5 px-4">Muloqot Vaqti</th>
                <th className="py-3.5 px-4">Tushum</th>
                <th className="py-3.5 px-4">AI Balli</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {sortedSellers.map((seller, index) => (
                <tr key={seller.id} className="hover:bg-slate-850/60 transition-colors group">
                  <td className="py-4 px-4">
                    <span className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center ${
                      index === 0 ? 'bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 shadow-lg shadow-amber-500/30' :
                      index === 1 ? 'bg-slate-400 text-slate-950' :
                      index === 2 ? 'bg-amber-700 text-amber-100' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img src={seller.avatar} alt={seller.name} className="w-9 h-9 rounded-full object-cover border border-slate-700 group-hover:ring-2 group-hover:ring-indigo-500/30 transition-all" />
                      <div>
                        <p className="font-bold text-slate-100">{seller.name}</p>
                        <p className="text-[11px] text-slate-500 font-mono">{seller.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                      seller.status === 'online' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                      seller.status === 'break'  ? 'bg-amber-500/10  text-amber-400  border-amber-500/30' :
                      'bg-slate-800 text-slate-400 border-slate-700'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        seller.status === 'online' ? 'bg-emerald-400 animate-pulse' :
                        seller.status === 'break'  ? 'bg-amber-400' : 'bg-slate-500'
                      }`} />
                      <span>{seller.status === 'online' ? 'Ishda' : seller.status === 'break' ? 'Tanaffus' : 'Offline'}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-200">{seller.todayCallsCount} ta</td>
                  <td className="py-4 px-4 font-mono text-sky-400">{seller.todayTalkTimeMinutes} dq</td>
                  <td className="py-4 px-4 font-extrabold text-emerald-400">{seller.todayRevenue?.toLocaleString()} UZS</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <ScoreRing score={seller.avgAiScore} size={36} strokeW={3} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
