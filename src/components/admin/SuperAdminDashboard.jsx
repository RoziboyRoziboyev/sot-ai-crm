import React, { useState } from 'react';
import { 
  Crown, 
  Building2, 
  Users, 
  Zap, 
  ShieldAlert, 
  CreditCard, 
  Key, 
  Plus, 
  CheckCircle2, 
  Trash2, 
  Activity, 
  Sparkles,
  Search,
  Check,
  ToggleLeft,
  ToggleRight,
  Sliders,
  Mail,
  Lock,
  UserCheck,
  Building
} from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export const SuperAdminDashboard = ({ sellers = [], calls = [], leads = [], onAddSeller }) => {
  const { companies, addCompany, deleteCompany } = useCompany();

  // Platform Feature Modules Toggle State
  const [modules, setModules] = useState([
    { id: 'mod_1', name: 'Facebook Lead Ads Webhooks', key: 'facebook', enabled: true, desc: 'Facebook va Instagram reklama lidlarini avtomatik ushlash' },
    { id: 'mod_2', name: 'Telegram Bot Xabarnomalari', key: 'telegram', enabled: true, desc: 'Sifatsiz suhbat (Flagged call) bo\'lganda ROP/CEO telegramiga audio yuborish' },
    { id: 'mod_3', name: 'Google Gemini 1.5 Flash STT Engine', key: 'gemini', enabled: true, desc: 'Audiolarni o\'zbek tilida 5 mezon bo\'yicha baholash' },
    { id: 'mod_4', name: 'ROP Skript & Taqiqlangan So\'zlar Konstruktori', key: 'script', enabled: true, desc: 'Taqiqlangan so\'zlarni va sotuv checklistlarini moslashtirish' },
    { id: 'mod_5', name: 'Operator WebRTC Voice Dialer', key: 'dialer', enabled: true, desc: 'Telefonda brauzer orqali ovoz yozib olish va qo\'ng\'iroq' },
  ]);

  // Add Company Form State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCompName, setNewCompName] = useState('');
  const [newCompPlan, setNewCompPlan] = useState('PRO');
  const [newCompCeoName, setNewCompCeoName] = useState('');
  const [newCompCeoEmail, setNewCompCeoEmail] = useState('');
  const [newCompCeoPassword, setNewCompCeoPassword] = useState('123456');
  const [newCompRopName, setNewCompRopName] = useState('');
  const [newCompRopEmail, setNewCompRopEmail] = useState('');
  const [newCompRopPassword, setNewCompRopPassword] = useState('123456');

  // Add Individual User Modal State
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [targetCompanyId, setTargetCompanyId] = useState(companies[0]?.id || 'comp_apex');
  const [userRole, setUserRole] = useState('seller'); // 'ceo' | 'rop' | 'seller'
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('+998 90 ');
  const [userPassword, setUserPassword] = useState('123456');

  const handleCreateCompanyWithUsers = (e) => {
    e.preventDefault();
    if (!newCompName.trim() || !newCompCeoName.trim()) {
      alert("Iltimos, kompaniya nomi va CEO ismini kiriting!");
      return;
    }

    const createdCompany = addCompany({
      name: newCompName.trim(),
      owner: newCompCeoName.trim(),
      plan: newCompPlan,
      ceoEmail: newCompCeoEmail.trim() || `ceo_${Date.now()}@sotai.uz`,
      ceoPassword: newCompCeoPassword || '123456',
      ropEmail: newCompRopEmail.trim() || `rop_${Date.now()}@sotai.uz`,
      ropPassword: newCompRopPassword || '123456',
      minutesLimit: newCompPlan === 'Enterprise' ? 10000 : newCompPlan === 'PRO' ? 3500 : 1000
    });

    // Also register CEO & ROP sellers in state if handler provided
    if (onAddSeller) {
      if (newCompCeoName.trim()) {
        onAddSeller({
          id: `sel_ceo_${Date.now()}`,
          companyId: createdCompany.id,
          name: newCompCeoName.trim(),
          email: newCompCeoEmail.trim() || `ceo_${Date.now()}@sotai.uz`,
          password: newCompCeoPassword || '123456',
          phone: '+998 90 111 22 33',
          role: 'CEO (Rahbar)',
          status: 'ONLINE',
          todayCallsCount: 0,
          assignedLeadsCount: 0
        });
      }

      if (newCompRopName.trim()) {
        onAddSeller({
          id: `sel_rop_${Date.now()}`,
          companyId: createdCompany.id,
          name: newCompRopName.trim(),
          email: newCompRopEmail.trim() || `rop_${Date.now()}@sotai.uz`,
          password: newCompRopPassword || '123456',
          phone: '+998 90 444 55 66',
          role: 'ROP (Boshliq)',
          status: 'ONLINE',
          todayCallsCount: 0,
          assignedLeadsCount: 0
        });
      }
    }

    alert(`✅ "${createdCompany.name}" kompaniyasi va unga tegishli CEO/ROP muvaffaqiyatli yaratildi!`);
    setNewCompName('');
    setNewCompCeoName('');
    setNewCompCeoEmail('');
    setNewCompRopName('');
    setNewCompRopEmail('');
    setIsAddModalOpen(false);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      alert("Iltimos, ism va email manzilini kiriting!");
      return;
    }

    if (onAddSeller) {
      onAddSeller({
        id: `sel_${Date.now()}`,
        companyId: targetCompanyId,
        name: userName.trim(),
        email: userEmail.trim(),
        phone: userPhone,
        password: userPassword,
        role: userRole === 'ceo' ? 'CEO (Rahbar)' : userRole === 'rop' ? 'ROP (Boshliq)' : 'Sales Specialist',
        status: 'ONLINE',
        todayCallsCount: 0,
        assignedLeadsCount: 0
      });
    }

    alert(`✅ Yangi xodim "${userName}" (${userRole.toUpperCase()}) muvaffaqiyatli qo'shildi!`);
    setUserName('');
    setUserEmail('');
    setIsAddUserModalOpen(false);
  };

  const handleToggleModule = (id) => {
    setModules(prev => prev.map(m => (m.id === id ? { ...m, enabled: !m.enabled } : m)));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Super Admin Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 border border-amber-500/40 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black uppercase flex items-center space-x-1">
              <Crown className="w-3 h-3 text-amber-400" />
              <span>SUPER ADMIN PLATFORM CONTROL</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">Barcha Kompaniyalar, CEO va ROP Boshqaruvi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            SOT AI Tizimining Asosiy Super Admin Paneli
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Yangi kompaniyalar oching, ularga CEO (Rahbar), ROP va Sotuvchilarni biriktiring hamda tizim modullarini boshqaring
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-xl shadow-amber-500/20 transition-all flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>+ Yangi Kompaniya &amp; CEO Qo'shish</span>
          </button>
          
          <button
            onClick={() => setIsAddUserModalOpen(true)}
            className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-extrabold text-xs border border-amber-500/30 transition-all flex items-center space-x-1"
          >
            <UserCheck className="w-4 h-4" />
            <span>+ Xodim Qo'shish</span>
          </button>
        </div>
      </div>

      {/* SUPER ADMIN MASTER CREDENTIALS REFERENCE CARD */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/70 via-slate-900 to-slate-950 border border-amber-500/50 shadow-2xl space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 font-black text-xs">🔑 MASTER LOGIN PAROLLAR</span>
            <h3 className="font-extrabold text-sm text-slate-100">Barcha Rollar Kirish Kalitlari Ma'lumotnomasi</h3>
          </div>
          <span className="text-[11px] text-amber-300 font-mono">Super Admin Control</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-950 border border-amber-500/40 space-y-1 text-xs">
            <span className="font-black text-amber-400 block">👑 Super Admin</span>
            <p className="text-[11px] font-mono text-slate-300">Email: <span className="text-amber-300 font-bold">superadmin@sotai.uz</span></p>
            <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">superadminsecret2026</span></p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-1 text-xs">
            <span className="font-bold text-indigo-300 block">💼 CEO (Rahbar)</span>
            <p className="text-[11px] font-mono text-slate-300">Email: <span className="text-indigo-200 font-bold">ceo@sotai.uz</span> (yoki yaratilgan email)</p>
            <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">123456</span></p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-purple-500/30 space-y-1 text-xs">
            <span className="font-bold text-purple-300 block">🛡️ ROP (Boshliq)</span>
            <p className="text-[11px] font-mono text-slate-300">Email: <span className="text-purple-200 font-bold">rop@sotai.uz</span> (yoki yaratilgan email)</p>
            <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">123456</span></p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-1 text-xs">
            <span className="font-bold text-emerald-400 block">📱 Operator (Sotuvchi)</span>
            <p className="text-[11px] font-mono text-slate-300">Email: <span className="text-emerald-200 font-bold">operator@sotai.uz</span></p>
            <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">123456</span></p>
          </div>
        </div>
      </div>

      {/* Super Admin Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Jami Tahlil Qilingan Audiolar:</p>
          <p className="text-2xl font-black text-slate-100">6,510 daqiqa</p>
          <p className="text-[10px] text-emerald-400">Gemini 1.5 Flash AI Engine</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Faol Sotuvchi Operatorlar:</p>
          <p className="text-2xl font-black text-indigo-400">{sellers.length} ta sotuvchi</p>
          <p className="text-[10px] text-slate-400">{companies.length} ta kompaniya bo'yicha</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Jami Kompaniyalar:</p>
          <p className="text-2xl font-black text-amber-400">{companies.length} ta korxona</p>
          <p className="text-[10px] text-slate-400">Multi-tenant isolatsiya</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Telegram Bot Statusi:</p>
          <p className="text-lg font-black text-emerald-400">FAOL (Connected)</p>
          <p className="text-[10px] font-mono text-slate-400">@SOT_AI_bot</p>
        </div>
      </div>

      {/* Companies Management Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Barcha Mijoz Kompaniyalari, CEO va ROP Ma'lumotlari</h3>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold hover:bg-amber-500/30 transition-colors"
          >
            + Yangi Kompaniya Qo'shish
          </button>
        </div>

        {/* Company List Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Kompaniya Nomi</th>
                <th className="py-3 px-4">CEO (Rahbar) Email</th>
                <th className="py-3 px-4">ROP (Boshliq) Email</th>
                <th className="py-3 px-4">Tarif</th>
                <th className="py-3 px-4">AI Minutlar</th>
                <th className="py-3 px-4">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {companies.map((comp) => (
                <tr key={comp.id} className="hover:bg-slate-850">
                  <td className="py-3.5 px-4 font-bold text-slate-100 flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-indigo-400" />
                    <div>
                      <span>{comp.name}</span>
                      <span className="block text-[10px] text-slate-400 font-mono">ID: {comp.id}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-indigo-300 block">{comp.owner}</span>
                    <span className="text-[11px] font-mono text-slate-400">{comp.ceoEmail || 'ceo@sotai.uz'}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-purple-300 block">ROP Mas'ul</span>
                    <span className="text-[11px] font-mono text-slate-400">{comp.ropEmail || 'rop@sotai.uz'}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                      {comp.plan || 'PRO'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-emerald-400 font-bold">{comp.minutesLimit || 3500} daqiqa</span>
                  </td>
                  <td className="py-3.5 px-4 flex items-center space-x-2">
                    <button
                      onClick={() => deleteCompany(comp.id)}
                      className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors"
                      title="Kompaniyani o'chirish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: YANGI KOMPANIYA, CEO VA ROP YARATISH */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 space-y-5 relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Building className="w-5 h-5 text-amber-400" />
                <h3 className="font-extrabold text-base text-slate-100">Yangi Kompaniya, CEO va ROP Qo'shish</h3>
              </div>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white text-lg">✕</button>
            </div>

            <form onSubmit={handleCreateCompanyWithUsers} className="space-y-4 text-xs">
              
              {/* Kompaniya Ma'lumotlari */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <p className="font-extrabold text-amber-400 uppercase text-[11px]">1. Kompaniya Ma'lumotlari</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Kompaniya Nomi *</label>
                    <input
                      type="text"
                      required
                      value={newCompName}
                      onChange={e => setNewCompName(e.target.value)}
                      placeholder="masalan: SamCity Real Estate"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Tarif Plani</label>
                    <select
                      value={newCompPlan}
                      onChange={e => setNewCompPlan(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="Starter">Starter (1,000 daqiqa)</option>
                      <option value="PRO">PRO (3,500 daqiqa)</option>
                      <option value="Enterprise">Enterprise (10,000 daqiqa)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* CEO Ma'lumotlari */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/30 space-y-3">
                <p className="font-extrabold text-indigo-400 uppercase text-[11px]">2. CEO (Rahbar) Hisobi</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">CEO Ism Familiyasi *</label>
                    <input
                      type="text"
                      required
                      value={newCompCeoName}
                      onChange={e => setNewCompCeoName(e.target.value)}
                      placeholder="Alisher Qodirov"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">CEO Email (Login)</label>
                    <input
                      type="email"
                      value={newCompCeoEmail}
                      onChange={e => setNewCompCeoEmail(e.target.value)}
                      placeholder="ceo@samcity.uz"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">CEO Parol</label>
                    <input
                      type="text"
                      value={newCompCeoPassword}
                      onChange={e => setNewCompCeoPassword(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* ROP Ma'lumotlari */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/30 space-y-3">
                <p className="font-extrabold text-purple-400 uppercase text-[11px]">3. ROP (Sotuv Boshlig'i) Hisobi</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">ROP Ism Familiyasi</label>
                    <input
                      type="text"
                      value={newCompRopName}
                      onChange={e => setNewCompRopName(e.target.value)}
                      placeholder="Sardor Mirzayev"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">ROP Email (Login)</label>
                    <input
                      type="email"
                      value={newCompRopEmail}
                      onChange={e => setNewCompRopEmail(e.target.value)}
                      placeholder="rop@samcity.uz"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">ROP Parol</label>
                    <input
                      type="text"
                      value={newCompRopPassword}
                      onChange={e => setNewCompRopPassword(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold"
                >
                  Bekor Qilish
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black shadow-lg"
                >
                  Kompaniya &amp; Hisoblarni Yaratish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: YANGI XODIM (SOTUVCHI / ROP / CEO) QO'SHISH */}
      {isAddUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 space-y-4 relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <UserCheck className="w-5 h-5 text-amber-400" />
                <h3 className="font-extrabold text-base text-slate-100">Yangi Xodim Qo'shish</h3>
              </div>
              <button onClick={() => setIsAddUserModalOpen(false)} className="text-slate-400 hover:text-white text-lg">✕</button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Kompaniyani Tanlang *</label>
                <select
                  value={targetCompanyId}
                  onChange={e => setTargetCompanyId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                >
                  {companies.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Xodim Roli *</label>
                <select
                  value={userRole}
                  onChange={e => setUserRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                >
                  <option value="seller">Sotuvchi Operator (Sales Specialist)</option>
                  <option value="rop">ROP (Sotuv Boshlig'i)</option>
                  <option value="ceo">CEO (Kompaniya Rahbari)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Ism Familiyasi *</label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={e => setUserName(e.target.value)}
                  placeholder="Jasur Rahimov"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Email Manzili (Login) *</label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={e => setUserEmail(e.target.value)}
                  placeholder="jasur@sotai.uz"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Telefon Raqami</label>
                <input
                  type="text"
                  value={userPhone}
                  onChange={e => setUserPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Parol</label>
                <input
                  type="text"
                  value={userPassword}
                  onChange={e => setUserPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddUserModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold"
                >
                  Bekor Qilish
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black shadow-lg"
                >
                  Xodimni Qo'shish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

