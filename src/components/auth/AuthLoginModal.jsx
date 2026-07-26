import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, ChevronRight, Sparkles } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export const AuthLoginModal = ({ isOpen, onClose, initialRole = 'ceo', onLoginSuccess }) => {
  const { companies, changeCompany } = useCompany();
  // ✅ ALL HOOKS BEFORE CONDITIONAL RETURN
  const [activeTab, setActiveTab] = useState(initialRole === 'super_admin' ? 'ceo' : initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setActiveTab(initialRole === 'super_admin' ? 'ceo' : initialRole);
    setEmail('');
    setPassword('');
    setErrorMessage('');
  }, [initialRole, isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    setTimeout(() => {
      setIsLoading(false);
      const cleanEmail = (email || '').trim().toLowerCase();

      // 1. Super Admin Secret Login Check
      if (cleanEmail === 'superadmin@sotai.uz') {
        if (password && password !== 'superadminsecret2026') {
          setErrorMessage("Super Admin paroli noto'g'ri!");
          return;
        }
        onLoginSuccess({
          role: 'super_admin',
          email: 'superadmin@sotai.uz',
          companyName: 'SOT AI Platform Owner'
        });
        onClose();
        return;
      }

      // 2. Match against created companies (CEO / ROP)
      const matchedCompany = companies.find(c =>
        (c.ceoEmail && c.ceoEmail.toLowerCase() === cleanEmail) ||
        (c.ropEmail && c.ropEmail.toLowerCase() === cleanEmail)
      );

      let detectedRole = activeTab;
      if (matchedCompany) {
        if (matchedCompany.ceoEmail && matchedCompany.ceoEmail.toLowerCase() === cleanEmail) {
          detectedRole = 'ceo';
        } else if (matchedCompany.ropEmail && matchedCompany.ropEmail.toLowerCase() === cleanEmail) {
          detectedRole = 'rop';
        }
        changeCompany(matchedCompany.id);
      }

      const userEmail = cleanEmail || (detectedRole === 'ceo' ? 'ceo@sotai.uz' : detectedRole === 'rop' ? 'rop@sotai.uz' : 'operator@sotai.uz');

      onLoginSuccess({
        role: detectedRole,
        email: userEmail,
        companyName: matchedCompany ? matchedCompany.name : 'Apex Tech LLC'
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

        {/* Public Role Selector Tabs (CEO, ROP, Operator ONLY) */}
        <div className="p-1 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-bold space-x-1">
          <button
            type="button"
            onClick={() => setActiveTab('ceo')}
            className={`flex-1 py-2.5 rounded-xl transition-all ${
              activeTab === 'ceo'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            CEO (Rahbar)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rop')}
            className={`flex-1 py-2.5 rounded-xl transition-all ${
              activeTab === 'rop'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ROP (Boshliq)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('seller')}
            className={`flex-1 py-2.5 rounded-xl transition-all ${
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
            {activeTab === 'rop' && "ROP Rejimi: Skript konstruktori, lidlar biriktirish hamda sotuvchilar auditi"}
            {activeTab === 'seller' && "Operator Rejimi: Smena boshqaruvi, Dialer va telefonli lidlar kanbani"}
          </span>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold text-center">
            {errorMessage}
          </div>
        )}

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
                placeholder={activeTab === 'ceo' ? 'ceo@sotai.uz' : activeTab === 'rop' ? 'rop@sotai.uz' : 'operator@sotai.uz'}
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
                placeholder="123456"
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

      </div>
    </div>
  );
};
