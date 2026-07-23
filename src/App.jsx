import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { NotificationsModal } from './components/NotificationsModal';
import { LandingPage } from './components/landing/LandingPage';
import { AuthLoginModal } from './components/auth/AuthLoginModal';

import { CEODashboard } from './components/admin/CEODashboard';
import { ROPDashboard } from './components/admin/ROPDashboard';
import { SuperAdminDashboard } from './components/admin/SuperAdminDashboard';
import { ScriptConstructor } from './components/admin/ScriptConstructor';

import { ManagerOverview } from './components/admin/ManagerOverview';
import { Leaderboard } from './components/admin/Leaderboard';
import { AnalyticsCharts } from './components/admin/AnalyticsCharts';
import { FlaggedCallsAlerts } from './components/admin/FlaggedCallsAlerts';
import { FacebookIntegrations } from './components/admin/FacebookIntegrations';

import { ShiftManager } from './components/seller/ShiftManager';
import { LeadKanbanTable } from './components/seller/LeadKanbanTable';
import { DialerCallModal } from './components/seller/DialerCallModal';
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

  const [userRole, setUserRole] = useState('ceo'); // 'ceo' | 'rop' | 'seller'
  const [viewMode, setViewMode] = useState('admin'); // 'admin' | 'seller'
  const [adminTab, setAdminTab] = useState('dashboard'); // 'dashboard' | 'script' | 'facebook' | 'flagged' | 'analytics'
  
  const [sellers, setSellers] = useState(MOCK_SELLERS);
  const [leads, setLeads] = useState(MOCK_LEADS);
  const [calls, setCalls] = useState(MOCK_CALLS);

  const [activeSeller, setActiveSeller] = useState(MOCK_SELLERS[0]);
  const [selectedLeadForCall, setSelectedLeadForCall] = useState(null);

  const [isDialerOpen, setIsDialerOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [inspectedCall, setInspectedCall] = useState(null);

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

    // Listen to real-time events broadcasted from server
    socket.on('initial_state', (data) => {
      if (data.sellers && data.sellers.length > 0) setSellers(data.sellers);
      if (data.leads && data.leads.length > 0) setLeads(data.leads);
      if (data.calls && data.calls.length > 0) setCalls(data.calls);
    });

    socket.on('seller_status_changed', ({ sellerId, status, seller }) => {
      setSellers(prev =>
        prev.map(s => (s.id === sellerId ? { ...s, status } : s))
      );
      if (activeSeller.id === sellerId) {
        setActiveSeller(prev => ({ ...prev, status }));
      }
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
  }, [activeSeller.id]);

  const handleOpenLogin = (role = 'ceo') => {
    setLoginInitialRole(role);
    setIsLoginModalOpen(true);
  };

  const handleLoginSuccess = ({ role }) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setViewMode(role === 'seller' ? 'seller' : 'admin');
  };

  // Handle Shift status change (Synced with backend & Socket.io)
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
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Global Header Navigation */}
      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        activeSeller={activeSeller}
        setActiveSeller={setActiveSeller}
        sellers={sellers}
        flaggedCount={flaggedCallsCount}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenDialer={() => handleStartCall(leads[0])}
        userRole={userRole}
        setUserRole={setUserRole}
        onLogout={() => setIsAuthenticated(false)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* VIEW 1: ADMIN DASHBOARD (CEO / ROP) */}
        {viewMode === 'admin' ? (
          <div className="space-y-6">
            
            {/* Admin Sub-navigation Tabs */}
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 overflow-x-auto">
              <button
                onClick={() => setAdminTab('dashboard')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'dashboard'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-700 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {userRole === 'ceo' ? "CEO Bosh Dashboard" : "ROP Sifat Auditi"}
              </button>
              
              <button
                onClick={() => setAdminTab('script')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'script'
                    ? 'bg-slate-900 text-purple-400 border border-purple-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Skript &amp; Taqiqlangan So'zlar
              </button>

              <button
                onClick={() => setAdminTab('analytics')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  adminTab === 'analytics'
                    ? 'bg-slate-900 text-indigo-400 border border-slate-700 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Analitika &amp; Grafiklar
              </button>

              <button
                onClick={() => setAdminTab('facebook')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  adminTab === 'facebook'
                    ? 'bg-slate-900 text-blue-400 border border-blue-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>Facebook Lead Ads</span>
                <span className="px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 text-[10px]">Auto</span>
              </button>

              <button
                onClick={() => setAdminTab('flagged')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all relative ${
                  adminTab === 'flagged'
                    ? 'bg-slate-900 text-rose-400 border border-rose-500/40 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Sifatsiz Qo'ng'iroqlar ({flaggedCallsCount})
                {flaggedCallsCount > 0 && (
                  <span className="ml-1.5 w-2 h-2 rounded-full bg-rose-500 inline-block animate-ping" />
                )}
              </button>
            </div>

            {/* Admin Active Tab Content */}
            {adminTab === 'dashboard' && (
              userRole === 'super_admin' ? (
                <SuperAdminDashboard sellers={sellers} calls={calls} leads={leads} />
              ) : userRole === 'ceo' ? (
                <CEODashboard sellers={sellers} calls={calls} leads={leads} />
              ) : (
                <ROPDashboard
                  sellers={sellers}
                  calls={calls}
                  onOpenScriptConstructor={() => setAdminTab('script')}
                  onSelectCall={(c) => setInspectedCall(c)}
                />
              )
            )}

            {adminTab === 'script' && (
              <ScriptConstructor onClose={() => setAdminTab('dashboard')} />
            )}

            {adminTab === 'analytics' && (
              <AnalyticsCharts />
            )}

            {adminTab === 'facebook' && (
              <FacebookIntegrations sellers={sellers} onNewFacebookLead={handleNewFacebookLead} />
            )}

            {adminTab === 'flagged' && (
              <FlaggedCallsAlerts calls={calls} onSelectCall={(c) => setInspectedCall(c)} />
            )}

          </div>
        ) : (
          /* VIEW 2: OPERATOR / SELLER MOBILE-FIRST PWA VIEW */
          <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
            <ShiftManager activeSeller={activeSeller} onStatusChange={handleShiftStatusChange} />
            <LeadKanbanTable
              leads={leads.filter(l => l.assignedSellerId === activeSeller.id || activeSeller.status === 'online')}
              onStartCall={handleStartCall}
              onUpdateLeadStatus={handleUpdateLeadStatus}
            />
          </div>
        )}

      </main>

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

export default App;
