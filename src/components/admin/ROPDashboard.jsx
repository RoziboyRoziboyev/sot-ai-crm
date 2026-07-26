import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertOctagon, 
  FileText, 
  Headphones, 
  Sliders, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Play, 
  AlertTriangle,
  User,
  Clock,
  UserPlus,
  Phone,
  Plus,
  Send,
  Trash2,
  Users,
  X
} from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export const ROPDashboard = ({ 
  sellers, 
  calls, 
  leads = [],
  onOpenScriptConstructor, 
  onSelectCall, 
  onAddLead, 
  onDeleteLead,
  onAddSeller,
  onDeleteSeller
}) => {
  const [filterSeller, setFilterSeller] = useState('all');
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [isAddSellerModalOpen, setIsAddSellerModalOpen] = useState(false);

  // New Lead Form State
  const [newLeadName, setNewLeadName] = useState('');
  const [newLeadPhone, setNewLeadPhone] = useState('+998 90 ');
  const [newLeadProduct, setNewLeadProduct] = useState('SOT AI Enterprise CRM');
  const [selectedSellerId, setSelectedSellerId] = useState(sellers[0]?.id || '');

  // New Seller Form State
  const [newSellerName, setNewSellerName] = useState('');
  const [newSellerPhone, setNewSellerPhone] = useState('+998 90 ');
  const [newSellerEmail, setNewSellerEmail] = useState('');
  const [newSellerPassword, setNewSellerPassword] = useState('123456');

  const scriptComplianceAvg = 89.2; // %
  const forbiddenWordViolations = 3; // total count detected by AI

  const filteredCalls = filterSeller === 'all'
    ? calls
    : calls.filter(c => c.sellerName === filterSeller);

  const handleCreateLead = (e) => {
    e.preventDefault();
    if (!newLeadName.trim() || !newLeadPhone.trim()) return;

    const assignedSeller = sellers.find(s => s.id === selectedSellerId) || sellers[0];

    const createdLead = {
      id: `lead_${Date.now()}`,
      name: newLeadName.trim(),
      phone: newLeadPhone.trim(),
      company: 'Individual Lead',
      courseName: newLeadProduct.trim(),
      status: 'new',
      value: 2500000,
      date: 'Bugun',
      assignedSellerId: assignedSeller ? assignedSeller.id : '',
      assignedSellerName: assignedSeller ? assignedSeller.name : 'Operator',
      notes: "ROP tomonidan qo'lda biriktirildi."
    };

    if (onAddLead) {
      onAddLead(createdLead);
    }

    setNewLeadName('');
    setNewLeadPhone('+998 90 ');
    setIsAddLeadModalOpen(false);
  };

  const handleCreateSeller = (e) => {
    e.preventDefault();
    if (!newSellerName.trim()) return;

    const emailToUse = newSellerEmail.trim() || `${newSellerName.trim().toLowerCase().replace(/\s+/g, '')}@sotai.uz`;
    const passwordToUse = newSellerPassword.trim() || '123456';

    const createdSeller = {
      id: `seller_${Date.now()}`,
      companyId: activeCompany?.id || 'comp_apex',
      name: newSellerName.trim(),
      phone: newSellerPhone.trim(),
      email: emailToUse,
      password: passwordToUse,
      role: 'Sales Specialist',
      status: 'ONLINE',
      todayCallsCount: 0,
      scriptCompliance: 92,
      assignedLeadsCount: 0
    };

    if (onAddSeller) {
      onAddSeller(createdSeller);
    }

    alert(`✅ Yangi sotuvchi "${createdSeller.name}" (${activeCompany?.name || 'Apex Tech'}) muvaffaqiyatli qo'shildi!`);
    setNewSellerName('');
    setNewSellerPhone('+998 90 ');
    setNewSellerEmail('');
    setNewSellerPassword('123456');
    setIsAddSellerModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* ROP Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 border border-purple-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-black uppercase">
              ROP (Sotuv Boshlig'i) Paneli
            </span>
            <span className="text-xs text-slate-400 font-mono">Sotuvchilar va Lidlar Boshqaruvi</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            Sotuvchilar, Lidlar va Skript Auditi Paneli
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Sotuvchilar (operatorlar) qo'shing, ularning login/parollarini ko'ring hamda lidlarni biriktiring
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsAddLeadModalOpen(true)}
            className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-xl shadow-emerald-500/20 transition-transform active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Yangi Lid Qo'shish</span>
          </button>

          <button
            onClick={() => setIsAddSellerModalOpen(true)}
            className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-purple-300 font-extrabold text-xs border border-purple-500/30 shadow-md transition-transform active:scale-95"
          >
            <Users className="w-4 h-4" />
            <span>+ Sotuvchi Qo'shish</span>
          </button>

          <button
            onClick={onOpenScriptConstructor}
            className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-xl shadow-purple-600/30 transition-transform active:scale-95"
          >
            <Sliders className="w-4 h-4" />
            <span>Skript & Taqiqlangan So'zlar</span>
          </button>
        </div>
      </div>

      {/* ROP CREDENTIALS REFERENCE BOX (Sotuvchilar Login va Parollari) */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-slate-950 border border-purple-500/40 shadow-xl space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400 font-bold text-xs">🔑 LOGIN PAROLLAR</span>
            <h3 className="font-extrabold text-sm text-slate-100">Barcha Sotuvchilar (Operatorlar) Kirish Kalitlari</h3>
          </div>
          <span className="text-[11px] text-purple-300 font-mono">ROP uchun ma'lumotlar</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sellers.map((s) => (
            <div key={s.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100">{s.name}</span>
                <span className="text-[10px] text-emerald-400 font-mono">Operator</span>
              </div>
              <p className="text-[11px] font-mono text-purple-300">Email: <span className="text-slate-200">{s.email || `${s.name.toLowerCase().replace(/\s+/g, '')}@sotai.uz`}</span></p>
              <p className="text-[11px] font-mono text-emerald-400">Parol: <span className="text-slate-100 font-bold">{s.password || '123456'}</span></p>
            </div>
          ))}
        </div>
      </div>

      {/* ROP Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Skriptga Moslik O'rtacha:</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-emerald-400">{scriptComplianceAvg}%</p>
          <p className="text-[11px] text-slate-400">Metodologiya mezonlari bajarilishi</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Taqiqlangan So'zlar Tutilishi:</span>
            <AlertOctagon className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl font-black text-rose-400">{forbiddenWordViolations} ta holat</p>
          <p className="text-[11px] text-slate-400">AI tomonidan taqiqlangan so'zlar tutildi</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Jami Eshitilgan Suhbatlar:</span>
            <Headphones className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-indigo-300">{calls.length} ta audio</p>
          <p className="text-[11px] text-slate-400">Avtomatik transkripsiyalangan</p>
        </div>

      </div>

      {/* SELLER MANAGEMENT BOARD */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Kompaniya Sotuvchilari (Operatorlar)</h3>
          </div>
          <span className="text-xs text-slate-400">{sellers.length} ta aktiv sotuvchi</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sellers.map((s) => (
            <div key={s.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-extrabold text-xs text-slate-100 flex items-center space-x-1">
                  <span>{s.name}</span>
                  <span className={`w-2 h-2 rounded-full ${s.status === 'online' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                </p>
                <p className="text-[11px] font-mono text-slate-400">{s.phone || '+998 90 123 45 67'}</p>
                <p className="text-[10px] text-indigo-400 mt-1">{s.assignedLeadsCount || 0} ta lid biriktirilgan</p>
              </div>

              {sellers.length > 1 && onDeleteSeller && (
                <button
                  onClick={() => onDeleteSeller(s.id)}
                  className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors"
                  title="Sotuvchini o'chirish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* LEADS MANAGEMENT & PHONE NUMBERS LIST */}
      {leads && leads.length > 0 && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-emerald-400" />
              <h3 className="font-extrabold text-sm text-slate-100">Barcha Biriktirilgan Lidlar va Telefon Raqamlar</h3>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs text-slate-400">{leads.length} ta lid</span>
              {onDeleteLead && (
                <button
                  onClick={() => {
                    if (window.confirm("Barcha shablon lidlarni o'chirishni tasdiqlaysizmi?")) {
                      leads.forEach(l => onDeleteLead(l.id));
                    }
                  }}
                  className="px-3 py-1 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/30 text-xs font-bold transition-all flex items-center space-x-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Barcha Lidlarni O'chirish</span>
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Mijoz Ismi</th>
                  <th className="py-3 px-4">Telefon Raqami</th>
                  <th className="py-3 px-4">Biriktirilgan Sotuvchi</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-medium">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-850">
                    <td className="py-3 px-4 font-bold text-slate-100">{l.name}</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-400">{l.phone || '+998 90 123 45 67'}</td>
                    <td className="py-3 px-4 font-semibold text-purple-300">
                      👤 {l.assignedSellerName || (sellers.find(s => s.id === l.assignedSellerId)?.name) || 'Operator'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                        {l.status === 'new' ? 'Yangi' : l.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {onDeleteLead && (
                        <button
                          onClick={() => onDeleteLead(l.id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors"
                          title="Lidni o'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Call Filter & Audio Audit List */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Sotuvchilar Suhbatlari Audit Ro'yxati</h3>
          </div>

          {/* Seller Filter dropdown */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-semibold">Sotuvchi:</span>
            <select
              value={filterSeller}
              onChange={(e) => setFilterSeller(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="all">Barcha Sotuvchilar</option>
              {sellers.map(s => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Calls Feed Table */}
        <div className="space-y-3">
          {filteredCalls.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 font-medium">
              Ushbu sotuvchi bo'yicha suhbatlar topilmadi.
            </div>
          ) : (
            filteredCalls.map((call) => (
              <div
                key={call.id}
                onClick={() => onSelectCall(call)}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-sm text-slate-100">{call.leadName}</span>
                    <span className="text-xs text-slate-400">(&bull; {call.sellerName})</span>
                    {call.flagged && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Sifatsiz (Flagged)</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-1">
                    {call.aiEvaluation?.summary || "AI scorecard suhbat xulosasi shakllantirildi."}
                  </p>

                  <div className="flex items-center space-x-4 text-[11px] text-slate-500 pt-1">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{call.durationSeconds} sek</span>
                    </span>
                    <span>Sana: {call.date}</span>
                  </div>
                </div>

                <button className="px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 font-bold text-xs transition-colors flex items-center space-x-1 self-start sm:self-auto">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Audioni eshitish ({call.aiEvaluation?.overallScore || 8.5}/10)</span>
                </button>
              </div>
            ))
          )}
        </div>

      </div>

      {/* MODAL 1: ADD NEW LEAD & ASSIGN TO SELLER */}
      {isAddLeadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative">
            
            <button
              onClick={() => setIsAddLeadModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
                <UserPlus className="w-4 h-4" />
                <span>ROP LEAD ASSIGNMENT</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-100">Yangi Lid Qo'shish va Biriktirish</h3>
              <p className="text-xs text-slate-400">Telefon raqamli mijozni sotuvchi (operator) kanbaniga darhol yuboring</p>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Mijoz Ismi va Familiyasi:</label>
                <input
                  type="text"
                  required
                  value={newLeadName}
                  onChange={(e) => setNewLeadName(e.target.value)}
                  placeholder="Masalan: Jamshid Karimov..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Mijoz Telefon Raqami:</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-3 text-emerald-400" />
                  <input
                    type="text"
                    required
                    value={newLeadPhone}
                    onChange={(e) => setNewLeadPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Mahsulot / Xizmat Nomi:</label>
                <input
                  type="text"
                  required
                  value={newLeadProduct}
                  onChange={(e) => setNewLeadProduct(e.target.value)}
                  placeholder="Masalan: SOT AI Enterprise CRM..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Qaysi Sotuvchiga Biriktirilsin?</label>
                <select
                  value={selectedSellerId}
                  onChange={(e) => setSelectedSellerId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-bold focus:outline-none focus:border-emerald-500"
                >
                  {sellers.map(s => (
                    <option key={s.id} value={s.id}>
                      👤 {s.name} ({s.status === 'online' ? '🟢 Online smenada' : '🔴 Smenada emas'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Sotuvchiga Yuborish & Biriktirish</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* MODAL 2: ADD NEW SELLER */}
      {isAddSellerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative">
            
            <button
              onClick={() => setIsAddSellerModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-purple-400 font-bold text-xs">
                <Users className="w-4 h-4" />
                <span>SELLER MANAGEMENT</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-100">Yangi Sotuvchi Qo'shish</h3>
              <p className="text-xs text-slate-400">Kompaniyaga yangi sotuvchi (operator) biriktiring</p>
            </div>

            <form onSubmit={handleCreateSeller} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Sotuvchi Ismi va Familiyasi *</label>
                <input
                  type="text"
                  required
                  value={newSellerName}
                  onChange={(e) => setNewSellerName(e.target.value)}
                  placeholder="Masalan: Roziboy Roziboyev..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-purple-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Telefon Raqami *</label>
                <input
                  type="text"
                  required
                  value={newSellerPhone}
                  onChange={(e) => setNewSellerPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Email Manzili (Login)</label>
                <input
                  type="email"
                  value={newSellerEmail}
                  onChange={(e) => setNewSellerEmail(e.target.value)}
                  placeholder="roziboy@sotai.uz"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Parol (Tizimga kirish uchun)</label>
                <input
                  type="text"
                  value={newSellerPassword}
                  onChange={(e) => setNewSellerPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-mono focus:outline-none focus:border-purple-500 font-bold"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Sotuvchini Tizimga Qo'shish</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
