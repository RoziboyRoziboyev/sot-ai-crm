import React, { useState, useEffect } from 'react';
import { Power, Coffee, CheckCircle, Clock, ShieldCheck, Zap, AlertCircle } from 'lucide-react';

export const ShiftManager = ({ activeSeller, onStatusChange }) => {
  const [seconds, setSeconds] = useState(activeSeller.shiftDurationSeconds || 0);

  useEffect(() => {
    let timer = null;
    if (activeSeller.status === 'online') {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [activeSeller.status]);

  const formatTimer = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      
      {/* Top Seller Info & Shift Status Badge */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img src={activeSeller.avatar} alt={activeSeller.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500" />
            <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-slate-900 ${
              activeSeller.status === 'online' ? 'bg-emerald-500 animate-pulse' :
              activeSeller.status === 'break' ? 'bg-amber-500' : 'bg-slate-500'
            }`} />
          </div>
          <div>
            <h2 className="font-bold text-slate-100 text-base">{activeSeller.name}</h2>
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <span>{activeSeller.role}</span>
              <span>&bull;</span>
              <span className="text-purple-400 font-bold">AI Rating: {activeSeller.avgAiScore}/10</span>
            </div>
          </div>
        </div>

        {/* Live Timer */}
        <div className="text-right">
          <div className="flex items-center space-x-1 text-slate-400 text-xs">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>Ish Vaqti Taymeri:</span>
          </div>
          <span className="font-mono text-lg font-black text-slate-100">{formatTimer(seconds)}</span>
        </div>
      </div>

      {/* Shift Status Control Buttons */}
      <div className="grid grid-cols-3 gap-2.5 pt-2">
        
        {/* Button 1: Ishdaman (Online) */}
        <button
          onClick={() => onStatusChange('online')}
          className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-bold transition-all ${
            activeSeller.status === 'online'
              ? 'bg-gradient-to-tr from-emerald-600 to-teal-600 text-white border-emerald-400 shadow-lg shadow-emerald-600/30 scale-[1.02]'
              : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-emerald-400 hover:bg-slate-900'
          }`}
        >
          <Power className="w-5 h-5 mb-1" />
          <span>Ishdaman</span>
          <span className="text-[10px] font-normal opacity-80">Lidlar keladi</span>
        </button>

        {/* Button 2: Tanaffus (On Break) */}
        <button
          onClick={() => onStatusChange('break')}
          className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-bold transition-all ${
            activeSeller.status === 'break'
              ? 'bg-gradient-to-tr from-amber-600 to-yellow-600 text-white border-amber-400 shadow-lg shadow-amber-600/30 scale-[1.02]'
              : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-amber-400 hover:bg-slate-900'
          }`}
        >
          <Coffee className="w-5 h-5 mb-1" />
          <span>Tanaffus</span>
          <span className="text-[10px] font-normal opacity-80">Vaqtincha to'xtash</span>
        </button>

        {/* Button 3: Ishni yakunladim (Offline) */}
        <button
          onClick={() => onStatusChange('offline')}
          className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-bold transition-all ${
            activeSeller.status === 'offline'
              ? 'bg-gradient-to-tr from-rose-600 to-red-600 text-white border-rose-400 shadow-lg shadow-rose-600/30 scale-[1.02]'
              : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-rose-400 hover:bg-slate-900'
          }`}
        >
          <CheckCircle className="w-5 h-5 mb-1" />
          <span>Yakunladim</span>
          <span className="text-[10px] font-normal opacity-80">Offline status</span>
        </button>

      </div>

      {/* Auto Lead Assignment Notification Banner */}
      <div className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
        activeSeller.status === 'online'
          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
          : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
      }`}>
        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4" />
          <span>
            {activeSeller.status === 'online'
              ? "Tizim faol: Yangi kelgan lidlar avtomatik navbatga biriktirilmoqda."
              : "Status 'Ishdaman' holatida bo'lmasa, yangi lidlar taqsimlanmaydi."}
          </span>
        </div>
        <span className="font-bold text-slate-100">{activeSeller.assignedLeadsCount} ta lid biriktirilgan</span>
      </div>

    </div>
  );
};
