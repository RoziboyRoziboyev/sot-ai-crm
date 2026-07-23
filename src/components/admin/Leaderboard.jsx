import React, { useState } from 'react';
import { Crown, Trophy, Award, TrendingUp, Clock, Phone, Star, Filter, Flame } from 'lucide-react';

export const Leaderboard = ({ sellers }) => {
  const [sortBy, setSortBy] = useState('revenue'); // 'revenue' | 'aiScore' | 'talkTime'
  const [periodFilter, setPeriodFilter] = useState('today'); // 'today' | 'weekly' | 'monthly'

  // Sort sellers according to metric
  const sortedSellers = [...sellers].sort((a, b) => {
    if (sortBy === 'revenue') return b.todayRevenue - a.todayRevenue;
    if (sortBy === 'aiScore') return b.avgAiScore - a.avgAiScore;
    if (sortBy === 'talkTime') return b.todayTalkTimeMinutes - a.todayTalkTimeMinutes;
    return 0;
  });

  const top1 = sortedSellers[0];
  const top2 = sortedSellers[1];
  const top3 = sortedSellers[2];

  return (
    <div className="space-y-6">
      
      {/* Header & Metric Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-slate-100">Sotuvchilar Reytingi (Leaderboard)</h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Sotuvchilarning tushum, muloqot vaqti va AI sifat ballari bo'yicha dinamik reytingi
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2">
          {/* Metric Sort Buttons */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setSortBy('revenue')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                sortBy === 'revenue' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tushum (Revenue)
            </button>
            <button
              onClick={() => setSortBy('aiScore')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                sortBy === 'aiScore' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              AI Sifat Balli
            </button>
            <button
              onClick={() => setSortBy('talkTime')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                sortBy === 'talkTime' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Muloqot Vaqti
            </button>
          </div>

          {/* Period Filter */}
          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 rounded-xl text-xs px-3 py-2 font-medium focus:outline-none"
          >
            <option value="today">Kunlik Dinamika</option>
            <option value="weekly">Haftalik Dinamika</option>
            <option value="monthly">Oylik Dinamika</option>
          </select>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* #2 Rank Card */}
        {top2 && (
          <div className="relative p-5 rounded-2xl bg-gradient-to-b from-slate-850 to-slate-900 border border-slate-700/60 shadow-xl flex flex-col items-center text-center">
            <div className="absolute -top-3 w-7 h-7 rounded-full bg-slate-400 text-slate-950 font-black text-xs flex items-center justify-center shadow-md">
              2
            </div>
            <img src={top2.avatar} alt={top2.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-slate-400/40 mt-2" />
            <h3 className="font-bold text-sm text-slate-100 mt-3">{top2.name}</h3>
            <p className="text-xs text-slate-400">{top2.role}</p>

            <div className="mt-4 w-full grid grid-cols-2 gap-2 pt-3 border-t border-slate-800 text-xs">
              <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">Tushum</span>
                <span className="font-bold text-emerald-400">{(top2.todayRevenue / 1000000).toFixed(1)}M UZS</span>
              </div>
              <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">AI Ball</span>
                <span className="font-bold text-purple-300">{top2.avgAiScore} / 10</span>
              </div>
            </div>
          </div>
        )}

        {/* #1 Champion Rank Card */}
        {top1 && (
          <div className="relative p-6 rounded-2xl bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-900 border-2 border-amber-500/50 shadow-2xl shadow-amber-500/10 flex flex-col items-center text-center transform -translate-y-1">
            <div className="absolute -top-4 w-9 h-9 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 font-black text-sm flex items-center justify-center shadow-lg shadow-amber-500/40 ring-4 ring-slate-900">
              <Crown className="w-5 h-5 text-slate-950 fill-slate-950" />
            </div>
            <img src={top1.avatar} alt={top1.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-amber-400 shadow-xl mt-2" />
            <div className="flex items-center space-x-1 mt-3">
              <h3 className="font-extrabold text-base text-slate-100">{top1.name}</h3>
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold mt-1 uppercase">
              Top Lider sotuvchi
            </span>

            <div className="mt-4 w-full grid grid-cols-2 gap-2 pt-3 border-t border-slate-800 text-xs">
              <div className="bg-amber-950/40 p-2.5 rounded-xl border border-amber-500/30">
                <span className="text-[10px] text-amber-200/70 block">Tushum</span>
                <span className="font-black text-amber-400 text-sm">{(top1.todayRevenue / 1000000).toFixed(1)}M UZS</span>
              </div>
              <div className="bg-purple-950/40 p-2.5 rounded-xl border border-purple-500/30">
                <span className="text-[10px] text-purple-200/70 block">AI Ball</span>
                <span className="font-black text-purple-300 text-sm">{top1.avgAiScore} / 10</span>
              </div>
            </div>
          </div>
        )}

        {/* #3 Rank Card */}
        {top3 && (
          <div className="relative p-5 rounded-2xl bg-gradient-to-b from-slate-850 to-slate-900 border border-slate-700/60 shadow-xl flex flex-col items-center text-center">
            <div className="absolute -top-3 w-7 h-7 rounded-full bg-amber-700 text-amber-100 font-black text-xs flex items-center justify-center shadow-md">
              3
            </div>
            <img src={top3.avatar} alt={top3.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-amber-700/50 mt-2" />
            <h3 className="font-bold text-sm text-slate-100 mt-3">{top3.name}</h3>
            <p className="text-xs text-slate-400">{top3.role}</p>

            <div className="mt-4 w-full grid grid-cols-2 gap-2 pt-3 border-t border-slate-800 text-xs">
              <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">Tushum</span>
                <span className="font-bold text-emerald-400">{(top3.todayRevenue / 1000000).toFixed(1)}M UZS</span>
              </div>
              <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-800/80">
                <span className="text-[10px] text-slate-400 block">AI Ball</span>
                <span className="font-bold text-purple-300">{top3.avgAiScore} / 10</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-100">Barcha Sotuvchilar Natijalari Jadvali</h3>
          <span className="text-xs text-slate-400 font-medium">{sortedSellers.length} ta sotuvchi faol</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4"># Reyting</th>
                <th className="py-3.5 px-4">Sotuvchi</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Qo'ng'iroqlar</th>
                <th className="py-3.5 px-4">Muloqot Vaqti</th>
                <th className="py-3.5 px-4">Tushum (Revenue)</th>
                <th className="py-3.5 px-4">AI Sifat Balli</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {sortedSellers.map((seller, index) => (
                <tr key={seller.id} className="hover:bg-slate-850/60 transition-colors">
                  <td className="py-4 px-4">
                    <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center ${
                      index === 0 ? 'bg-amber-400 text-slate-950' :
                      index === 1 ? 'bg-slate-400 text-slate-950' :
                      index === 2 ? 'bg-amber-700 text-amber-100' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img src={seller.avatar} alt={seller.name} className="w-9 h-9 rounded-full object-cover border border-slate-700" />
                      <div>
                        <p className="font-bold text-slate-100">{seller.name}</p>
                        <p className="text-[11px] text-slate-400">{seller.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                      seller.status === 'online' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                      seller.status === 'break' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                      'bg-slate-800 text-slate-400 border-slate-700'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        seller.status === 'online' ? 'bg-emerald-400' :
                        seller.status === 'break' ? 'bg-amber-400' : 'bg-slate-500'
                      }`} />
                      <span>{seller.status === 'online' ? 'Ishda' : seller.status === 'break' ? 'Tanaffus' : 'Offline'}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-200">
                    {seller.todayCallsCount} ta
                  </td>
                  <td className="py-4 px-4 font-mono text-sky-400">
                    {seller.todayTalkTimeMinutes} daq
                  </td>
                  <td className="py-4 px-4 font-extrabold text-emerald-400">
                    {seller.todayRevenue.toLocaleString()} UZS
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <span className={`font-black text-xs px-2.5 py-1 rounded-lg border ${
                        seller.avgAiScore >= 8 ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
                        seller.avgAiScore >= 6 ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
                        'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      }`}>
                        {seller.avgAiScore} / 10
                      </span>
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
