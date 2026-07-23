import React, { useState } from 'react';
import { AlertOctagon, ShieldAlert, Play, FileText, CheckCircle, MessageSquare, AlertCircle } from 'lucide-react';

export const FlaggedCallsAlerts = ({ calls, onSelectCall }) => {
  const flaggedCalls = calls.filter((c) => c.flagged || c.aiEvaluation.overallScore < 5.0);
  const [coachingNotes, setCoachingNotes] = useState({});

  const handleSaveCoachingNote = (callId, note) => {
    setCoachingNotes(prev => ({ ...prev, [callId]: note }));
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex items-center justify-between bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-900 p-5 rounded-2xl border border-rose-500/30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">Sifatsiz Qo'ng'iroqlar Nazorati (Flagged Calls)</h2>
            <p className="text-xs text-rose-300/80">
              AI bahosi 5.0 dan past bo'lgan suhbatlar rahbariyat va trenerlar diqqat markazida
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-bold">
          {flaggedCalls.length} ta ko'rib chiqilishi kerak
        </span>
      </div>

      {/* Flagged Calls List */}
      <div className="grid grid-cols-1 gap-4">
        {flaggedCalls.length === 0 ? (
          <div className="p-12 text-center bg-slate-900 rounded-2xl border border-slate-800 text-slate-400">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3 opacity-80" />
            <h3 className="font-bold text-sm text-slate-200">Barcha qo'ng'iroqlar munosib darajada</h3>
            <p className="text-xs text-slate-500 mt-1">Oxirgi vaqt ichida past AI balli muloqotlar qayd etilmadi.</p>
          </div>
        ) : (
          flaggedCalls.map((call) => (
            <div
              key={call.id}
              className="p-5 rounded-2xl bg-slate-900 border border-rose-500/30 hover:border-rose-500/60 shadow-xl transition-all space-y-4"
            >
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/40 text-xs font-black">
                      AI Ball: {call.aiEvaluation.overallScore} / 10
                    </span>
                    <span className="text-xs font-mono text-slate-400">{call.date}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-100 mt-1">
                    Sotuvchi: <span className="text-indigo-300">{call.sellerName}</span> &bull; Mijoz: {call.leadName}
                  </h3>
                </div>

                <button
                  onClick={() => onSelectCall(call)}
                  className="flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>To'liq AI Scorecard va Audioni Eshitish</span>
                </button>
              </div>

              {/* AI Summary */}
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
                <p className="font-semibold text-rose-400 mb-1">AI Tahlil Xulosasi:</p>
                <p className="italic">"{call.aiEvaluation.summary}"</p>
              </div>

              {/* Coaching Feedback Input */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center space-x-1">
                  <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Rahbariyat koachig tavsiyasi (Sotuvchiga yuboriladi):</span>
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Masalan: Keyingi safar e'tiroz kelganda darhol narxni tushirmasdan, foydani tushuntiring..."
                    value={coachingNotes[call.id] || ''}
                    onChange={(e) => handleSaveCoachingNote(call.id, e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={() => alert(`Sotuvchi ${call.sellerName} ga bildirishnoma yuborildi!`)}
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm"
                  >
                    Yuborish
                  </button>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};
