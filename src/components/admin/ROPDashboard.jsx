import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertOctagon, 
  FileText, 
  Headphones, 
  Sliders, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Play, 
  AlertTriangle,
  User,
  Clock
} from 'lucide-react';

export const ROPDashboard = ({ sellers, calls, onOpenScriptConstructor, onSelectCall }) => {
  const [filterSeller, setFilterSeller] = useState('all');

  const scriptComplianceAvg = 89.2; // %
  const forbiddenWordViolations = 3; // total count detected by AI

  const filteredCalls = filterSeller === 'all'
    ? calls
    : calls.filter(c => c.sellerName === filterSeller);

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* ROP Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 border border-purple-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-black uppercase">
              ROP (Sotuv Boshlig'i) Paneli
            </span>
            <span className="text-xs text-slate-400 font-mono">Sifat Nazorati va Skript Auditi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            Sotuvchilar Suhbatlari Auditi va Skript Nazorati
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Abdulboriy sotuv metodologiyasi va taqiqlangan so'zlar bo'yicha har bir suhbatni chuqur tahlil qiling
          </p>
        </div>

        <button
          onClick={onOpenScriptConstructor}
          className="flex items-center justify-center space-x-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-xl shadow-purple-600/30 transition-transform active:scale-95 self-start md:self-auto"
        >
          <Sliders className="w-4 h-4" />
          <span>Skript & Taqiqlangan So'zlar Konstruktori</span>
        </button>
      </div>

      {/* ROP Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Skriptga Moslik O'rtacha:</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-emerald-400">{scriptComplianceAvg}%</p>
          <p className="text-[11px] text-slate-400">Metodologiya mezonlari bajarilishi</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Taqiqlangan So'zlar Tutilishi:</span>
            <AlertOctagon className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl font-black text-rose-400">{forbiddenWordViolations} ta holat</p>
          <p className="text-[11px] text-slate-400">AI tomonidan taqiqlangan so'zlar tutildi</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Jami Eshitilgan Suhbatlar:</span>
            <Headphones className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-indigo-300">{calls.length} ta audio</p>
          <p className="text-[11px] text-slate-400">Avtomatik transkripsiyalangan</p>
        </div>

      </div>

      {/* Call Filter & Audio Audit List */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Sotuvchilar Suhbatlari Audit Ro'yxati</h3>
          </div>

          {/* Seller Filter dropdown */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-semibold">Sotuvchi:</span>
            <select
              value={filterSeller}
              onChange={(e) => setFilterSeller(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="all">Barcha Sotuvchilar</option>
              {sellers.map(s => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Calls Feed Table */}
        <div className="space-y-3">
          {filteredCalls.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 font-medium">
              Ushbu sotuvchi bo'yicha suhbatlar topilmadi.
            </div>
          ) : (
            filteredCalls.map((call) => (
              <div
                key={call.id}
                onClick={() => onSelectCall(call)}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-sm text-slate-100">{call.leadName}</span>
                    <span className="text-xs text-slate-400">(&bull; {call.sellerName})</span>
                    {call.flagged && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Sifatsiz (Flagged)</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-1">
                    {call.aiEvaluation?.summary || "AI scorecard suhbat xulosasi shakllantirildi."}
                  </p>

                  <div className="flex items-center space-x-4 text-[11px] text-slate-500 pt-1">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{call.durationSeconds} sek</span>
                    </span>
                    <span>Sana: {call.date}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 self-end sm:self-center">
                  <div className="text-right">
                    <p className="text-xs font-semibold text-slate-400">AI Scorecard:</p>
                    <p className={`text-base font-black ${
                      (call.aiEvaluation?.overallScore || 8) >= 7 ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {call.aiEvaluation?.overallScore || 8.5} / 10
                    </p>
                  </div>

                  <button className="p-3 rounded-xl bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white border border-indigo-500/30 transition-all">
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
};
