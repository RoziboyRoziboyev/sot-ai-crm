import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Search, Command, Phone, Users, BarChart3, Crown, Shield,
  PhoneCall, UserPlus, ChevronRight, Sparkles, X,
  LayoutDashboard, Headphones, Trophy, AlertTriangle, Flag
} from 'lucide-react';

/* ── Command types ───────────────────────────────── */
const COMMAND_TYPES = {
  lead:    { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  seller:  { color: 'text-indigo-400',  bg: 'bg-indigo-500/10',  border: 'border-indigo-500/20' },
  action:  { color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20' },
  page:    { color: 'text-purple-400',  bg: 'bg-purple-500/10',  border: 'border-purple-500/20' },
};

export function CommandPalette({ isOpen, onClose, leads = [], sellers = [], userRole = 'ceo', onNavigate, onStartCall }) {
  const [query, setQuery]   = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setActive(0);
    }
  }, [isOpen]);

  // Build static page commands by role
  const pageCommands = [
    { id: 'ceo-dash',       label: 'CEO Executive Dashboard',        icon: <Crown className="w-4 h-4" />,          type: 'page', role: 'ceo',        action: () => onNavigate?.('ceo', 'dashboard') },
    { id: 'rop-dash',       label: 'ROP Auditi & Lidlar',            icon: <Shield className="w-4 h-4" />,         type: 'page', role: 'rop',        action: () => onNavigate?.('rop', 'dashboard') },
    { id: 'leaderboard',    label: 'Sotuvchilar Leaderboard',        icon: <Trophy className="w-4 h-4" />,         type: 'page', role: 'any',        action: () => onNavigate?.('ceo', 'leaderboard') },
    { id: 'analytics',      label: 'Analitika & Grafiklar',          icon: <BarChart3 className="w-4 h-4" />,      type: 'page', role: 'any',        action: () => onNavigate?.('ceo', 'analytics') },
    { id: 'flagged',        label: 'Sifatsiz Qo\'ng\'iroqlar',       icon: <AlertTriangle className="w-4 h-4" />, type: 'page', role: 'any',        action: () => onNavigate?.('ceo', 'flagged') },
    { id: 'script',         label: 'Skript & Taqiqlangan So\'zlar',  icon: <Flag className="w-4 h-4" />,           type: 'page', role: 'rop',        action: () => onNavigate?.('rop', 'script') },
  ];

  // Dynamic lead/seller commands
  const leadCommands = leads.slice(0, 40).map(l => ({
    id: `lead-${l.id}`,
    label: l.name,
    subtitle: `${l.phone || '—'} · ${l.company || 'Mijoz'} · ${l.status}`,
    icon: <PhoneCall className="w-4 h-4" />,
    type: 'lead',
    action: () => onStartCall?.(l),
  }));

  const sellerCommands = sellers.map(s => ({
    id: `seller-${s.id}`,
    label: s.name,
    subtitle: `${s.phone || ''} · ${s.status === 'online' ? '🟢 Online' : '🔴 Offline'}`,
    icon: <Users className="w-4 h-4" />,
    type: 'seller',
    action: null,
  }));

  // Merge and filter
  const allCommands = [...pageCommands, ...leadCommands, ...sellerCommands];

  const filtered = query.trim()
    ? allCommands.filter(c =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        (c.subtitle || '').toLowerCase().includes(query.toLowerCase())
      )
    : allCommands.slice(0, 12);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, filtered.length - 1)); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
      if (e.key === 'Enter')     { e.preventDefault(); filtered[active]?.action?.(); onClose(); }
      if (e.key === 'Escape')    { onClose(); }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, filtered, active, onClose]);

  // Scroll active into view
  const listRef = useRef(null);
  useEffect(() => {
    const el = listRef.current?.children?.[active];
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!isOpen) return null;

  /* Group commands by type */
  const groups = [
    { key: 'page',   label: 'Sahifalar',   items: filtered.filter(c => c.type === 'page') },
    { key: 'lead',   label: 'Lidlar',      items: filtered.filter(c => c.type === 'lead') },
    { key: 'seller', label: 'Sotuvchilar', items: filtered.filter(c => c.type === 'seller') },
  ].filter(g => g.items.length > 0);

  // flat index tracking for active highlight
  let flatIdx = 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Palette Container */}
      <div className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 pointer-events-none">
        <div className="w-full max-w-xl bg-slate-900 border border-slate-700/60 rounded-3xl shadow-2xl shadow-black/60 overflow-hidden pointer-events-auto animate-scaleIn">
          
          {/* Search Input */}
          <div className="flex items-center space-x-3 px-5 py-4 border-b border-slate-800">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActive(0); }}
              placeholder="Qidirish: lidlar, sahifalar, sotuvchilar..."
              className="flex-1 bg-transparent text-slate-100 text-sm font-medium placeholder-slate-500 focus:outline-none"
            />
            <div className="flex items-center space-x-1">
              {query ? (
                <button onClick={() => setQuery('')} className="p-1 rounded-lg hover:bg-slate-800 text-slate-500">
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="px-2 py-1 rounded-lg bg-slate-800 text-slate-500 text-[10px] font-bold border border-slate-700">ESC</span>
              )}
            </div>
          </div>

          {/* Results */}
          <div ref={listRef} className="max-h-[380px] overflow-y-auto p-2 space-y-3">
            {filtered.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p>Hech narsa topilmadi: <span className="text-slate-400 font-bold">"{query}"</span></p>
              </div>
            ) : (
              groups.map((group) => {
                const typeConfig = COMMAND_TYPES[group.key];
                return (
                  <div key={group.key} className="space-y-1">
                    <p className="px-3 text-[10px] font-black uppercase tracking-widest text-slate-600">{group.label}</p>
                    {group.items.map((cmd) => {
                      const isActive = flatIdx === active;
                      const currentIdx = flatIdx;
                      flatIdx++;
                      return (
                        <button
                          key={cmd.id}
                          onClick={() => { cmd.action?.(); onClose(); }}
                          onMouseEnter={() => setActive(currentIdx)}
                          className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                            isActive
                              ? 'bg-indigo-600/20 border border-indigo-500/30'
                              : 'hover:bg-slate-800/60 border border-transparent'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-xl ${typeConfig.bg} border ${typeConfig.border} flex items-center justify-center ${typeConfig.color} shrink-0`}>
                            {cmd.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-semibold truncate ${isActive ? 'text-indigo-200' : 'text-slate-200'}`}>
                              {cmd.label}
                            </p>
                            {cmd.subtitle && (
                              <p className="text-[11px] text-slate-500 truncate font-mono">{cmd.subtitle}</p>
                            )}
                          </div>
                          {isActive && (
                            <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-600 font-medium">
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">↑↓</kbd>
                <span>Navigatsiya</span>
              </span>
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">↵</kbd>
                <span>Ochish</span>
              </span>
            </div>
            <div className="flex items-center space-x-1 text-slate-700">
              <Command className="w-3 h-3" />
              <span>+ K</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
