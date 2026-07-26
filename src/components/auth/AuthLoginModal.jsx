import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, ChevronRight, Sparkles, User, Phone, Building, CheckCircle2 } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export const AuthLoginModal = ({ isOpen, onClose, initialRole = 'login', onLoginSuccess, onAddLead }) => {
  const { companies, changeCompany } = useCompany();

  // Mode: 'login' | 'signup'
  const [modalMode, setModalMode] = useState(initialRole === 'signup' ? 'signup' : 'login');
  
  // Login Form State (Clean empty by default)
  const [activeRoleTab, setActiveRoleTab] = useState(initialRole === 'super_admin' ? 'ceo' : (initialRole === 'signup' || initialRole === 'login') ? 'ceo' : initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sign Up Form State
  const [signUpName, setSignUpName] = useState('');
  const [signUpPhone, setSignUpPhone] = useState('+998 90 ');
  const [signUpCompany, setSignUpCompany] = useState('');
  const [isSignUpSuccess, setIsSignUpSuccess] = useState(false);

  useEffect(() => {
    setModalMode(initialRole === 'signup' ? 'signup' : 'login');
    setActiveRoleTab(initialRole === 'super_admin' ? 'ceo' : (initialRole === 'signup' || initialRole === 'login') ? 'ceo' : initialRole);
    setEmail('');
    setPassword('');
    setErrorMessage('');
    setSignUpName('');
    setSignUpPhone('+998 90 ');
    setSignUpCompany('');
    setIsSignUpSuccess(false);
  }, [initialRole, isOpen]);

  if (!isOpen) return null;

  // Handle Login Submission
  const handleLoginSubmit = (e) => {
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

      let detectedRole = activeRoleTab;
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

  // Handle Sign Up / Demo Request Lead Submission
  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    if (!signUpName.trim() || !signUpPhone.trim()) {
      alert("Iltimos, ismingiz va telefon raqamingizni kiriting!");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      // Register new lead
      const newLead = {
        id: `lead_demo_${Date.now()}`,
        name: signUpName.trim(),
        phone: signUpPhone.trim(),
        company: signUpCompany.trim() || 'Demo Murojaat',
        status: 'NEW',
        source: 'Web Sign Up Form',
        value: 0,
        notes: 'Veb-saytdan bepul demo sinab ko\'rish uchun qoldirilgan ariza'
      };

      if (onAddLead) {
        onAddLead(newLead);
      }

      setIsSignUpSuccess(true);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 space-y-5 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center space-x-1 font-black text-2xl">
            <span className="text-slate-100">sot</span>
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ai</span>
          </div>
          <h2 className="text-lg font-extrabold text-slate-100">
            {modalMode === 'login' ? 'Hisobingizga Kiring' : 'Demo Olish va Ro\'yxatdan O\'tish'}
          </h2>
          <p className="text-xs text-slate-400">
            {modalMode === 'login' 
              ? 'Platforma kabinetingizga kirish uchun login va parolingizni kiriting' 
              : 'Tizimni bepul sinab ko\'rish uchun arizangizni qoldiring'}
          </p>
        </div>

        {/* Mode Switcher: Login vs Sign Up */}
        <div className="p-1 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-bold space-x-1">
          <button
            type="button"
            onClick={() => setModalMode('login')}
            className={`flex-1 py-2.5 rounded-xl transition-all ${
              modalMode === 'login'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🔑 Kabinetga Kirish
          </button>

          <button
            type="button"
            onClick={() => setModalMode('signup')}
            className={`flex-1 py-2.5 rounded-xl transition-all ${
              modalMode === 'signup'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            📝 Demo Olish / Ro'yxatdan O'tish
          </button>
        </div>

        {/* ── MODE 1: LOGIN FORM ────────────────────────────────────────── */}
        {modalMode === 'login' && (
          <div className="space-y-4">
            
            {/* Role Selector Tabs (CEO, ROP, Operator) */}
            <div className="p-1 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-[11px] font-bold space-x-1">
              <button
                type="button"
                onClick={() => setActiveRoleTab('ceo')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeRoleTab === 'ceo' ? 'bg-indigo-600/80 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                CEO (Rahbar)
              </button>
              <button
                type="button"
                onClick={() => setActiveRoleTab('rop')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeRoleTab === 'rop' ? 'bg-purple-600/80 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ROP (Boshliq)
              </button>
              <button
                type="button"
                onClick={() => setActiveRoleTab('seller')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeRoleTab === 'seller' ? 'bg-slate-800 text-indigo-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Operator
              </button>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold text-center">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Email manzilingiz:</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Parolingiz:</label>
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
                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isLoading ? 'Tekshirilmoqda...' : 'Kabinetga Kirish'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* ── MODE 2: SIGN UP / DEMO REQUEST LEAD FORM ───────────────────── */}
        {modalMode === 'signup' && (
          <div>
            {isSignUpSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-center space-y-3 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-base font-extrabold text-white">Arizangiz Qabul Qilindi!</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Rahmat, <span className="font-bold text-emerald-300">{signUpName}</span>! Tizim menejerimiz 15 daqiqa ichida <span className="font-mono text-emerald-300">{signUpPhone}</span> raqamingizga bog'lanadi va kompaniyangiz uchun bepul AI demoga kirish taqdim etadi.
                </p>
                <button
                  onClick={onClose}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-colors"
                >
                  Tushundim
                </button>
              </div>
            ) : (
              <form onSubmit={handleSignUpSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Ism Familiyangiz *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      placeholder="masalan: Alisher Qodirov"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Telefon Raqamingiz *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={signUpPhone}
                      onChange={(e) => setSignUpPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-purple-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Kompaniyangiz Nomi</label>
                  <div className="relative">
                    <Building className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      value={signUpCompany}
                      onChange={(e) => setSignUpCompany(e.target.value)}
                      placeholder="masalan: SamCity Real Estate"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-extrabold text-sm shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{isLoading ? 'Yuborilmoqda...' : 'Bepul Demo Olish uchun Yuborish'}</span>
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
