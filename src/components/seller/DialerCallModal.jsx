import React, { useState, useEffect, useRef } from 'react';
import { 
  PhoneCall, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Volume2, 
  Zap, 
  Clock, 
  Radio, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const DialerCallModal = ({ isOpen, onClose, targetLead, activeSeller, onCallCompleted }) => {
  // ✅ ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURN (React Rules of Hooks)
  const [callState, setCallState] = useState('connecting'); // 'connecting' | 'active' | 'analyzing'
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [recordingSuccess, setRecordingSuccess] = useState(true);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);

  // Auto transition from connecting to active after 2s
  useEffect(() => {
    if (!isOpen) return;
    let connectTimer = setTimeout(() => {
      setCallState('active');
    }, 1800);
    return () => clearTimeout(connectTimer);
  }, [isOpen]);

  // Call timer
  useEffect(() => {
    if (!isOpen) return;
    let timer = null;
    if (callState === 'active') {
      timer = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [callState, isOpen]);

  // Attempt live microphone capture — runs only when modal opens
  useEffect(() => {
    if (!isOpen) return;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then((stream) => {
          streamRef.current = stream;
          const mediaRecorder = new MediaRecorder(stream);
          mediaRecorderRef.current = mediaRecorder;
          audioChunksRef.current = [];

          mediaRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) {
              audioChunksRef.current.push(e.data);
            }
          };

          mediaRecorder.start(200); // collect 200ms audio chunks
        })
        .catch((err) => {
          console.warn("Microphone access permission not granted or unavailable, using fallback audio processing.");
        });
    }

    // ✅ Cleanup: always stop ALL tracks when modal closes (prevents memory leak)
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    };
  }, [isOpen]);

  // ✅ Safe early return AFTER all hooks
  if (!isOpen) return null;

  const handleEndCall = async () => {
    setCallState('analyzing');

    let audioBlob = null;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      // small delay to ensure last data chunk is flushed
      await new Promise(r => setTimeout(r, 300));
    }

    if (audioChunksRef.current.length > 0) {
      audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    }

    // Trigger AI speech-to-text & scorecard analysis
    await onCallCompleted({
      leadName: targetLead?.name || "Otabek Turdiyev",
      leadId: targetLead?.id || "",
      sellerName: activeSeller.name,
      sellerId: activeSeller.id,
      durationSeconds: Math.max(duration, 15),
      audioBlob
    });

    onClose();
  };

  const formatCallTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 text-center space-y-6">
        
        {/* Top SIP/WebRTC status badge */}
        <div className="flex items-center justify-center space-x-2 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-emerald-400 uppercase tracking-wider">SIP / WebRTC Trunk Online</span>
        </div>

        {/* Lead Avatar & Details */}
        <div className="flex flex-col items-center space-y-2">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-3xl font-extrabold shadow-xl shadow-indigo-600/30">
              {targetLead?.name ? targetLead.name[0] : 'M'}
            </div>
            {callState === 'active' && (
              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-slate-900">
                <Radio className="w-4 h-4 animate-pulse" />
              </span>
            )}
          </div>

          <h2 className="font-extrabold text-xl text-slate-100 mt-2">
            {targetLead?.name || "Mijoz Muloqotda"}
          </h2>
          <p className="text-sm font-mono text-indigo-300">
            {targetLead?.phone || "+998 90 123 45 67"} &bull; {targetLead?.company || "Company LLC"}
          </p>
        </div>

        {/* Call Timer & Audio Wave animation */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
          
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
            {callState === 'connecting' && "Ulanmoqda... (SIP Dispatch)"}
            {callState === 'active' && `Muloqot Davomiyligi: ${formatCallTime(duration)}`}
            {callState === 'analyzing' && "Audio serverga yuklanmoqda va AI tahlil etilmoqda..."}
          </div>

          {/* Audio Wave Visualiser */}
          <div className="flex items-center justify-center space-x-1.5 h-10">
            {[40, 70, 30, 90, 60, 100, 50, 80, 45, 95, 30, 85].map((h, i) => (
              <span
                key={i}
                className={`w-1.5 rounded-full transition-all duration-300 ${
                  callState === 'active'
                    ? 'bg-gradient-to-t from-emerald-500 to-teal-400 animate-pulse'
                    : 'bg-slate-700'
                }`}
                style={{ height: callState === 'active' ? `${Math.max(15, (h * (i % 2 === 0 ? 0.9 : 1.2)) % 100)}%` : '15%' }}
              />
            ))}
          </div>

          {/* Live Background Audio Recording Indicator */}
          <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-400 pt-1">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Audio avtomatik fonda yozib olinmoqda (Whisper AI Engine)</span>
          </div>

        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-center space-x-6 pt-2">
          
          {/* Mute button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all ${
              isMuted
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/50'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>

          {/* End Call Button */}
          <button
            onClick={handleEndCall}
            disabled={callState === 'analyzing'}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white flex items-center justify-center shadow-xl shadow-rose-600/40 active:scale-95 transition-transform"
          >
            <PhoneOff className="w-7 h-7" />
          </button>

        </div>

      </div>
    </div>
  );
};
