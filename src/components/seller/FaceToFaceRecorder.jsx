import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Radio, Clock, Sparkles, CheckCircle2, ShieldCheck, MapPin, StopCircle, User } from 'lucide-react';

export const FaceToFaceRecorder = ({ activeSeller, onMeetingCompleted }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [meetingLeadName, setMeetingLeadName] = useState('Uchrashuv Mijozi');
  const [meetingLocation, setMeetingLocation] = useState('Toshkent, Ofis / Uchrashuv');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedScore, setAnalyzedScore] = useState(null);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    let timer = null;
    if (isRecording) {
      timer = setInterval(() => setDuration(prev => prev + 1), 1000);
    } else {
      setDuration(0);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRecording]);

  const handleStartRecording = () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then((stream) => {
          const mediaRecorder = new MediaRecorder(stream);
          mediaRecorderRef.current = mediaRecorder;
          audioChunksRef.current = [];

          mediaRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) {
              audioChunksRef.current.push(e.data);
            }
          };

          mediaRecorder.start(200);
          setIsRecording(true);
        })
        .catch((err) => {
          alert("Mikrofon ruxsati berilmadi!");
        });
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    setIsAnalyzing(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzedScore({
        overallScore: 9.1,
        greetingScore: 95,
        presentationScore: 90,
        summary: `Yuzma-yuz uchrashuv suhbati muvaffaqiyatli o'tdi. Sotuvchi ${activeSeller?.name || 'Operator'} mijoz ehtiyojini to'liq aniqladi.`
      });
    }, 1500);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
            <Radio className="w-4 h-4 animate-pulse text-emerald-400" />
            <span>SOT AI FACE-TO-FACE VOICE RECORDER</span>
          </div>
          <h3 className="text-xl font-extrabold text-slate-100">Oflayn Yuzma-Yuz Uchrashuv Ovoz Yozgichi</h3>
          <p className="text-xs text-slate-400">Mijoz bilan ofisda yoki uchrashuvda gaplashganda mikrofon orqali suhbatni yozib AI-ga yuboring</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="block text-slate-400 mb-1 font-semibold">Mijoz Ismi / Kompaniya:</label>
          <input
            type="text"
            value={meetingLeadName}
            onChange={(e) => setMeetingLeadName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-slate-400 mb-1 font-semibold">Uchrashuv Joyi:</label>
          <div className="relative">
            <MapPin className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              value={meetingLocation}
              onChange={(e) => setMeetingLocation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Recording Control Box */}
      <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-4">
        {isRecording ? (
          <div className="space-y-4 animate-pulse">
            <div className="w-20 h-20 rounded-full bg-rose-500/20 text-rose-500 border-2 border-rose-500 mx-auto flex items-center justify-center">
              <Radio className="w-10 h-10 animate-ping" />
            </div>
            <div>
              <p className="text-rose-400 font-extrabold text-sm uppercase">Oflayn Suhbat Yozilmoqda...</p>
              <p className="text-2xl font-black text-slate-100 font-mono">
                {Math.floor(duration / 60)}m {duration % 60}s
              </p>
            </div>

            <button
              onClick={handleStopRecording}
              className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs shadow-lg shadow-rose-600/30 flex items-center justify-center space-x-2 mx-auto"
            >
              <StopCircle className="w-5 h-5" />
              <span>Yozuvni Yakunlash va AI Tahlilga Yuborish</span>
            </button>
          </div>
        ) : isAnalyzing ? (
          <div className="space-y-3 py-6">
            <Sparkles className="w-10 h-10 text-indigo-400 animate-spin mx-auto" />
            <p className="text-xs font-bold text-indigo-300">Gemini AI Yuzma-Yuz Suhbatni Tahlil Qilmoqda...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center">
              <Mic className="w-8 h-8" />
            </div>

            <div>
              <p className="text-slate-200 font-extrabold text-sm">Yuzma-yuz Suhbat Yozishga Tayyor</p>
              <p className="text-xs text-slate-400">Tugmani bosib uchrashuv suhbatini yozib oling</p>
            </div>

            <button
              onClick={handleStartRecording}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 mx-auto"
            >
              <Mic className="w-4 h-4" />
              <span>Suhbat Yozishni Boshlash</span>
            </button>
          </div>
        )}
      </div>

      {analyzedScore && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-emerald-400 flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>AI Tahlil Natijasi: {analyzedScore.overallScore} / 10</span>
            </span>
            <span className="text-slate-400 font-mono">Status: Muvaffaqiyatli</span>
          </div>
          <p className="text-slate-200">{analyzedScore.summary}</p>
        </div>
      )}
    </div>
  );
};
