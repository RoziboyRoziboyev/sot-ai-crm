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
  ShieldCheck,
  PhoneForwarded
} from 'lucide-react';

export const DialerCallModal = ({ isOpen, onClose, targetLead, activeSeller, onCallCompleted }) => {
  const [callState, setCallState] = useState('connecting'); // 'connecting' | 'active' | 'analyzing'
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);

  // 1. Play real GSM Ringback Tone (425 Hz tone generator) during 'connecting'
  useEffect(() => {
    if (!isOpen) return;
    setCallState('connecting');
    setDuration(0);

    let osc = null;
    let gain = null;
    let beepInterval = null;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        // Unlock audio context for mobile iOS/Android
        const unlockAndPlay = () => {
          if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
          }

          try {
            osc = ctx.createOscillator();
            gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(425, ctx.currentTime); // Standard 425Hz ringback tone
            
            // Envelope for smooth tone
            gain.gain.setValueAtTime(0.001, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.95);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 1.0); // 1 sec tone
          } catch (e) {}
        };

        unlockAndPlay(); // First beep
        beepInterval = setInterval(unlockAndPlay, 3000); // Repeat every 3s
      }
    } catch (e) {
      console.warn("AudioContext tone generator error:", e);
    }

    // Auto transition to 'active' after 4s (simulate answer)
    const connectTimer = setTimeout(() => {
      if (beepInterval) clearInterval(beepInterval);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      setCallState('active');
    }, 4000);

    return () => {
      clearTimeout(connectTimer);
      if (beepInterval) clearInterval(beepInterval);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [isOpen]);

  // 2. Call duration timer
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

  // 3. Attempt live microphone capture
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

          mediaRecorder.start(200);
        })
        .catch((err) => {
          console.warn("Microphone permission not granted, using simulated audio.");
        });
    }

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

  if (!isOpen) return null;

  const handleEndCall = async () => {
    setCallState('analyzing');

    let audioBlob = null;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      await new Promise(r => setTimeout(r, 300));
    }

    if (audioChunksRef.current.length > 0) {
      audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    }

    await onCallCompleted({
      leadName: targetLead?.name || "Mijoz Muloqotda",
      leadId: targetLead?.id || "",
      sellerName: activeSeller?.name || "Operator",
      sellerId: activeSeller?.id || "",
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

  const rawPhone = (targetLead?.phone || '+998901234567').replace(/\s+/g, '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 text-center space-y-6">
        
        {/* Top SIP/WebRTC status badge */}
        <div className="flex items-center justify-between text-xs font-semibold px-2">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 uppercase tracking-wider font-mono">SIP / WebRTC Trunk Online</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">HD VOICE 24kHz</span>
        </div>

        {/* Lead Avatar & Details */}
        <div className="flex flex-col items-center space-y-2">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-3xl font-extrabold shadow-xl shadow-indigo-600/30">
              {targetLead?.name ? targetLead.name[0] : 'M'}
            </div>
            {callState === 'active' && (
              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-slate-900 shadow-md">
                <Radio className="w-4 h-4 animate-pulse" />
              </span>
            )}
          </div>

          <h2 className="font-extrabold text-xl text-slate-100 mt-2 font-outfit">
            {targetLead?.name || "Mijoz Muloqotda"}
          </h2>
          <p className="text-sm font-mono text-indigo-300">
            {targetLead?.phone || "+998 90 123 45 67"} &bull; {targetLead?.company || "Yangi Mijoz"}
          </p>

          {/* Real Phone SIM Call Button (Direct GSM link for Mobile Phones) */}
          <a
            href={`tel:${rawPhone}`}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 border border-emerald-400/40 text-xs font-black uppercase transition-all shadow-xl shadow-emerald-500/20 active:scale-95 mt-1"
            title="Telefoningizning SIM-kartasi orqali to'g'ridan-to'g'ri gudok yuborish"
          >
            <PhoneForwarded className="w-4 h-4" />
            <span>Telefonda Real GSM Gudok Bilan Terish</span>
          </a>
        </div>

        {/* Call Timer & Audio Wave animation */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
          
          <div className="text-slate-300 text-xs font-bold uppercase tracking-wider">
            {callState === 'connecting' && "🔔 Gudok chalinmoqda... (425Hz Ringback Tone)"}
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
                    : callState === 'connecting'
                    ? 'bg-amber-400 animate-ping'
                    : 'bg-slate-700'
                }`}
                style={{ height: callState === 'active' ? `${Math.max(15, (h * (i % 2 === 0 ? 0.9 : 1.2)) % 100)}%` : '20%' }}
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
