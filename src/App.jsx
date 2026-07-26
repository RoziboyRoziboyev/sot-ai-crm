import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useCompany } from './context/CompanyContext';
import { Header } from './components/Header';
import { NotificationsModal } from './components/NotificationsModal';
import { LandingPage } from './components/landing/LandingPage';
import { AuthLoginModal } from './components/auth/AuthLoginModal';
import { CommandPalette } from './components/CommandPalette';

import { CEODashboard } from './components/admin/CEODashboard';
import { ROPDashboard } from './components/admin/ROPDashboard';
import { SuperAdminDashboard } from './components/admin/SuperAdminDashboard';
import { ScriptConstructor } from './components/admin/ScriptConstructor';

import { Leaderboard } from './components/admin/Leaderboard';
import { AnalyticsCharts } from './components/admin/AnalyticsCharts';
import { FlaggedCallsAlerts } from './components/admin/FlaggedCallsAlerts';
import { FacebookIntegrations } from './components/admin/FacebookIntegrations';

import { WhereDealsAreLost } from './components/admin/WhereDealsAreLost';
import { ObjectionsAnalytics } from './components/admin/ObjectionsAnalytics';
import { TopManagerCoaching } from './components/admin/TopManagerCoaching';
import { CrmIntegrations } from './components/admin/CrmIntegrations';
import { TelegramIntegrations } from './components/admin/TelegramIntegrations';

import { ShiftManager } from './components/seller/ShiftManager';
import { LeadKanbanTable } from './components/seller/LeadKanbanTable';
import { DialerCallModal } from './components/seller/DialerCallModal';
import { FaceToFaceRecorder } from './components/seller/FaceToFaceRecorder';
import { CallAnalysisView } from './components/ai/CallAnalysisView';

