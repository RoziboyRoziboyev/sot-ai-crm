import React, { useState } from 'react';
import { Layers, Globe, Copy, Check, ShieldCheck, Zap, RefreshCw } from 'lucide-react';

export const CrmIntegrations = () => {
  const [copiedAmo, setCopiedAmo] = useState(false);
  const [copiedBitrix, setCopiedBitrix] = useState(false);

  const amoWebhookUrl = "https://api.sotai.uz/api/v1/integrations/amocrm/webhook";
  const bitrixWebhookUrl = "https://api.sotai.uz/api/v1/integrations/bitrix24/webhook";

  const handleCopy = (type) => {
    if (type === 'amo') {
      navigator.clipboard.writeText(amoWebhookUrl);
      setCopiedAmo(true);
      setTimeout(() => setCopiedAmo(false), 2000);
    } else {
      navigator.clipboard.writeText(bitrixWebhookUrl);
      setCopiedBitrix(true);
      setTimeout(() => setCopiedBitrix(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
              <Globe className="w-3 h-3 text-blue-400" />
              <span>SOT AI CRM INTEGRATION LAYER</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">amoCRM va Bitrix24 Tizimlarini Ulash</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">
            amoCRM hamda Bitrix24 Avto-Integratsiyasi
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            CRM-ga qo'ng'iroq tushishi bilanoq audio avtomatik bizning SOT AI serverimizda tahlil qilinadi va bitim kartochkasiga AI hisoboti yozib qo'yiladi
          </p>
        </div>
      </div>

      {/* Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* amoCRM */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-black flex items-center justify-center border border-blue-500/30">
                amo
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-100">amoCRM Avto-Sinxronizatsiya</h3>
                <p className="text-xs text-slate-400">Digital Pipeline & Webhook Integration</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
              Faol
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <label className="block text-slate-400 font-semibold">amoCRM Webhook Call Event URL:</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                readOnly
                value={amoWebhookUrl}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-indigo-300 font-mono text-xs focus:outline-none"
              />
              <button
                onClick={() => handleCopy('amo')}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                {copiedAmo ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Bitrix24 */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 font-black flex items-center justify-center border border-sky-500/30">
                B24
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-100">Bitrix24 REST API Integratsiyasi</h3>
                <p className="text-xs text-slate-400">Bitrix24 Telephony Outgoing Webhook</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
              Faol
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <label className="block text-slate-400 font-semibold">Bitrix24 Outbound Webhook URL:</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                readOnly
                value={bitrixWebhookUrl}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-indigo-300 font-mono text-xs focus:outline-none"
              />
              <button
                onClick={() => handleCopy('bitrix')}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                {copiedBitrix ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
