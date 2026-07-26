import axios from 'axios';
import { detectLanguage, evaluateTranscriptWithLLM } from './aiPipeline.js';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const BOT_API = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

const registeredChats = new Map();
let defaultChatId = process.env.TELEGRAM_CHAT_ID || null;
const conversationBuffers = new Map();
const analysisTimers = new Map();
const ANALYSIS_TIMEOUT_MS = 60 * 1000;

// ── Helper: send message ──────────────────────────────────────────────────────
async function sendMessage(chatId, text) {
  try {
    await axios.post(`${BOT_API}/sendMessage`, {
      chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true,
    });
  } catch (err) {
    console.error('Telegram sendMessage failed:', err.message);
  }
}

// ── 1. OUTGOING: Send Call Alert ──────────────────────────────────────────────
export async function sendTelegramCallAlert(callLog, chatIdOverride = null) {
  const targetChatId = chatIdOverride || defaultChatId;
  if (!targetChatId) {
    console.log('ℹ️ Telegram Chat ID not registered yet. Send /start to the bot to register.');
    return false;
  }

  const { leadName, sellerName, durationSeconds, flagged, aiEvaluation } = callLog;
  const score = aiEvaluation?.overallScore || 8.5;
  const summary = aiEvaluation?.summary || 'AI scorecard suhbat tahlili shakllantirildi.';
  const recommendations = aiEvaluation?.recommendations || [];
  const objections = aiEvaluation?.objections || [];
  const lang = aiEvaluation?.language || 'uz';
  const talkRatio = aiEvaluation?.talkRatio || { agent: 60, customer: 40 };
  const langBadge = { uz: "🇺🇿 O'zbek", ru: '🇷🇺 Русский', en: '🇬🇧 English' }[lang] || lang;
  const flagIcon = flagged ? '🚨' : '✅';
  const flagLabel = flagged ? '<b>SIFATSIZ SUHBAT (FLAGGED)</b>' : '<b>MUVAFFAQIYATLI SUHBAT</b>';

  const msg = `${flagIcon} ${flagLabel}
➖➖➖➖➖➖➖➖➖➖
👤 <b>Sotuvchi:</b> ${sellerName}
📞 <b>Mijoz:</b> ${leadName}
⏱ <b>Davomiyligi:</b> ${durationSeconds}s | 🌐 <b>Til:</b> ${langBadge}
⭐ <b>AI Scorecard:</b> <b>${score}/10</b>

📊 <b>Natijalar:</b>
• Salomlashish: ${aiEvaluation?.greetingScriptScore || 90}% | E'tiroz: ${aiEvaluation?.objectionHandlingScore || 80}%
• Yopilish: ${aiEvaluation?.closingAttemptScore || 85}% | Ton: ${aiEvaluation?.emotionToneScore || 88}%
🗣 <b>Gapirish nisbati:</b> Agent ${talkRatio.agent}% | Mijoz ${talkRatio.customer}%

${objections.length > 0 ? `❌ <b>E'tirozlar:</b>\n${objections.map(o => `• "${o}"`).join('\n')}\n` : ''}📝 <b>AI Xulosasi:</b>
<i>"${summary}"</i>

💡 <b>Tavsiyalar:</b>
${recommendations.map(r => `• ${r}`).join('\n')}

🔗 <a href="https://sot-ai-crm.vercel.app">SOT AI Dashboardida ko'rish</a>`;

  try {
    await axios.post(`${BOT_API}/sendMessage`, {
      chat_id: targetChatId, text: msg, parse_mode: 'HTML', disable_web_page_preview: true,
    });
    console.log(`🚀 Telegram alert sent to Chat ID: ${targetChatId}`);
    return true;
  } catch (err) {
    console.error('Telegram Bot send failed:', err.message);
    return false;
  }
}

