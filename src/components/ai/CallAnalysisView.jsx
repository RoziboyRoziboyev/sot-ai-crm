import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ShieldCheck, 
  ShieldAlert, 
  Award, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Lightbulb, 
  User, 
  Headphones,
  Languages,
  Clock,
  Sparkles
} from 'lucide-react';

export const CallAnalysisView = ({ call, onClose }) => {
  if (!call) return null;

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('scorecard'); // 'scorecard' | 'transcript'

  const { aiEvaluation } = call;
  const overallScore = aiEvaluation?.overallScore ?? 8.5;
  const isFlagged = call.flagged || overallScore < 5.0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-extrabold text-base text-slate-100">AI Muloqot Scorecard Tahlili</h2>
                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] uppercase font-mono">
                  {call.language === 'uz' ? "O'zbekcha" : call.language === 'ru' ? "Ruscha" : "Inglizcha"}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Sotuvchi: <span className="text-indigo-300 font-semibold">{call.sellerName}</span> &bull; Mijoz: <span className="text-slate-200 font-semibold">{call.leadName}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
          >
            Yopish
          </button>
        </div>

        {/* Audio Player Strip */}
        <div className="px-6 py-3.5 bg-slate-950/60 border-b border-slate-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <div>
              <span className="text-xs font-semibold text-slate-200 block">Qo'ng'iroq Audio Yozuvi</span>
              <span className="text-[11px] text-slate-400 font-mono">
                Davomiyligi: {Math.floor(call.durationSeconds / 60)}m {call.durationSeconds % 60}s
              </span>
            </div>
          </div>

          {/* Fake Audio Waveform */}
          <div className="flex-1 max-w-md hidden sm:flex items-center space-x-1 h-8">
            {[30, 60, 90, 40, 70, 100, 50, 80, 60, 40, 90, 70, 85, 35, 65, 95, 40, 75].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-full transition-colors ${isPlaying ? 'bg-indigo-400' : 'bg-slate-700'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          {/* Score Badge */}
          <div className={`px-4 py-2 rounded-2xl border flex items-center space-x-2 ${
            isFlagged 
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
          }`}>
            <Award className="w-5 h-5" />
            <div>
              <span className="text-[10px] block uppercase font-bold tracking-wider">Umumiy AI Ball</span>
              <span className="text-base font-black">{aiEvaluation.overallScore} / 10</span>
            </div>
          </div>
        </div>

        {/* View Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-6">
          <button
            onClick={() => setActiveTab('scorecard')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'scorecard'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            5 Mezonli AI Scorecard
          </button>
          <button
            onClick={() => setActiveTab('transcript')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'transcript'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Speech-to-Text Transkript ({call.transcript?.length || 0} satr)
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'scorecard' ? (
            <div className="space-y-6">
              
              {/* 5 Criteria Gauges Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* 1. Salomlashish */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                    <span>1. Salomlashish va Skript</span>
                    <span className="text-indigo-400 font-mono">{aiEvaluation.greetingScriptScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${aiEvaluation.greetingScriptScore}%` }} />
                  </div>
                </div>

                {/* 2. Og'riqli nuqtalar */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                    <span>2. Og'riqli Nuqtalar</span>
                    <span className="text-purple-400 font-mono">{aiEvaluation.painPointsScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${aiEvaluation.painPointsScore}%` }} />
                  </div>
                </div>

                {/* 3. E'tirozlar */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                    <span>3. E'tirozlar Bilan Ishlash</span>
                    <span className="text-rose-400 font-mono">{aiEvaluation.objectionHandlingScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${aiEvaluation.objectionHandlingScore}%` }} />
                  </div>
                </div>

                {/* 4. Emotsiya / Tempi */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                    <span>4. Nutq Tempi & Sokinlik</span>
                    <span className="text-teal-400 font-mono">{aiEvaluation.emotionToneScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full" style={{ width: `${aiEvaluation.emotionToneScore}%` }} />
                  </div>
                </div>

                {/* 5. Bitimni yopish */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 sm:col-span-2 lg:col-span-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                    <span>5. Taklif va Bitimni Yopishga Urinish</span>
                    <span className="text-emerald-400 font-mono">{aiEvaluation.closingAttemptScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${aiEvaluation.closingAttemptScore}%` }} />
                  </div>
                </div>

              </div>

              {/* AI Summary Box */}
              <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-2">
                <h3 className="text-xs font-bold text-indigo-300 flex items-center space-x-1.5">
                  <FileText className="w-4 h-4" />
                  <span>AI Muloqot Qisqa Xulosasi (Summary):</span>
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed italic">
                  "{aiEvaluation.summary}"
                </p>
              </div>

              {/* AI Recommendations */}
              <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                <h3 className="text-xs font-bold text-amber-300 flex items-center space-x-1.5">
                  <Lightbulb className="w-4 h-4" />
                  <span>Sotuvchiga AI Tavsiyalari va Takliflar:</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                  {aiEvaluation.recommendations?.map((rec, idx) => (
                    <li key={idx} className="leading-relaxed">{rec}</li>
                  ))}
                </ul>
              </div>

            </div>
          ) : (
            /* Transcript Tab */
            <div className="space-y-3">
              {call.transcript?.map((dialog, index) => (
                <div
                  key={index}
                  className={`flex flex-col p-3 rounded-2xl max-w-xl text-xs space-y-1 ${
                    dialog.speaker === 'Agent'
                      ? 'ml-auto bg-indigo-950/60 border border-indigo-500/30 text-indigo-100 rounded-br-none'
                      : 'mr-auto bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] opacity-75 font-semibold">
                    <span>{dialog.speaker === 'Agent' ? call.sellerName : call.leadName}</span>
                    <span className="font-mono">{dialog.timestamp}</span>
                  </div>
                  <p className="leading-relaxed">{dialog.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
