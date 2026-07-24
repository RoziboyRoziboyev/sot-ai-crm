import React, { useState } from 'react';
import { 
  Share2, 
  CheckCircle2, 
  RefreshCw, 
  Send, 
  Key, 
  Globe, 
  Sliders, 
  Zap, 
  Sparkles, 
  Copy, 
  Check,
  Bot
} from 'lucide-react';
import { MOCK_FB_PAGES, MOCK_FB_FORMS, simulateFacebookWebhookLead } from '../../services/facebookLeadService';

export const FacebookIntegrations = ({ sellers, onNewFacebookLead }) => {
  const [pages, setPages] = useState(MOCK_FB_PAGES);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLog, setSimulationLog] = useState(null);

  // Form input for test lead simulation
  const [testLeadData, setTestLeadData] = useState({
    fullName: "Shohruh Rahmonov",
    phone: "+998 90 777 88 99",
    company: "Meta Target LLC",
    formId: "form_501",
    budget: 24000000
  });

  const webhookUrl = "https://api.smartsales.ai/webhooks/facebook/leadgen";
  const verifyToken = "smart_crm_fb_verify_token_2026";

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleRunWebhookTest = () => {
    setIsSimulating(true);
    setSimulationLog("Meta Graph API Webhook signal yuborilmoqda...");

    setTimeout(() => {
      const newLead = simulateFacebookWebhookLead({
        formId: testLeadData.formId,
        fullName: testLeadData.fullName,
        phone: testLeadData.phone,
        company: testLeadData.company,
        budgetEstimate: Number(testLeadData.budget)
      });

      // Find available online seller
      const onlineSeller = sellers.find(s => s.status === 'online') || sellers[0];
      newLead.assignedSellerId = onlineSeller.id;
      newLead.assignedSellerName = onlineSeller.name;

      onNewFacebookLead(newLead, onlineSeller);

      setIsSimulating(false);
      setSimulationLog(`✅ Muvaffaqiyatli! Facebook Lid (${newLead.name}) qabul qilindi va sotuvchi "${onlineSeller.name}" ga avtomatik biriktirildi!`);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-950/50 via-indigo-950/40 to-slate-900 p-5 rounded-2xl border border-blue-500/30">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/40">
            <svg className="w-6 h-6 fill-blue-500" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-extrabold text-slate-100">Facebook Lead Ads Integratsiyasi</h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                Auto-Webhook Active
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Facebook Lead Forms va Reklama kampaniyalaridan lidlarni avtomatik qabul qilish va sotuvchilarga biriktirish
            </p>
          </div>
        </div>

        <button
          onClick={() => alert("Facebook Graph API qayta sinxronizatsiya qilindi!")}
          className="flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Meta Sync (Sinxronlash)</span>
        </button>
      </div>

      {/* Grid: Webhook Settings & Field Mapping */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Webhook Configuration Box */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>Meta Webhook Sozlamalari</span>
            </h3>
            <span className="text-xs text-slate-400">Graph API v19.0</span>
          </div>

          <div className="space-y-3 text-xs">
            
            {/* Callback URL */}
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Webhook Callback URL:</label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  readOnly
                  value={webhookUrl}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-indigo-300 font-mono text-xs focus:outline-none"
                />
                <button
                  onClick={handleCopyUrl}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Nusxalash"
                >
                  {copiedUrl ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Verify Token */}
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Verify Token (Tasdiqlash kaliti):</label>
              <input
                type="text"
                readOnly
                value={verifyToken}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-300 font-mono text-xs focus:outline-none"
              />
            </div>

            {/* Connected Page */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <p className="font-bold text-slate-200">{pages[0].name}</p>
                  <p className="text-[10px] text-slate-400">Page ID: {pages[0].id}</p>
                </div>
              </div>
              <span className="px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                Ulangan
              </span>
            </div>

          </div>
        </div>

        {/* Live Test Webhook Simulator */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Facebook Lead Ad Test Simulyatori</span>
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
              Test Mode
            </span>
          </div>

          <p className="text-xs text-slate-400">
            Facebook Lead Formasidan yangi lid tushganini simulyatsiya qilib, sotuvchiga avtomatik taqsimlanishini tekshiring.
          </p>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Mijoz Ismi:</label>
              <input
                type="text"
                value={testLeadData.fullName}
                onChange={(e) => setTestLeadData({ ...testLeadData, fullName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Telefon:</label>
              <input
                type="text"
                value={testLeadData.phone}
                onChange={(e) => setTestLeadData({ ...testLeadData, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Kompaniya:</label>
              <input
                type="text"
                value={testLeadData.company}
                onChange={(e) => setTestLeadData({ ...testLeadData, company: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Byudjet (UZS):</label>
              <input
                type="number"
                value={testLeadData.budget}
                onChange={(e) => setTestLeadData({ ...testLeadData, budget: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <button
            onClick={handleRunWebhookTest}
            disabled={isSimulating}
            className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>{isSimulating ? "Facebook Webhook yuborilmoqda..." : "Test Facebook Lidini Tushirish (Simulate Webhook)"}</span>
          </button>

          {simulationLog && (
            <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/30 text-[11px] text-emerald-300 font-mono leading-relaxed">
              {simulationLog}
            </div>
          )}
        </div>

      </div>

      {/* Active Facebook Lead Forms Mapping Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-100 flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-purple-400" />
            <span>Faol Facebook Formatlari va Maydonlar Mosligi (Field Mapping)</span>
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Forma Nomi (FB Lead Form)</th>
                <th className="py-3 px-4">Maydonlar Mosligi (Mapping)</th>
                <th className="py-3 px-4">Qabul qilingan Lidlar</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-medium">
              {MOCK_FB_FORMS.map((form) => (
                <tr key={form.id} className="hover:bg-slate-850">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-slate-100">{form.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">ID: {form.id}</p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-indigo-300">
                    full_name &rarr; name | phone_number &rarr; phone | company &rarr; company
                  </td>
                  <td className="py-3.5 px-4 font-bold text-emerald-400">
                    {form.totalSubmissions} ta lid
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                      Avtomatik faol
                    </span>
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
