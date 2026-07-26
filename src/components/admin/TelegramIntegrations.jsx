import React, { useState, useEffect } from 'react';
import { Send, MessageCircle, CheckCircle2, XCircle, Copy, RefreshCw, Bot, Zap, Users } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export function TelegramIntegrations() {
  const [botToken, setBotToken] = useState(localStorage.getItem('tg_bot_token') || '8622000603:AAFatvPYWewOMpulVd6gjYuzngnxzo2HDWQ');
  const [chatId, setChatId] = useState(localStorage.getItem('tg_chat_id') || '');
  const [status, setStatus] = useState(null); // { registeredChats, defaultChatId, botToken }
  const [testMsg, setTestMsg] = useState("✅ SOT AI CRM test xabari! Bot ishlayapti.");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState('');
  const [analyzeText, setAnalyzeText] = useState('Sotuvchi: Assalomu alaykum, tizimimiz haqida bilmoqchi edingiz.\nMijoz: Ha, narxi qancha?\nSotuvchi: Oyiga 49 dollar, bepul demo bor.\nMijoz: Yaxshi, ko\'rsating.');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => { fetchStatus(); }, []);

  async function fetchStatus() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/telegram/status`);
      const data = await res.json();
      setStatus(data);
    } catch {
      setStatus(null);
    } finally { setLoading(false); }
  }

  function copyToClipboard(text, key) {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  }

  async function sendTestMessage() {
    if (!chatId) return alert("Chat ID kiriting. Avval botga /start yuboring.");
    setSending(true);
    try {
      const token = botToken;
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: testMsg }),
      });
      const data = await res.json();
      if (data.ok) {
        alert('✅ Test xabari muvaffaqiyatli yuborildi!');
        localStorage.setItem('tg_bot_token', botToken);
        localStorage.setItem('tg_chat_id', chatId);
      } else {
        alert(`❌ Xato: ${data.description}`);
      }
    } catch (err) {
      alert(`❌ Ulanish xatosi: ${err.message}`);
    } finally { setSending(false); }
  }

  async function runQuickAnalysis() {
    setAnalyzing(true);
    setAnalysisResult(null);
    try {
      const lines = analyzeText.split('\n').filter(l => l.trim());
      const transcript = [];
      for (const line of lines) {
        const a = line.match(/^(sotuvchi|agent):\s*(.+)/i);
        const c = line.match(/^(mijoz|customer):\s*(.+)/i);
        if (a) transcript.push({ speaker: 'Agent', text: a[2] });
        else if (c) transcript.push({ speaker: 'Customer', text: c[2] });
      }
      const res = await fetch(`${API_BASE}/api/v1/calls/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sellerName: 'Test Sotuvchi', leadName: 'Test Mijoz', durationSeconds: 60, language: 'uz' }),
      });
      const data = await res.json();
      setAnalysisResult(data?.aiEvaluation || null);
    } catch (err) {
      alert(`Tahlil xatosi: ${err.message}`);
    } finally { setAnalyzing(false); }
  }

  const webhookUrl = `${API_BASE}/api/v1/telegram/webhook`;
  const botUsername = 'YourSOTAIBot'; // Replace with actual bot username

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-xl"><Bot className="text-blue-400" size={24} /></div>
          <div>
            <h2 className="text-lg font-bold text-white">Telegram Bot Integratsiyasi</h2>
            <p className="text-slate-400 text-sm">Savdo suhbatlarini Telegram orqali AI tahlil qiling</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Setup */}
        <div className="space-y-4">
          {/* Bot Setup */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Zap size={16} className="text-yellow-400" /> Bot Sozlamalari
            </h3>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Bot Token (BotFather dan olingan)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={botToken}
                  onChange={e => setBotToken(e.target.value)}
                  placeholder="1234567890:AAF..."
                  className="flex-1 bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
                />
                <button onClick={() => copyToClipboard(botToken, 'token')}
                  className="px-3 py-2 bg-slate-700 rounded-xl text-slate-300 hover:bg-slate-600 transition-colors">
                  {copied === 'token' ? <CheckCircle2 size={14} className="text-green-400" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Chat ID (botga /start yuborganda avtomatik ko'rinadi)</label>
              <input
                type="text"
                value={chatId}
                onChange={e => setChatId(e.target.value)}
                placeholder="-1001234567890"
                className="w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Test Xabar</label>
              <input
                type="text"
                value={testMsg}
                onChange={e => setTestMsg(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              onClick={sendTestMessage}
              disabled={sending}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              {sending ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />}
              {sending ? 'Yuborilmoqda...' : 'Test Xabar Yuborish'}
            </button>
          </div>

          {/* Webhook URL */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-white text-sm">🔗 Webhook URL (BotFather-ga o'rnating)</h3>
            <div className="bg-slate-800 rounded-xl p-3 font-mono text-xs text-cyan-400 break-all">
              {webhookUrl}
            </div>
            <button onClick={() => copyToClipboard(webhookUrl, 'webhook')}
              className="w-full py-2 bg-slate-700 hover:bg-slate-600 rounded-xl text-xs text-slate-300 transition-colors flex items-center justify-center gap-2">
              {copied === 'webhook' ? <><CheckCircle2 size={12} className="text-green-400" /> Nusxalandi!</> : <><Copy size={12} /> Nusxalash</>}
            </button>
            <p className="text-xs text-slate-500">
              <b>O'rnatish buyrug'i:</b> Terminalda quyidagini ishga tushiring:<br />
              <code className="text-amber-400">curl "https://api.telegram.org/bot{'{BOT_TOKEN}'}/setWebhook?url={'{WEBHOOK_URL}'}"</code>
            </p>
          </div>

          {/* Server Status */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Users size={14} className="text-purple-400" /> Server Holati
              </h3>
              <button onClick={fetchStatus} className="text-xs text-slate-400 hover:text-white flex items-center gap-1">
                <RefreshCw size={12} className={loading ? 'animate-spin' : ''} /> Yangilash
              </button>
            </div>
            {status ? (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Bot Token:</span>
                  <span className={status.botToken?.includes('✅') ? 'text-green-400' : 'text-red-400'}>{status.botToken}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Default Chat ID:</span>
                  <span className="text-cyan-400 font-mono">{status.defaultChatId || 'Hali yo\'q'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Ro'yxatdagi chatlar:</span>
                  <span className="text-white">{status.registeredChats?.length || 0} ta</span>
                </div>
              </div>
            ) : (
              <p className="text-slate-500 text-xs">Server ma'lumotlari yuklanmadi. Backend ishlaydimi?</p>
            )}
          </div>
        </div>

        {/* Right: Quick Analysis + Guide */}
        <div className="space-y-4">
          {/* Quick Analysis */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <MessageCircle size={16} className="text-green-400" /> Tezkor Suhbat Tahlili
            </h3>
            <p className="text-xs text-slate-400">Suhbatni quyidagi formatda kiriting va AI tahlil qiladi:</p>
            <textarea
              value={analyzeText}
              onChange={e => setAnalyzeText(e.target.value)}
              rows={6}
              className="w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-green-500 resize-none"
              placeholder="Sotuvchi: ...\nMijoz: ..."
            />
            <button
              onClick={runQuickAnalysis}
              disabled={analyzing}
              className="w-full py-2.5 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              {analyzing ? <RefreshCw size={14} className="animate-spin" /> : <Bot size={14} />}
              {analyzing ? 'AI tahlil qilmoqda...' : 'AI Tahlil Qilish'}
            </button>

            {analysisResult && (
              <div className="bg-slate-800 rounded-xl p-4 space-y-3 border border-slate-600">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold">Natija</span>
                  <span className={`text-lg font-black ${analysisResult.overallScore >= 8 ? 'text-green-400' : analysisResult.overallScore >= 6 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {analysisResult.overallScore}/10
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    ['Salomlashish', analysisResult.greetingScriptScore],
                    ['Ehtiyoj', analysisResult.painPointsScore],
                    ["E'tiroz", analysisResult.objectionHandlingScore],
                    ['Yopilish', analysisResult.closingAttemptScore],
                  ].map(([label, val]) => (
                    <div key={label} className="flex justify-between bg-slate-700 rounded-lg px-3 py-1.5">
                      <span className="text-slate-400">{label}</span>
                      <span className={val >= 80 ? 'text-green-400' : val >= 60 ? 'text-yellow-400' : 'text-red-400'}>{val}%</span>
                    </div>
                  ))}
                </div>
                {analysisResult.objections?.length > 0 && (
                  <div>
                    <p className="text-xs text-slate-400 mb-1">❌ E'tirozlar:</p>
                    {analysisResult.objections.map((o, i) => (
                      <span key={i} className="inline-block bg-red-900/40 border border-red-500/30 text-red-300 text-xs rounded-lg px-2 py-0.5 mr-1 mb-1">"{o}"</span>
                    ))}
                  </div>
                )}
                {(analysisResult.coachingTips || analysisResult.recommendations)?.slice(0, 2).map((t, i) => (
                  <p key={i} className="text-xs text-slate-300 flex gap-2"><span className="text-blue-400">💡</span>{t}</p>
                ))}
              </div>
            )}
          </div>

          {/* Bot Commands Guide */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5">
            <h3 className="font-bold text-white text-sm mb-3">📋 Bot Buyruqlari</h3>
            <div className="space-y-2">
              {[
                { cmd: '/start', desc: "Bot bilan bog'lanish, Chat ID olish" },
                { cmd: '/analyze', desc: "Suhbat yozish rejimini yoqish" },
                { cmd: '/go', desc: "Darhol AI tahlil boshlash" },
                { cmd: '/status', desc: "Bot holati va versiyani ko'rish" },
              ].map(({ cmd, desc }) => (
                <div key={cmd} className="flex items-center gap-3 bg-slate-800 rounded-xl px-3 py-2">
                  <code className="text-cyan-400 text-xs font-mono font-bold w-20 shrink-0">{cmd}</code>
                  <span className="text-slate-400 text-xs">{desc}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 p-3 bg-blue-900/20 border border-blue-500/20 rounded-xl">
              <p className="text-xs text-blue-300">
                💡 <b>Guruh chat rejimi:</b> Botni guruhga qo'shib, savdo suhbatini yozib boring. 60 soniya jimlikdan keyin AI avtomatik tahlil qiladi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
