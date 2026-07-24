import React, { useState, useEffect, useRef } from 'react';
import { 
  PhoneCall, 
  Search, 
  Filter, 
  DollarSign, 
  Building, 
  User, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  ChevronRight,
  Trash2,
  UserCheck,
  X,
  MessageSquare,
  Send,
  Activity,
  Tag,
  Calendar,
  ArrowRight,
  Sparkles,
  Phone
} from 'lucide-react';

const STATUS_CONFIG = {
  new:      { label: "Yangi",       color: "bg-sky-500/10 text-sky-400 border-sky-500/30",         badge: "bg-sky-500",     dot: "#38bdf8" },
  thinking: { label: "O'ylamoqda", color: "bg-amber-500/10 text-amber-400 border-amber-500/30",  badge: "bg-amber-500", dot: "#fbbf24" },
  sold:     { label: "Sotildi",    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30", badge: "bg-emerald-500", dot: "#34d399" },
  rejected: { label: "Rad etdi",   color: "bg-rose-500/10 text-rose-400 border-rose-500/30",       badge: "bg-rose-500",  dot: "#fb7185" },
};

/* ── SVG Progress Ring ──────────────────────────── */
function ProgressRing({ value = 0, max = 10, size = 48, strokeW = 4, color = "#6366f1" }) {
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  const dash = circ * pct;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(51,65,85,0.5)" strokeWidth={strokeW} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={strokeW}
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 1s cubic-bezier(0.16,1,0.3,1)' }}
      />
    </svg>
  );
}

