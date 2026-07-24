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
  Sliders
} from 'lucide-react';

export const SuperAdminDashboard = ({ sellers, calls, leads }) => {
  // Super Admin Managed Client Companies
  const [companies, setCompanies] = useState([
    { id: 'comp_1', name: 'Apex Sales LLC', owner: 'Jasur Rahimov', plan: 'PRO', minutesUsed: 1420, minutesLimit: 3500, status: 'active', sellersCount: 8 },
    { id: 'comp_2', name: 'Meta Target LLC', owner: 'Shohruh Rahmonov', plan: 'Enterprise', minutesUsed: 4200, minutesLimit: 10000, status: 'active', sellersCount: 24 },
    { id: 'comp_3', name: 'Evos Holding CRM', owner: 'Bobur Mirzayev', plan: 'Starter', minutesUsed: 890, minutesLimit: 1000, status: 'warning', sellersCount: 4 },
  ]);

  // Platform Feature Modules Toggle State
  const [modules, setModules] = useState([
    { id: 'mod_1', name: 'Facebook Lead Ads Webhooks', key: 'facebook', enabled: true, desc: 'Facebook va Instagram reklama lidlarini avtomatik ushlash' },
    { id: 'mod_2', name: 'Telegram Bot Xabarnomalari', key: 'telegram', enabled: true, desc: 'Sifatsiz suhbat (Flagged call) bo\'lganda ROP/CEO telegramiga audio yuborish' },
    { id: 'mod_3', name: 'Google Gemini 1.5 Flash STT Engine', key: 'gemini', enabled: true, desc: 'Audiolarni o\'zbek tilida 5 mezon bo\'yicha baholash' },
    { id: 'mod_4', name: 'ROP Skript & Taqiqlangan So\'zlar Konstruktori', key: 'script', enabled: true, desc: 'Taqiqlangan so\'zlarni va sotuv checklistlarini moslashtirish' },
    { id: 'mod_5', name: 'Operator WebRTC Voice Dialer', key: 'dialer', enabled: true, desc: 'Telefonda brauzer orqali ovoz yozib olish va qo\'ng\'iroq' },
  ]);

  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCompanyOwner, setNewCompanyOwner] = useState('');

  const handleAddCompany = () => {
    if (newCompanyName.trim() && newCompanyOwner.trim()) {
      setCompanies(prev => [
        ...prev,
        {
          id: `comp_${Date.now()}`,
          name: newCompanyName.trim(),
          owner: newCompanyOwner.trim(),
          plan: 'PRO',
          minutesUsed: 0,
          minutesLimit: 3500,
          status: 'active',
          sellersCount: 5
        }
      ]);
      setNewCompanyName('');
      setNewCompanyOwner('');
    }
  };

  const handleDeleteCompany = (id) => {
    setCompanies(prev => prev.filter(c => c.id !== id));
  };

  const handleTopupMinutes = (id) => {
    setCompanies(prev => prev.map(c => (c.id === id ? { ...c, minutesLimit: c.minutesLimit + 2000, status: 'active' } : c)));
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
            <span className="text-xs text-slate-400 font-mono">Barcha Kompaniyalar va Modullarni Boshqarish</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            SOT AI Tizimining Asosiy Super Admin Paneli
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Barcha mijoz kompaniyalar, funksiyalarni yoqish/o'chirish modullari hamda AI minutlar balansini to'liq boshqaring
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/30 flex items-center space-x-4">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase">Jami Mijoz Kompaniyalar</p>
            <p className="text-2xl font-black text-amber-400">{companies.length} ta korxona</p>
            <p className="text-[10px] text-emerald-400 font-semibold">100% Tizim Ishchi Holatda</p>
          </div>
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
            <p className="text-[11px] font-mono text-slate-300">Email: <span className="text-indigo-200 font-bold">ceo@sotai.uz</span></p>
            <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">123456</span></p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-purple-500/30 space-y-1 text-xs">
            <span className="font-bold text-purple-300 block">🛡️ ROP (Boshliq)</span>
            <p className="text-[11px] font-mono text-slate-300">Email: <span className="text-purple-200 font-bold">rop@sotai.uz</span></p>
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
          <p className="text-2xl font-black text-indigo-400">36 ta sotuvchi</p>
          <p className="text-[10px] text-slate-400">3 ta kompaniya bo'yicha</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Oylik SaaS Tushum:</p>
          <p className="text-2xl font-black text-emerald-400">6,800,000 UZS</p>
          <p className="text-[10px] text-slate-400">Obuna to'lovlari</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Telegram Bot Statusi:</p>
          <p className="text-lg font-black text-emerald-400">FAOL (Connected)</p>
          <p className="text-[10px] font-mono text-slate-400">@SOT_AI_bot</p>
        </div>

      </div>

      {/* PLATFORM FEATURE MODULES TOGGLE SWITCHER */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Platforma Funksiyalarini Yoqish va O'chirish (Feature Toggles)</h3>
          </div>
          <span className="text-xs text-slate-400">Super Admin Modullar Nazorati</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((mod) => (
            <div key={mod.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-xs text-slate-100">{mod.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    mod.enabled ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {mod.enabled ? 'YOQILGAN' : "O'CHIRILGAN"}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{mod.desc}</p>
              </div>

              <button
                onClick={() => handleToggleModule(mod.id)}
                className={`p-2 rounded-xl transition-all ${
                  mod.enabled ? 'text-emerald-400 hover:text-emerald-300' : 'text-slate-600 hover:text-slate-400'
                }`}
              >
                {mod.enabled ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Companies Management Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Kompaniyalar va AI Minutlar Balansi</h3>
          </div>
        </div>

        {/* Add Company Form */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <p className="text-xs font-bold text-slate-300">Yangi Mijoz Kompaniyasini Ulash:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <input
              type="text"
              value={newCompanyName}
              onChange={(e) => setNewCompanyName(e.target.value)}
              placeholder="Kompaniya nomi (masalan: Evos CRM)..."
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
            />
            <input
              type="text"
              value={newCompanyOwner}
              onChange={(e) => setNewCompanyOwner(e.target.value)}
              placeholder="Mas'ul shaxs (CEO/ROP)..."
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-amber-500"
            />
            <button
              onClick={handleAddCompany}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center justify-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Kompaniya Qo'shish</span>
            </button>
          </div>
        </div>

        {/* Company List Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Kompaniya Nomi</th>
                <th className="py-3 px-4">Rahbar (CEO)</th>
                <th className="py-3 px-4">Tarif</th>
                <th className="py-3 px-4">AI Minutlar (Ishlatilgan / Limit)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {companies.map((comp) => (
                <tr key={comp.id} className="hover:bg-slate-850">
                  <td className="py-3.5 px-4 font-bold text-slate-100 flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-indigo-400" />
                    <span>{comp.name}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">{comp.owner}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                      {comp.plan}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span>{comp.minutesUsed} / {comp.minutesLimit} daqiqa</span>
                        <span>{Math.round((comp.minutesUsed / comp.minutesLimit) * 100)}%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-1.5 rounded-full ${
                            comp.minutesUsed / comp.minutesLimit > 0.8 ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(100, (comp.minutesUsed / comp.minutesLimit) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      comp.status === 'active'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}>
                      {comp.status === 'active' ? 'Faol' : 'Minut tugamoqda'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 flex items-center space-x-2">
                    <button
                      onClick={() => handleTopupMinutes(comp.id)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 font-bold text-[11px] border border-slate-700 transition-colors"
                    >
                      +2000 Minut
                    </button>

                    <button
                      onClick={() => handleDeleteCompany(comp.id)}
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

    </div>
  );
};
