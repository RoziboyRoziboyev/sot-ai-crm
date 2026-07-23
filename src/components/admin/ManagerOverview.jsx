import React from 'react';
import { 
  Users, 
  PhoneCall, 
  TrendingUp, 
  Award, 
  Clock, 
  ShieldCheck, 
  UserCheck, 
  UserX, 
  Coffee,
  DollarSign
} from 'lucide-react';

export const ManagerOverview = ({ sellers, calls }) => {
  const onlineCount = sellers.filter(s => s.status === 'online').length;
  const breakCount = sellers.filter(s => s.status === 'break').length;
  const offlineCount = sellers.filter(s => s.status === 'offline').length;

  const totalRevenue = sellers.reduce((acc, s) => acc + s.todayRevenue, 0);
  const totalCalls = sellers.reduce((acc, s) => acc + s.todayCallsCount, 0);
  const totalTalkTime = sellers.reduce((acc, s) => acc + s.todayTalkTimeMinutes, 0);
  
  const avgSystemAiScore = (
    sellers.reduce((acc, s) => acc + s.avgAiScore, 0) / (sellers.length || 1)
  ).toFixed(1);

  return (
    <div className="space-y-6">
      
      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Shift Status & Sellers */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sotuvchilar Holati</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-2xl font-black text-slate-100">{sellers.length} ta</span>
            <span className="text-xs text-slate-400">Jami sotuvchilar</span>
          </div>
          
          <div className="mt-4 grid grid-cols-3 gap-1 pt-3 border-t border-slate-800 text-[11px]">
            <div className="flex items-center space-x-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold">{onlineCount} Ishda</span>
            </div>
            <div className="flex items-center space-x-1 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="font-semibold">{breakCount} Tanaffus</span>
            </div>
            <div className="flex items-center space-x-1 text-slate-500">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              <span className="font-semibold">{offlineCount} Offline</span>
            </div>
          </div>
        </div>

        {/* Card 2: Today Revenue */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Kunlik Tushum</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-emerald-400">
              {(totalRevenue / 1000000).toFixed(1)} mln <span className="text-sm font-semibold">UZS</span>
            </span>
          </div>
          <div className="mt-4 flex items-center space-x-1 text-[11px] text-emerald-300/80 pt-3 border-t border-slate-800">
            <span className="font-bold">+18.5%</span>
            <span className="text-slate-400">kechagiga nisbatan</span>
          </div>
        </div>

        {/* Card 3: AI Quality Index */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Sifat Indeksi</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-2xl font-black text-purple-300">{avgSystemAiScore}</span>
            <span className="text-xs text-slate-400">/ 10 ball</span>
          </div>
          <div className="mt-4 flex items-center space-x-1 text-[11px] text-slate-400 pt-3 border-t border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>5 mezon bo'yicha LLM bahosi</span>
          </div>
        </div>

        {/* Card 4: Talk Time & Calls */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Muloqot Hajmi</span>
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
              <PhoneCall className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-2xl font-black text-slate-100">{totalCalls} ta</span>
            <span className="text-xs text-slate-400">({totalTalkTime} daqiqa)</span>
          </div>
          <div className="mt-4 flex items-center space-x-1 text-[11px] text-slate-400 pt-3 border-t border-slate-800">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>O'rtacha muloqot: {(totalTalkTime / (totalCalls || 1)).toFixed(1)} daq</span>
          </div>
        </div>

      </div>

    </div>
  );
};