/* ── Activity Timeline Entry ─────────────────────── */
function TimelineEntry({ icon, label, time, color = "text-indigo-400" }) {
  return (
    <div className="flex items-start space-x-3 group">
      <div className={`mt-0.5 w-7 h-7 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 ${color}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-200 font-medium leading-snug">{label}</p>
        <p className="text-[11px] text-slate-500 mt-0.5 font-mono">{time}</p>
      </div>
    </div>
  );
}

/* ── Lead Detail Drawer ──────────────────────────── */
function LeadDrawer({ lead, sellers, onClose, onStartCall, onUpdateLeadStatus, onDeleteLead, onReassignLead }) {
  const [note, setNote]       = useState('');
  const [notes, setNotes]     = useState(lead?.notes ? [{ text: lead.notes, time: "Avval qo'shilgan" }] : []);
  const [activeTab, setActiveTab] = useState('activity');
  const drawerRef = useRef(null);

  // Close on ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!lead) return null;
  const cfg = STATUS_CONFIG[lead.status] || STATUS_CONFIG.new;

  const addNote = () => {
    if (!note.trim()) return;
    setNotes(prev => [{ text: note.trim(), time: 'Hozir' }, ...prev]);
    setNote('');
  };

  const timeline = [
    { icon: <Activity className="w-3.5 h-3.5" />, label: `Lid ${cfg.label} statusida`, time: lead.date || 'Bugun', color: 'text-indigo-400' },
    { icon: <PhoneCall className="w-3.5 h-3.5" />, label: `${lead.assignedSellerName || 'Operator'} ga biriktirildi`, time: 'Taqsimlash vaqtida', color: 'text-emerald-400' },
    { icon: <User className="w-3.5 h-3.5" />, label: "Lid tizimga qo'shildi", time: lead.date || 'Bugun', color: 'text-sky-400' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-slate-900 border-l border-slate-800 flex flex-col shadow-2xl animate-slideInRight"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-800 flex items-start justify-between gap-3 bg-gradient-to-r from-slate-900 to-slate-950 shrink-0">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${cfg.color}`}>
                {cfg.label}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">#{lead.id?.slice(-6)}</span>
            </div>
            <h2 className="text-lg font-black text-slate-100 leading-tight truncate">{lead.name}</h2>
            <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
              <Building className="w-3 h-3" />
              <span>{lead.company || 'Yangi Mijoz'}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-3 gap-0 border-b border-slate-800 shrink-0">
          <div className="p-3 text-center border-r border-slate-800">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Qiymat</p>
            <p className="text-sm font-black text-emerald-400">{((lead.value || 2500000)/1000000).toFixed(1)}M</p>
          </div>
          <div className="p-3 text-center border-r border-slate-800">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Status</p>
            <select
              value={lead.status}
              onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-200 focus:outline-none text-center w-full cursor-pointer"
            >
              <option value="new">Yangi</option>
              <option value="thinking">O'ylamoqda</option>
              <option value="sold">Sotildi</option>
              <option value="rejected">Rad etdi</option>
            </select>
          </div>
          <div className="p-3 text-center">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Sana</p>
            <p className="text-xs font-bold text-slate-300">{lead.date || 'Bugun'}</p>
          </div>
        </div>

        {/* Phone + Action Row */}
        <div className="p-4 border-b border-slate-800 space-y-3 shrink-0">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-emerald-500/20">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <PhoneCall className="w-4 h-4 text-emerald-400 animate-pulse" />
              </div>
              <span className="font-mono text-sm font-bold text-slate-100">{lead.phone || '+998 90 123 45 67'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <a
                href={`tel:${(lead.phone || '').replace(/\s+/g, '')}`}
                className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-black uppercase hover:bg-slate-700 transition-colors"
              >
                GSM
              </a>
              <button
                onClick={() => { onStartCall(lead); onClose(); }}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 text-xs font-black shadow-lg shadow-emerald-500/20 flex items-center space-x-1 transition-all active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Dialer</span>
              </button>
            </div>
          </div>

          {/* Seller Assign */}
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center space-x-1.5 text-slate-400 font-semibold">
              <User className="w-3.5 h-3.5 text-indigo-400" />
              <span>Biriktirilgan Sotuvchi:</span>
            </span>
            {sellers.length > 0 && onReassignLead ? (
              <select
                value={lead.assignedSellerId || ''}
                onChange={(e) => onReassignLead(lead.id, e.target.value)}
                className="bg-slate-950 text-indigo-300 font-bold border border-slate-800 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500"
              >
                {sellers.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            ) : (
              <span className="font-bold text-indigo-300">{lead.assignedSellerName || 'Operator'}</span>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-slate-800 shrink-0 px-4 pt-2 space-x-1">
          {[
            { key: 'activity', label: 'Faollik', icon: <Activity className="w-3 h-3" /> },
            { key: 'notes', label: `Izohlar (${notes.length})`, icon: <MessageSquare className="w-3 h-3" /> },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-bold rounded-t-lg transition-all ${
                activeTab === tab.key
                  ? 'text-indigo-400 border-b-2 border-indigo-500 -mb-px bg-indigo-500/5'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          
          {activeTab === 'activity' && (
            <div className="space-y-3 animate-fadeIn">
              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Faollik Tarixi</p>
              <div className="space-y-3 relative">
                <div className="absolute left-3.5 top-4 bottom-0 w-px bg-slate-800" />
                {timeline.map((t, i) => (
                  <div key={i} className="animate-fadeUp" style={{ animationDelay: `${i * 0.07}s`, animationFillMode: 'both' }}>
                    <TimelineEntry {...t} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-3 animate-fadeIn">
              {/* Add Note */}
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && e.ctrlKey) addNote(); }}
                  placeholder="Izoh qo'shish... (Ctrl+Enter)"
                  rows={3}
                  className="w-full bg-transparent text-xs text-slate-200 placeholder-slate-600 resize-none focus:outline-none leading-relaxed"
                />
                <div className="flex justify-end">
                  <button
                    onClick={addNote}
                    disabled={!note.trim()}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold transition-all"
                  >
                    <Send className="w-3 h-3" />
                    <span>Saqlash</span>
                  </button>
                </div>
              </div>

              {/* Notes List */}
              {notes.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-600 border border-dashed border-slate-800 rounded-2xl">
                  Hali izoh yo'q
                </div>
              ) : (
                notes.map((n, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 animate-fadeUp" style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'both' }}>
                    <p className="text-xs text-slate-200 leading-relaxed">{n.text}</p>
                    <p className="text-[10px] font-mono text-slate-600">{n.time}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-800 shrink-0">
          {onDeleteLead && (
            <button
              onClick={() => { onDeleteLead(lead.id); onClose(); }}
              className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 text-xs font-bold transition-all flex items-center justify-center space-x-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Lidni O'chirish</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}

/* ── Main Kanban Table ───────────────────────────── */
export const LeadKanbanTable = ({ 
  leads, 
  sellers = [], 
  activeSeller,
  onSelectActiveSeller,
  onStartCall, 
  onUpdateLeadStatus,
  onDeleteLead,
  onReassignLead
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSellerFilter, setSelectedSellerFilter] = useState(activeSeller?.id || 'all');
  const [selectedLead, setSelectedLead] = useState(null);

  React.useEffect(() => {
    if (activeSeller?.id) setSelectedSellerFilter(activeSeller.id);
  }, [activeSeller?.id]);

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.company || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.phone || '').includes(searchQuery);

    if (!matchesSearch) return false;
    if (selectedSellerFilter === 'all') return true;

    const sellerObj = sellers.find(s => s.id === selectedSellerFilter);
    const filterSellerName = sellerObj ? sellerObj.name : '';

    return (
      lead.assignedSellerId === selectedSellerFilter ||
      (filterSellerName && lead.assignedSellerName && lead.assignedSellerName.toLowerCase() === filterSellerName.toLowerCase())
    );
  });

  return (
    <div className="space-y-4">
      
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 glass p-4 rounded-2xl">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="Ismi, kompaniya yoki telefon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors placeholder-slate-600"
            />
          </div>

          {/* Seller Filter */}
          {sellers.length > 0 && (
            <div className="flex items-center space-x-2 w-full sm:w-auto text-xs">
              <UserCheck className="w-4 h-4 text-purple-400 shrink-0" />
              <select
                value={selectedSellerFilter}
                onChange={(e) => {
                  setSelectedSellerFilter(e.target.value);
                  if (e.target.value !== 'all' && onSelectActiveSeller) {
                    const sel = sellers.find(s => s.id === e.target.value);
                    if (sel) onSelectActiveSeller(sel);
                  }
                }}
                className="w-full sm:w-auto bg-slate-950 border border-slate-800 text-slate-200 font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500"
              >
                <option value="all">🌐 Barcha Sotuvchilar ({leads.length})</option>
                {sellers.map((s) => (
                  <option key={s.id} value={s.id}>
                    👤 {s.name} ({leads.filter(l => l.assignedSellerId === s.id).length} ta)
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <span className="text-[11px] font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
          {filteredLeads.length} ta lid
        </span>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(STATUS_CONFIG).map(([statusKey, config], colIdx) => {
          const statusLeads = filteredLeads.filter(l => l.status === statusKey);

          return (
            <div
              key={statusKey}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 flex flex-col space-y-3 min-h-[400px] animate-fadeUp"
              style={{ animationDelay: `${colIdx * 0.07}s`, animationFillMode: 'both' }}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-50`} style={{ backgroundColor: config.dot }} />
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${config.badge}`} />
                  </span>
                  <h3 className="font-bold text-xs text-slate-200">{config.label}</h3>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                  {statusLeads.length}
                </span>
              </div>

              {/* Cards */}
              <div className="space-y-2.5 flex-1 overflow-y-auto pr-0.5">
                {statusLeads.length === 0 ? (
                  <div className="py-10 text-center text-slate-600 text-xs border border-dashed border-slate-800/60 rounded-xl">
                    Lidlar yo'q
                  </div>
                ) : (
                  statusLeads.map((lead, cardIdx) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-indigo-500/50 shadow-md cursor-pointer transition-all group spotlight-card animate-fadeUp"
                      style={{ animationDelay: `${cardIdx * 0.04}s`, animationFillMode: 'both' }}
                    >
                      {/* Card Top */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="min-w-0">
                          <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors leading-tight truncate">
                            {lead.name}
                          </h4>
                          <p className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                            <Building className="w-3 h-3 shrink-0" />
                            <span className="truncate">{lead.company || 'Yangi Mijoz'}</span>
                          </p>
                        </div>
                        <span className="text-[10px] font-black text-emerald-400 shrink-0 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                          {((lead.value || 2500000) / 1000000).toFixed(1)}M
                        </span>
                      </div>

                      {/* Phone Row */}
                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 mt-1">
                        <span className="font-mono text-[11px] font-bold text-slate-300 flex items-center space-x-1.5">
                          <Phone className="w-3 h-3 text-emerald-400" />
                          <span>{lead.phone || '+998 90 123 45 67'}</span>
                        </span>
                        <span className="text-[10px] text-slate-500 flex items-center space-x-0.5">
                          <ChevronRight className="w-3 h-3 text-indigo-400" />
                          <span className="text-indigo-400 font-semibold">Batafsil</span>
                        </span>
                      </div>

                      {/* Seller badge */}
                      <div className="mt-2 flex items-center space-x-1.5 text-[10px] text-slate-500">
                        <User className="w-3 h-3 text-indigo-400" />
                        <span className="font-semibold text-indigo-300 truncate">{lead.assignedSellerName || 'Operator'}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <LeadDrawer
          lead={selectedLead}
          sellers={sellers}
          onClose={() => setSelectedLead(null)}
          onStartCall={onStartCall}
          onUpdateLeadStatus={(id, status) => {
            onUpdateLeadStatus(id, status);
            setSelectedLead(prev => prev?.id === id ? { ...prev, status } : prev);
          }}
          onDeleteLead={onDeleteLead}
          onReassignLead={(leadId, sellerId) => {
            onReassignLead(leadId, sellerId);
            const seller = sellers.find(s => s.id === sellerId);
            setSelectedLead(prev => prev?.id === leadId ? {
              ...prev, assignedSellerId: sellerId, assignedSellerName: seller?.name || ''
            } : prev);
          }}
        />
      )}
    </div>
  );
};
