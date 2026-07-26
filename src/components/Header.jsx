import React from 'react';
import { 
  Bell, 
  PhoneCall, 
  Crown, 
  ShieldCheck, 
  Smartphone, 
  LogOut, 
  Building2,
  ChevronDown
} from 'lucide-react';
import { useCompany } from '../context/CompanyContext';

export const Header = ({ 
  activeSeller, 
  flaggedCount, 
  onOpenNotifications,
  onOpenDialer,
  userRole,
  onLogout
}) => {
  const { companies, activeCompany, changeCompany } = useCompany();

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-black text-xl">
            sot
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg tracking-tight">
                <span className="text-white">sot</span>
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ai</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-extrabold uppercase">
                Enterprise CRM
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              AI-Powered Sales Analytics & CRM Platform
            </p>
          </div>
        </div>

        {/* Center: Multi-Company Switcher & Role Badge */}
        <div className="flex items-center space-x-3 bg-slate-950 px-3.5 py-1.5 rounded-2xl border border-slate-800 text-xs font-bold shadow-inner">
          
          {/* Company Switcher Dropdown */}
          <div className="flex items-center space-x-1.5 bg-slate-900 px-2.5 py-1 rounded-xl border border-slate-800">
            <Building2 className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={activeCompany?.id || ''}
              onChange={(e) => changeCompany(e.target.value)}
              className="bg-transparent text-purple-300 font-extrabold text-xs focus:outline-none cursor-pointer pr-1"
            >
              {companies.map(c => (
                <option key={c.id} value={c.id} className="bg-slate-900 text-slate-200">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <span className="text-slate-600 hidden sm:inline">&bull;</span>

          {userRole === 'super_admin' && (
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black uppercase flex items-center space-x-1">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>Super Admin</span>
            </span>
          )}

          {userRole === 'ceo' && (
            <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-black uppercase flex items-center space-x-1">
              <Crown className="w-3.5 h-3.5 text-indigo-400" />
              <span>CEO (Rahbar)</span>
            </span>
          )}

          {userRole === 'rop' && (
            <span className="px-2.5 py-0.5 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-black uppercase flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>ROP (Sotuv Boshlig'i)</span>
            </span>
          )}

          {userRole === 'seller' && (
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black uppercase flex items-center space-x-1">
              <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Operator ({activeSeller?.name || 'Sotuvchi'})</span>
            </span>
          )}
        </div>

        {/* Right Actions: Dialer, Notifications, Logout */}
        <div className="flex items-center space-x-3">
          
          {userRole === 'seller' && (
            <button
              onClick={onOpenDialer}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-md shadow-emerald-500/20 active:scale-95 transition-transform"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Qo'ng'iroq Qilish</span>
            </button>
          )}

          {/* Notifications button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Xabarnomalar"
          >
            <Bell className="w-4 h-4" />
            {flaggedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white font-mono text-[10px] font-bold flex items-center justify-center animate-pulse">
                {flaggedCount}
              </span>
            )}
          </button>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/30 text-xs font-bold transition-all"
            title="Tizimdan chiqish"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Chiqish</span>
          </button>
        </div>

      </div>
    </header>
  );
};
