import React, { useState } from 'react';
import { X, Lock, Mail, ShieldCheck, UserCheck, ChevronRight, Sparkles, Building } from 'lucide-react';

export const AuthLoginModal = ({ isOpen, onClose, initialRole = 'ceo', onLoginSuccess }) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState(initialRole); // 'ceo' | 'rop' | 'seller'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('Apex Sales LLC');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        role: activeTab,
        email: email || (activeTab === 'ceo' ? 'ceo@apex.uz' : activeTab === 'rop' ? 'rop@apex.uz' : 'seller@apex.uz'),
        companyName
      });
      onClose();
    }, 600);
  };

  const handleQuickDemoRole = (role) => {
    setActiveTab(role);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        role,
        email: role === 'ceo' ? 'ceo@apex.uz' : role === 'rop' ? 'rop@apex.uz' : 'seller@apex.uz',
        companyName
      });
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 space-y-6 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1 font-black text-2xl">
            <span className="text-slate-100">sot</span>
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ai</span>
          </div>
          <h2 className="text-lg font-extrabold text-slate-100">Hisobingizga Kiring</h2>
          <p className="text-xs text-slate-400">Sotuvlar analitikasi va CRM platformasiga rolingiz bo'yicha kirish</p>
        </div>

        {/* Role Tab Selector (Like sotai.uz) */}
        <div className="p-1 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-bold">
          <button
            onClick={() => setActiveTab('ceo')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              activeTab === 'ceo'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            CEO (Rahbar)
          </button>
          <button
            onClick={() => setActiveTab('rop')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              activeTab === 'rop'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ROP (Boshliq)
          </button>
          <button
            onClick={() => setActiveTab('seller')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              activeTab === 'seller'
                ? 'bg-slate-800 text-indigo-300 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Operator
          </button>
        </div>

        {/* Role Description Badge */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-300 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            {activeTab === 'ceo' && "CEO Rejimi: Daromadlar, konversiya va kompaniya umumiy AI ko'rsatkichlari"}
            {activeTab === 'rop' && "ROP Rejimi: Skript konstruktori, sifat nazorati va suhbatlar auditi"}
            {activeTab === 'seller' && "Operator Rejimi: Smena boshqaruvi, Dialer va lidlar kanbani"}
          </span>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          
          <div>
            <label className="block text-slate-400 font-semibold mb-1">Email manzilingiz:</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={activeTab === 'ceo' ? 'ceo@kompaniya.uz' : activeTab === 'rop' ? 'rop@kompaniya.uz' : 'operator@kompaniya.uz'}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Parol:</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 transition-all active:scale-95 flex items-center justify-center space-x-2"
          >
            <span>{isLoading ? "Kirilmoqda..." : "Kabinetga Kirish"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Access Bar */}
        <div className="pt-2 border-t border-slate-800 text-center space-y-2">
          <p className="text-[11px] text-slate-500 font-semibold">Tezkor Demo Kirish (1-chertishda):</p>
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => handleQuickDemoRole('ceo')}
              className="px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-[11px] font-bold transition-all"
            >
              👑 CEO Demo
            </button>
            <button
              onClick={() => handleQuickDemoRole('rop')}
              className="px-3 py-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[11px] font-bold transition-all"
            >
              🛡️ ROP Demo
            </button>
            <button
              onClick={() => handleQuickDemoRole('seller')}
              className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold transition-all"
            >
              📱 Operator Demo
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
