import React from 'react';
import { 
  ShieldCheck, 
  Smartphone, 
  LayoutDashboard, 
  Bell, 
  UserCheck, 
  Flame, 
  Activity,
  Zap,
  PhoneCall,
  Crown,
  ShieldAlert,
  LogOut,
  Sliders
} from 'lucide-react';

export const Header = ({ 
  viewMode, 
  setViewMode, 
  activeSeller, 
  setActiveSeller, 
  sellers, 
  flaggedCount, 
  onOpenNotifications,
  onOpenDialer,
  userRole,
  setUserRole,
  onLogout
}) => {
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
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold uppercase">
                {userRole === 'ceo' ? '👑 CEO' : userRole === 'rop' ? '🛡️ ROP' : '📱 Operator'}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              AI-Powered Sales Analytics & CRM Platform
            </p>
          </div>
        </div>

        {/* Center: Multi-Role View Switcher */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800/80 shadow-inner text-xs font-bold overflow-x-auto">
          <button
            onClick={() => { setUserRole('super_admin'); setViewMode('admin'); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
              userRole === 'super_admin'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black shadow-md'
                : 'text-amber-400/80 hover:text-amber-300'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>Super Admin</span>
          </button>

          <button
            onClick={() => { setUserRole('ceo'); setViewMode('admin'); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
              userRole === 'ceo'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>CEO Panel</span>
          </button>

          <button
            onClick={() => { setUserRole('rop'); setViewMode('admin'); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
              userRole === 'rop'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ROP Audit</span>
          </button>

          <button
            onClick={() => { setUserRole('seller'); setViewMode('seller'); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
              userRole === 'seller'
                ? 'bg-slate-800 text-emerald-300 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Operator PWA</span>
          </button>
        </div>

        {/* Right Actions: Quick Call Button, Flagged Alerts, Seller Switcher */}
        <div className="flex items-center space-x-3">
          
          {/* Quick Call Simulator Button */}
          <button
            onClick={onOpenDialer}
            className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white text-xs font-semibold shadow-md shadow-emerald-500/20 transition-transform active:scale-95"
          >
            <PhoneCall className="w-4 h-4 animate-bounce" />
            <span>Qo'ng'iroq Qilish</span>
          </button>

          {/* Flagged Notifications Bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            title="Sifatsiz qo'ng'iroqlar bildirishnomalari"
          >
            <Bell className="w-5 h-5" />
            {flaggedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center animate-pulse border-2 border-slate-900">
                {flaggedCount}
              </span>
            )}
          </button>

          {/* Logout / Back to Landing page */}
          <button
            onClick={onLogout}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-rose-400 transition-colors"
            title="Chiqish (Landing Page)"
          >
            <LogOut className="w-4 h-4" />
          </button>

        </div>

      </div>
    </header>
  );
};