// ── 2. INCOMING: Handle Telegram Webhook Update ───────────────────────────────
export async function handleTelegramUpdate(update, io) {
  const msg = update.message || update.edited_message;
  if (!msg) return;

  const chatId = msg.chat.id;
  const text = msg.text || '';
  const from = msg.from;
  const senderName = [from.first_name, from.last_name].filter(Boolean).join(' ') || 'User';

  // /start — Register chat ID
  if (text.startsWith('/start')) {
    registeredChats.set(chatId, { name: senderName, chatId });
    if (!defaultChatId) defaultChatId = chatId;
    console.log(`📌 Telegram Chat registered: ${chatId} (${senderName})`);
    await sendMessage(chatId, `✅ <b>SOT AI CRM bilan ulandi!</b>

Salom, <b>${senderName}</b>! 👋
Barcha qo'ng'iroq tahlillari va flaglangan suhbat ogohlantirishlarini shu yerda olasiz.

📋 <b>Buyruqlar:</b>
/start — Ro'yxatdan o'tish
/analyze — Suhbatni AI tahlil rejimiga o'tish
/go — Darhol tahlil boshlash (analyze rejimida)
/status — Bot holati

🤖 Powered by SOT AI CRM`);
    return;
  }

  // /status
  if (text.startsWith('/status')) {
    await sendMessage(chatId, `📡 <b>SOT AI Bot holati:</b> ✅ Ishlayapti\n👥 Ro'yxatdagi chatlar: ${registeredChats.size}\n🔧 Versiya: 2.5.0`);
    return;
  }

  // /analyze — Start conversation buffer mode
  if (text.startsWith('/analyze')) {
    conversationBuffers.set(chatId, []);
    await sendMessage(chatId, `🎙️ <b>Suhbat yozish rejimi yoqildi!</b>

Sotuvchi va mijoz xabarlarini yuboring:
• <code>Sotuvchi: [matn]</code>
• <code>Mijoz: [matn]</code>

60 soniya jim qolgach yoki /go buyrug'i bilan AI tahlil boshlanadi.`);
    return;
  }

  // /go — Manual analysis trigger
  if (text.startsWith('/go') && conversationBuffers.has(chatId)) {
    if (analysisTimers.has(chatId)) clearTimeout(analysisTimers.get(chatId));
    await triggerTelegramAnalysis(chatId, io);
    return;
  }

  // Conversation buffer mode — collect messages
  if (conversationBuffers.has(chatId)) {
    const buffer = conversationBuffers.get(chatId);
    const agentMatch = text.match(/^(sotuvchi|agent|менеджер|manager):\s*(.+)/i);
    const customerMatch = text.match(/^(mijoz|customer|клиент|client):\s*(.+)/i);

    if (agentMatch) {
      buffer.push({ speaker: 'Agent', text: agentMatch[2] });
    } else if (customerMatch) {
      buffer.push({ speaker: 'Customer', text: customerMatch[2] });
    } else if (text.length > 5) {
      buffer.push({ speaker: buffer.length % 2 === 0 ? 'Agent' : 'Customer', text });
    }

    if (analysisTimers.has(chatId)) clearTimeout(analysisTimers.get(chatId));
    const timer = setTimeout(() => triggerTelegramAnalysis(chatId, io), ANALYSIS_TIMEOUT_MS);
    analysisTimers.set(chatId, timer);
    await sendMessage(chatId, `📝 Qo'shildi (${buffer.length} ta xabar). /go buyrug'i bilan darhol tahlil qiling.`);
  }
}

// ── 3. Run AI Analysis on buffered Telegram conversation ─────────────────────
async function triggerTelegramAnalysis(chatId, io) {
  const buffer = conversationBuffers.get(chatId) || [];
  conversationBuffers.delete(chatId);
  analysisTimers.delete(chatId);

  if (buffer.length < 2) {
    await sendMessage(chatId, "⚠️ Tahlil uchun kamida 2 ta xabar kerak. /analyze buyrug'i bilan qayta boshlang.");
    return;
  }

  await sendMessage(chatId, '🤖 <b>AI tahlil boshlanmoqda...</b> Biroz kuting...');

  try {
    const result = await evaluateTranscriptWithLLM(buffer, 'Sotuvchi', 'Mijoz');
    const score = result.overallScore;
    const flagIcon = result.flagged ? '🚨' : score >= 8 ? '🟢' : score >= 6 ? '🟡' : '🔴';
    const talkRatio = result.talkRatio || { agent: 60, customer: 40 };

    await sendMessage(chatId, `${flagIcon} <b>AI TAHLIL NATIJASI</b>
➖➖➖➖➖➖➖➖➖➖
⭐ <b>Umumiy ball:</b> ${score}/10
📊 Salomlashish: ${result.greetingScriptScore}% | E'tiroz: ${result.objectionHandlingScore}%
🗣 Gapirish nisbati: Agent ${talkRatio.agent}% / Mijoz ${talkRatio.customer}%

📝 <b>Xulosa:</b>
<i>${result.summary}</i>

${result.objections?.length > 0 ? `❌ <b>E'tirozlar:</b>\n${result.objections.map(o => `• "${o}"`).join('\n')}\n` : ''}💡 <b>AI Coaching Tavsiyalari:</b>
${(result.coachingTips || result.recommendations || []).map(t => `• ${t}`).join('\n')}

🔗 <a href="https://sot-ai-crm.vercel.app">To'liq tahlilni ko'rish</a>`);

    if (io) {
      const callLog = {
        id: `tg_${Date.now()}`, source: 'telegram',
        leadName: 'Telegram Mijoz', sellerName: 'Telegram Sotuvchi',
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        durationSeconds: buffer.length * 15,
        transcript: buffer, aiEvaluation: result, flagged: result.flagged,
      };
      io.emit('new_call_analyzed', callLog);
      if (result.flagged) io.emit('flagged_call_alert', callLog);
    }
  } catch (err) {
    console.error('Telegram AI analysis failed:', err.message);
    await sendMessage(chatId, "❌ Tahlil vaqtida xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.");
  }
}

// ── 4. Utility exports ────────────────────────────────────────────────────────
export function registerTelegramChatId(chatId, meta = {}) {
  registeredChats.set(chatId, { chatId, ...meta });
  if (!defaultChatId) defaultChatId = chatId;
  console.log(`📌 Telegram Chat ID registered: ${chatId}`);
}
export function getRegisteredChats() { return Array.from(registeredChats.values()); }
export function getDefaultChatId() { return defaultChatId; }