import { MOCK_SELLERS } from './data/mockSellers';
import { MOCK_LEADS } from './data/mockLeads';
import { MOCK_CALLS } from './data/mockCalls';
import { 
  socket, 
  fetchInitialState, 
  updateSellerShiftStatus, 
  updateLeadStatus, 
  uploadAndAnalyzeCallAudio, 
  sendFacebookWebhookLead 
} from './services/apiService';

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginInitialRole, setLoginInitialRole] = useState('ceo');

  const [userRole, setUserRole] = useState('ceo'); // 'super_admin' | 'ceo' | 'rop' | 'seller'
  const [adminTab, setAdminTab] = useState('dashboard'); // ceo & rop sub-tabs
  const [sellerTab, setSellerTab] = useState('kanban'); // 'kanban' | 'f2f_recorder'

  const [sellers, setSellers] = useState(() => {
    const saved = localStorage.getItem('sot_all_sellers');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return MOCK_SELLERS; }
    }
    return MOCK_SELLERS;
  });

  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem('sot_all_leads');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return MOCK_LEADS; }
    }
    return MOCK_LEADS;
  });

  const [calls, setCalls] = useState(MOCK_CALLS);

  useEffect(() => {
    localStorage.setItem('sot_all_sellers', JSON.stringify(sellers));
  }, [sellers]);

  useEffect(() => {
    localStorage.setItem('sot_all_leads', JSON.stringify(leads));
  }, [leads]);

  const { activeCompany } = useCompany();

  // Multi-Company Data Isolation Filter:
  // Brand new client companies start cleanly with 0 data until real data arrives!
  const companySellers = useMemo(() => {
    if (!activeCompany) return sellers;
    if (activeCompany.id === 'comp_apex') {
      return sellers.filter(s => !s.companyId || s.companyId === 'comp_apex');
    }
    return sellers.filter(s => s.companyId === activeCompany.id);
  }, [sellers, activeCompany]);

  const companyCalls = useMemo(() => {
    if (!activeCompany) return calls;
    if (activeCompany.id === 'comp_apex') {
      return calls.filter(c => !c.companyId || c.companyId === 'comp_apex');
    }
    return calls.filter(c => c.companyId === activeCompany.id);
  }, [calls, activeCompany]);

  const companyLeads = useMemo(() => {
    if (!activeCompany) return leads;
    if (activeCompany.id === 'comp_apex') {
      return leads.filter(l => !l.companyId || l.companyId === 'comp_apex');
    }
    return leads.filter(l => l.companyId === activeCompany.id);
  }, [leads, activeCompany]);

  // Global Cmd+K shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCmdPaletteOpen(prev => !prev);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  // CommandPalette navigation handler
  const handlePaletteNavigate = useCallback((role, tab) => {
    if (role && tab) {
      setUserRole(role);
      setAdminTab(tab);
    }
  }, []);

  // 1. Initial State Fetching & WebSocket Real-Time Synchronization
  useEffect(() => {
    fetchInitialState().then((data) => {
      if (data) {
        if (data.sellers && data.sellers.length > 0) {
          setSellers(data.sellers);
          setActiveSeller(data.sellers[0]);
        }
        if (data.leads && data.leads.length > 0) setLeads(data.leads);
        if (data.calls && data.calls.length > 0) setCalls(data.calls);
      }
    });

    socket.on('initial_state', (data) => {
      if (data.sellers && data.sellers.length > 0) setSellers(data.sellers);
      if (data.leads && data.leads.length > 0) setLeads(data.leads);
      if (data.calls && data.calls.length > 0) setCalls(data.calls);
    });

    socket.on('seller_status_changed', ({ sellerId, status }) => {
      setSellers(prev =>
        prev.map(s => (s.id === sellerId ? { ...s, status } : s))
      );
      // ✅ Use functional update to avoid stale closure on activeSeller
      setActiveSeller(prev => {
        if (prev.id === sellerId) return { ...prev, status };
        return prev;
      });
    });

    socket.on('new_lead_assigned', ({ lead, seller }) => {
      setLeads(prev => [lead, ...prev.filter(l => l.id !== lead.id)]);
      if (seller) {
        setSellers(prev =>
          prev.map(s => (s.id === seller.id ? { ...s, assignedLeadsCount: (s.assignedLeadsCount || 0) + 1 } : s))
        );
      }
    });

    socket.on('lead_status_updated', ({ leadId, status }) => {
      setLeads(prev =>
        prev.map(l => (l.id === leadId ? { ...l, status } : l))
      );
    });

    socket.on('new_call_analyzed', (newCallLog) => {
      setCalls(prev => [newCallLog, ...prev.filter(c => c.id !== newCallLog.id)]);
      setInspectedCall(newCallLog);
    });

    return () => {
      socket.off('initial_state');
      socket.off('seller_status_changed');
      socket.off('new_lead_assigned');
      socket.off('lead_status_updated');
      socket.off('new_call_analyzed');
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // ✅ Run once on mount — socket listeners use functional setters, no stale closure

  // Open login modal with a pre-selected role tab
  const handleOpenLogin = (role = 'ceo') => {
    setLoginInitialRole(role);
    setIsLoginModalOpen(true);
  };

  const handleLoginSuccess = ({ role, email }) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setAdminTab('dashboard');
    setSellerTab('kanban');

    // ✅ Match active seller when logging in as seller/operator
    if (role === 'seller' && email) {
      const cleanEmail = email.toLowerCase().trim();
      const matchedSeller = sellers.find(s => 
        (s.email && s.email.toLowerCase() === cleanEmail) ||
        cleanEmail.includes(s.name.toLowerCase().split(' ')[0])
      ) || sellers[0];
      setActiveSeller(matchedSeller);
    }
  };

  // Handle Shift status change
  const handleShiftStatusChange = async (newStatus) => {
    const updatedSeller = { ...activeSeller, status: newStatus };
    setActiveSeller(updatedSeller);
    setSellers(prev => prev.map(s => (s.id === updatedSeller.id ? updatedSeller : s)));

    await updateSellerShiftStatus(activeSeller.id, newStatus);
  };

  // Handle Lead status update in mini-CRM
  const handleUpdateLeadStatus = async (leadId, newStatus) => {
    setLeads(prev =>
      prev.map(l => (l.id === leadId ? { ...l, status: newStatus } : l))
    );
    await updateLeadStatus(leadId, newStatus);
  };

  // Handle re-assigning lead to a different seller
  const handleReassignLead = (leadId, newSellerId) => {
    const targetSeller = sellers.find(s => s.id === newSellerId);
    if (!targetSeller) return;
    setLeads(prev => prev.map(l => l.id === leadId ? {
      ...l,
      assignedSellerId: targetSeller.id,
      assignedSellerName: targetSeller.name
    } : l));
  };

  // Handle adding new lead by ROP and assigning to seller
  const handleAddLead = (newLead) => {
    setLeads(prev => [newLead, ...prev]);
    setSellers(prev =>
      prev.map(s => (s.id === newLead.assignedSellerId ? { ...s, assignedLeadsCount: (s.assignedLeadsCount || 0) + 1 } : s))
    );
    socket.emit('new_lead_assigned', { lead: newLead });
  };

  // Handle deleting lead
  const handleDeleteLead = (leadId) => {
    setLeads(prev => prev.filter(l => l.id !== leadId));
  };

  // Handle adding seller
  const handleAddSeller = (newSeller) => {
    setSellers(prev => [...prev, newSeller]);
  };

  // Handle deleting seller
  const handleDeleteSeller = (sellerId) => {
    setSellers(prev => prev.filter(s => s.id !== sellerId));
  };

  // Handle incoming Facebook Lead Ads webhook lead simulation
  const handleNewFacebookLead = async (newFbLead) => {
    await sendFacebookWebhookLead(newFbLead);
  };

  // Trigger quick call dialer
  const handleStartCall = (lead) => {
    setSelectedLeadForCall(lead || leads[0]);
    setIsDialerOpen(true);
  };

  // Complete Call & trigger Real Audio Upload + AI Speech-to-Text & LLM Evaluation
  const handleCallCompleted = async ({ leadName, leadId, sellerName, sellerId, durationSeconds, audioBlob }) => {
    const analyzedCall = await uploadAndAnalyzeCallAudio({
      audioBlob,
      leadName,
      leadId,
      sellerName,
      sellerId,
      durationSeconds,
      language: 'uz'
    });

    if (analyzedCall) {
      setCalls(prev => [analyzedCall, ...prev.filter(c => c.id !== analyzedCall.id)]);
      setInspectedCall(analyzedCall);
    }
  };

  const flaggedCallsCount = calls.filter(c => c.flagged || (c.aiEvaluation && c.aiEvaluation.overallScore < 5.0)).length;

  // Render Public SaaS Landing Page if not logged in
  if (!isAuthenticated) {
    return (
      <>
        <LandingPage onOpenLogin={handleOpenLogin} />
        <AuthLoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          initialRole={loginInitialRole}
          onLoginSuccess={handleLoginSuccess}
          onAddLead={handleAddLead}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Global Header Navigation */}
      <Header
        activeSeller={activeSeller}
        flaggedCount={flaggedCallsCount}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenDialer={() => handleStartCall(leads[0])}
        userRole={userRole}
        onLogout={() => setIsAuthenticated(false)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* ROLE 1: SUPER ADMIN */}
        {userRole === 'super_admin' && (
          <SuperAdminDashboard sellers={sellers} calls={calls} leads={leads} onAddSeller={handleAddSeller} />
        )}

        {/* ROLE 2: CEO (RAHBAR) - STRICTLY ISOLATED */}
        {userRole === 'ceo' && (
          <div className="space-y-6">
            
            {/* CEO Subnav Tabs */}
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 overflow-x-auto">
              <button
                onClick={() => setAdminTab('dashboard')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'dashboard'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-700 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                👑 CEO Executive Dashboard
              </button>

              <button
                onClick={() => setAdminTab('analytics')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'analytics'
                    ? 'bg-slate-900 text-indigo-400 border border-indigo-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📊 Analitika &amp; Grafiklar
              </button>

              <button
                onClick={() => setAdminTab('leaderboard')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'leaderboard'
                    ? 'bg-slate-900 text-amber-400 border border-amber-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🏆 Sotuvchilar Leaderboard
              </button>

              <button
                onClick={() => setAdminTab('flagged')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all relative ${
                  adminTab === 'flagged'
                    ? 'bg-slate-900 text-rose-400 border border-rose-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ⚠️ Sifatsiz Qo'ng'iroqlar ({flaggedCallsCount})
              </button>
            </div>

            {/* CEO Content */}
            {adminTab === 'dashboard' && <CEODashboard sellers={companySellers} calls={companyCalls} leads={companyLeads} />}
            {adminTab === 'analytics' && <AnalyticsCharts />}
            {adminTab === 'leaderboard' && <Leaderboard sellers={companySellers} calls={companyCalls} />}
            {adminTab === 'flagged' && <FlaggedCallsAlerts calls={companyCalls} onSelectCall={(c) => setInspectedCall(c)} />}
          </div>
        )}

        {/* ROLE 3: ROP (SOTUV BOSHLIG'I) - STRICTLY ISOLATED */}
        {userRole === 'rop' && (
          <div className="space-y-6">
            
            {/* ROP Subnav Tabs */}
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 overflow-x-auto">
              <button
                onClick={() => setAdminTab('dashboard')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'dashboard'
                    ? 'bg-slate-900 text-purple-400 border border-purple-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🛡️ ROP Auditi &amp; Lidlar
              </button>

              <button
                onClick={() => setAdminTab('loss_analysis')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'loss_analysis'
                    ? 'bg-slate-900 text-rose-400 border border-rose-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📉 Bitimlar Qayerda Yo'qotilmoqda?
              </button>

              <button
                onClick={() => setAdminTab('objections')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'objections'
                    ? 'bg-slate-900 text-purple-400 border border-purple-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                💡 E'tirozlar Xaritasi
              </button>

              <button
                onClick={() => setAdminTab('top_coaching')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'top_coaching'
                    ? 'bg-slate-900 text-amber-400 border border-amber-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🏆 Top Sotuvchi &amp; AI Coaching
              </button>

              <button
                onClick={() => setAdminTab('script')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'script'
                    ? 'bg-slate-900 text-indigo-400 border border-indigo-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ✍️ Skript &amp; Taqiqlangan So'zlar
              </button>

              <button
                onClick={() => setAdminTab('crm')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'crm'
                    ? 'bg-slate-900 text-blue-400 border border-blue-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🔌 amoCRM / Bitrix24
              </button>

              <button
                onClick={() => setAdminTab('facebook')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'facebook'
                    ? 'bg-slate-900 text-blue-400 border border-blue-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📘 Facebook Lead Ads
              </button>

              <button
                onClick={() => setAdminTab('telegram')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'telegram'
                    ? 'bg-slate-900 text-cyan-400 border border-cyan-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📱 Telegram / WhatsApp
              </button>
            </div>

            {/* ROP Content */}
            {adminTab === 'dashboard' && (
              <ROPDashboard
                sellers={companySellers}
                calls={companyCalls}
                leads={companyLeads}
                onOpenScriptConstructor={() => setAdminTab('script')}
                onSelectCall={(c) => setInspectedCall(c)}
                onAddLead={handleAddLead}
                onDeleteLead={handleDeleteLead}
                onAddSeller={handleAddSeller}
                onDeleteSeller={handleDeleteSeller}
              />
            )}
            {adminTab === 'loss_analysis' && <WhereDealsAreLost calls={companyCalls} />}
            {adminTab === 'objections' && <ObjectionsAnalytics calls={companyCalls} />}
            {adminTab === 'top_coaching' && <TopManagerCoaching sellers={companySellers} />}
            {adminTab === 'script' && <ScriptConstructor onClose={() => setAdminTab('dashboard')} />}
            {adminTab === 'crm' && <CrmIntegrations />}
            {adminTab === 'facebook' && <FacebookIntegrations sellers={companySellers} onNewFacebookLead={handleNewFacebookLead} />}
            {adminTab === 'telegram' && <TelegramIntegrations />}
          </div>
        )}

        {/* ROLE 4: OPERATOR (SOTUVCHI) MOBILE PWA - STRICTLY ISOLATED */}
        {userRole === 'seller' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
            <ShiftManager activeSeller={activeSeller} onStatusChange={handleShiftStatusChange} />
            
            {/* Operator Subnav Selector */}
            <div className="flex items-center space-x-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs font-bold">
              <button
                onClick={() => setSellerTab('kanban')}
                className={`flex-1 py-2 rounded-xl transition-all ${
                  sellerTab === 'kanban'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📋 Lidlar Kanbani &amp; GSM Dialer
              </button>
              <button
                onClick={() => setSellerTab('f2f_recorder')}
                className={`flex-1 py-2 rounded-xl transition-all ${
                  sellerTab === 'f2f_recorder'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🎙️ Oflayn Yuzma-yuz Suhbat Yozgich
              </button>
            </div>

            {sellerTab === 'kanban' ? (
              <LeadKanbanTable
                leads={companyLeads}
                sellers={companySellers}
                activeSeller={activeSeller}
                onSelectActiveSeller={(sel) => setActiveSeller(sel)}
                onStartCall={handleStartCall}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onDeleteLead={handleDeleteLead}
                onReassignLead={handleReassignLead}
              />
            ) : (
              <FaceToFaceRecorder activeSeller={activeSeller} />
            )}
          </div>
        )}

      </main>

      {/* ── Global Command Palette (Cmd+K) ── */}
      <CommandPalette
        isOpen={isCmdPaletteOpen}
        onClose={() => setIsCmdPaletteOpen(false)}
        leads={leads}
        sellers={sellers}
        userRole={userRole}
        onNavigate={handlePaletteNavigate}
        onStartCall={handleStartCall}
      />

      {/* Modals */}
      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        calls={calls}
        onSelectCall={(c) => setInspectedCall(c)}
      />

      <DialerCallModal
        isOpen={isDialerOpen}
        onClose={() => setIsDialerOpen(false)}
        targetLead={selectedLeadForCall}
        activeSeller={activeSeller}
        onCallCompleted={handleCallCompleted}
      />

      <CallAnalysisView
        call={inspectedCall}
        onClose={() => setInspectedCall(null)}
      />

      <AuthLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        initialRole={loginInitialRole}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}

import { CompanyProvider } from './context/CompanyContext';

export default function RootApp() {
  return (
    <CompanyProvider>
      <App />
    </CompanyProvider>
  );
}
