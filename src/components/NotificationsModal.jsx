import React from 'react';
import { AlertTriangle, X, CheckCircle2, ShieldAlert, FileText, ChevronRight } from 'lucide-react';

export const NotificationsModal = ({ isOpen, onClose, calls, onSelectCall }) => {
  if (!isOpen) return null;

  const flaggedCalls = calls.filter((c) => c.flagged || c.aiEvaluation.overallScore < 5.0);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mt-12">
        
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-rose-400">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="font-bold text-sm text-slate-100">Rahbariyat Bildirishnomalari</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 max-h-[70vh] overflow-y-auto space-y-3">
          {flaggedCalls.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2 opacity-80" />
              <p className="text-sm font-medium text-slate-200">Sifatsiz qo'ng'iroqlar yo'q</p>
              <p className="text-xs text-slate-500 mt-1">Barcha sotuvchilar AI scorecard bo'yicha 5.0 dan yuqori ball olgan.</p>
            </div>
          ) : (
            flaggedCalls.map((call) => (
              <div
                key={call.id}
                onClick={() => {
                  onSelectCall(call);
                  onClose();
                }}
                className="group p-3.5 rounded-xl bg-slate-850 border border-rose-500/30 hover:border-rose-500/60 bg-gradient-to-r from-rose-950/20 via-slate-900 to-slate-900 cursor-pointer transition-all hover:scale-[1.01]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-wide">
                      Diqqat: Past AI Ball ({call.aiEvaluation.overallScore}/10)
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">{call.date}</span>
                </div>

                <div className="mt-2 text-xs">
                  <p className="font-semibold text-slate-200">Sotuvchi: <span className="text-indigo-300">{call.sellerName}</span></p>
                  <p className="text-slate-400 mt-0.5">Mijoz: {call.leadName}</p>
                </div>

                <div className="mt-2.5 p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 italic line-clamp-2">
                  "{call.aiEvaluation.summary}"
                </div>

                <div className="mt-3 flex items-center justify-end text-xs text-indigo-400 group-hover:text-indigo-300 font-semibold space-x-1">
                  <span>Tahlilni ko'rish</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-500">
            * Score &lt; 5 bo'lgan muloqotlar avtomatik tartibda nazoratga olinadi.
          </p>
        </div>

      </div>
    </div>
  );
};
