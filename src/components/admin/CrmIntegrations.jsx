import React, { useState, useEffect } from 'react';
import { Layers, Globe, Copy, Check, Building, Link2, Zap, CheckCircle2, XCircle, RefreshCw, ToggleLeft, ToggleRight } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const CrmIntegrations = () => {
  const { activeCompany } = useCompany();
  const [copiedAmo, setCopiedAmo] = useState(false);
  const [copiedBitrix, setCopiedBitrix] = useState(false);

  // Push config state
  const [bitrixWebhook, setBitrixWebhook] = useState('');
  const [bitrixEnabled, setBitrixEnabled] = useState(false);
  const [amoSubdomain, setAmoSubdomain] = useState('');
  const [amoToken, setAmoToken] = useState('');
  const [amoEnabled, setAmoEnabled] = useState(false);

  const [testResult, setTestResult] = useState({ bitrix: null, amo: null });
  const [testing, setTesting] = useState({ bitrix: false, amo: false });
  const [saving, setSaving] = useState(false);

  const amoIncomingUrl = `https://api.sotai.uz/api/v1/integrations/amocrm/webhook/${activeCompany?.webhookSecret || 'sec_apex_987654'}`;
  const bitrixIncomingUrl = `https://api.sotai.uz/api/v1/integrations/bitrix24/webhook/${activeCompany?.webhookSecret || 'sec_apex_987654'}`;

  useEffect(() => {
    fetch(`${API_BASE}/api/v1/integrations/config`)
      .then(r => r.json())
      .then(data => {
        if (data.bitrix24) { setBitrixWebhook(data.bitrix24.webhookUrl || ''); setBitrixEnabled(data.bitrix24.enabled || false); }
        if (data.amocrm) { setAmoSubdomain(data.amocrm.subdomain || ''); setAmoEnabled(data.amocrm.enabled || false); }
      })
      .catch(() => {});
  }, []);

  const handleCopy = (type) => {
    if (type === 'amo') { navigator.clipboard.writeText(amoIncomingUrl); setCopiedAmo(true); setTimeout(() => setCopiedAmo(false), 2000); }
    else { navigator.clipboard.writeText(bitrixIncomingUrl); setCopiedBitrix(true); setTimeout(() => setCopiedBitrix(false), 2000); }
  };

  async function saveConfig() {
    setSaving(true);
    try {
      await fetch(`${API_BASE}/api/v1/integrations/config`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bitrix24: { webhookUrl: bitrixWebhook, enabled: bitrixEnabled },
          amocrm: { subdomain: amoSubdomain, apiToken: amoToken, enabled: amoEnabled },
        }),
      });
      alert('✅ Sozlamalar saqlandi!');
    } catch (err) { alert('❌ Saqlashda xato: ' + err.message); }
    finally { setSaving(false); }
  }

  async function testBitrix() {
    setTesting(p => ({ ...p, bitrix: true }));
    setTestResult(p => ({ ...p, bitrix: null }));
    try {
      const res = await fetch(`${API_BASE}/api/v1/integrations/bitrix24/test`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ webhookUrl: bitrixWebhook }),
      });
      const data = await res.json();
      setTestResult(p => ({ ...p, bitrix: data }));
    } catch (err) { setTestResult(p => ({ ...p, bitrix: { success: false, error: err.message } })); }
    finally { setTesting(p => ({ ...p, bitrix: false })); }
  }

  async function testAmo() {
    setTesting(p => ({ ...p, amo: true }));
    setTestResult(p => ({ ...p, amo: null }));
    try {
      const res = await fetch(`${API_BASE}/api/v1/integrations/amocrm/test`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subdomain: amoSubdomain, apiToken: amoToken }),
      });
      const data = await res.json();
      setTestResult(p => ({ ...p, amo: data }));
    } catch (err) { setTestResult(p => ({ ...p, amo: { success: false, error: err.message } })); }
    finally { setTesting(p => ({ ...p, amo: false })); }
  }

  const Toggle = ({ value, onChange }) => (
    <button onClick={() => onChange(!value)} className="transition-colors">
      {value ? <ToggleRight size={28} className="text-emerald-400" /> : <ToggleLeft size={28} className="text-slate-500" />}
    </button>
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-black uppercase flex items-center gap-1">
              <Globe className="w-3 h-3" /> SOT AI CRM INTEGRATION LAYER
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold flex items-center gap-1">
              <Building className="w-3 h-3" /> {activeCompany?.name}
            </span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">amoCRM va Bitrix24 Integratsiyasi</h2>
          <p className="text-xs text-slate-400 max-w-xl">Qo'ng'iroq tahlili tugashi bilanoq AI natijalarini CRM-dagi bitim kartochkasiga avtomatik yozib qo'yadi.</p>
        </div>
        <button onClick={saveConfig} disabled={saving}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold rounded-2xl hover:opacity-90 transition-all flex items-center gap-2 text-sm disabled:opacity-50">
          {saving ? <RefreshCw size={14} className="animate-spin" /> : <Zap size={14} />}
          {saving ? 'Saqlanmoqda...' : 'Sozlamalarni Saqlash'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* ── amoCRM ──────────────────────────────────────── */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-black flex items-center justify-center border border-blue-500/30 text-xs">amo</div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-100">amoCRM Integratsiyasi</h3>
                <p className="text-xs text-slate-400">Digital Pipeline + AI Note Push</p>
              </div>
            </div>
            <Toggle value={amoEnabled} onChange={setAmoEnabled} />
          </div>

          {/* Incoming webhook (readonly) */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-semibold flex items-center gap-1"><Link2 size={11} /> amoCRM → SOT AI (Kiruvchi Webhook)</label>
            <div className="flex items-center gap-2">
              <input readOnly value={amoIncomingUrl} className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-indigo-300 font-mono text-xs focus:outline-none" />
              <button onClick={() => handleCopy('amo')} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
                {copiedAmo ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[10px] text-slate-500">amoCRM → Sozlamalar → Webhook → bu URL-ni Digital Pipeline-ga qo'shing</p>
          </div>

          {/* Push config */}
          <div className="space-y-3 border-t border-slate-800 pt-4">
            <p className="text-xs text-slate-300 font-bold flex items-center gap-1"><Zap size={11} className="text-amber-400" /> SOT AI → amoCRM (Push Sozlamalari)</p>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">amoCRM Subdomain</label>
                <input value={amoSubdomain} onChange={e => setAmoSubdomain(e.target.value)} placeholder="yourcompany (yourcompany.amocrm.ru)" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">API Token (Long-lived token)</label>
                <input type="password" value={amoToken} onChange={e => setAmoToken(e.target.value)} placeholder="••••••••••••••••" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
              </div>
            </div>
            <button onClick={testAmo} disabled={testing.amo || !amoSubdomain}
              className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
              {testing.amo ? <RefreshCw size={12} className="animate-spin" /> : <CheckCircle2 size={12} />}
              {testing.amo ? 'Tekshirilmoqda...' : 'Ulanishni Tekshirish'}
            </button>
            {testResult.amo && (
              <div className={`text-xs px-3 py-2 rounded-xl flex items-center gap-2 ${testResult.amo.success ? 'bg-green-900/30 border border-green-500/30 text-green-300' : 'bg-red-900/30 border border-red-500/30 text-red-300'}`}>
                {testResult.amo.success ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                {testResult.amo.message || testResult.amo.error}
              </div>
            )}
          </div>
        </div>

        {/* ── Bitrix24 ─────────────────────────────────────── */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 font-black flex items-center justify-center border border-sky-500/30 text-xs">B24</div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-100">Bitrix24 Integratsiyasi</h3>
                <p className="text-xs text-slate-400">REST API + Incoming Webhook Push</p>
              </div>
            </div>
            <Toggle value={bitrixEnabled} onChange={setBitrixEnabled} />
          </div>

          {/* Incoming webhook (readonly) */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-semibold flex items-center gap-1"><Link2 size={11} /> Bitrix24 → SOT AI (Kiruvchi Webhook)</label>
            <div className="flex items-center gap-2">
              <input readOnly value={bitrixIncomingUrl} className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-indigo-300 font-mono text-xs focus:outline-none" />
              <button onClick={() => handleCopy('bitrix')} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
                {copiedBitrix ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[10px] text-slate-500">Bitrix24 → Marketplace → Webhook → Outbound webhook → bu URL-ni qo'shing</p>
          </div>

          {/* Push config */}
          <div className="space-y-3 border-t border-slate-800 pt-4">
            <p className="text-xs text-slate-300 font-bold flex items-center gap-1"><Zap size={11} className="text-amber-400" /> SOT AI → Bitrix24 (Push Sozlamalari)</p>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Bitrix24 Incoming Webhook URL</label>
              <input value={bitrixWebhook} onChange={e => setBitrixWebhook(e.target.value)} placeholder="https://yourcompany.bitrix24.ru/rest/1/abc123.../" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500 font-mono" />
              <p className="text-[10px] text-slate-500 mt-1">Bitrix24 → Разработчикам → Входящий webhook</p>
            </div>
            <button onClick={testBitrix} disabled={testing.bitrix || !bitrixWebhook}
              className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
              {testing.bitrix ? <RefreshCw size={12} className="animate-spin" /> : <CheckCircle2 size={12} />}
              {testing.bitrix ? 'Tekshirilmoqda...' : 'Ulanishni Tekshirish'}
            </button>
            {testResult.bitrix && (
              <div className={`text-xs px-3 py-2 rounded-xl flex items-center gap-2 ${testResult.bitrix.success ? 'bg-green-900/30 border border-green-500/30 text-green-300' : 'bg-red-900/30 border border-red-500/30 text-red-300'}`}>
                {testResult.bitrix.success ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                {testResult.bitrix.message || testResult.bitrix.error}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Auto-Push Status Info */}
      <div className="p-4 bg-amber-900/20 border border-amber-500/30 rounded-2xl">
        <p className="text-xs text-amber-300 flex items-start gap-2">
          <Zap size={14} className="mt-0.5 shrink-0" />
          <span><b>Avtomatik Push:</b> Har bir qo'ng'iroq tahlili tugaganda (API orqali yoki Telegram/WhatsApp orqali), natijalar yoqilgan CRM-larga avtomatik yuboriladi. Faollashtirish uchun sozlamalarni saqlang va tegishli Toggle-ni yoqing.</span>
        </p>
      </div>
    </div>
  );
};
