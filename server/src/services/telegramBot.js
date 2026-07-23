import axios from 'axios';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
let lastChatId = null;

/**
 * Telegram Bot alert dispatcher for Flagged Calls & Call Analysis Summary
 */
export async function sendTelegramCallAlert(callLog, chatIdOverride = null) {
  const targetChatId = chatIdOverride || lastChatId || process.env.TELEGRAM_CHAT_ID;
  if (!targetChatId) {
    console.log("ℹ️ Telegram Chat ID not registered yet. Users can start @bot to register.");
    return false;
  }

  const { leadName, sellerName, durationSeconds, flagged, aiEvaluation } = callLog;
  const score = aiEvaluation?.overallScore || 8.5;
  const summary = aiEvaluation?.summary || "AI scorecard suhbat tahlili shakllantirildi.";
  const recommendations = aiEvaluation?.recommendations || [];

  const statusBadge = flagged ? "🚨 <b>SIFATSIZ SUHBAT (FLAGGED)</b>" : "✅ <b>MUVAFFAQIYATLI SUHBAT</b>";

  const messageText = `
${statusBadge}
➖➖➖➖➖➖➖➖➖➖
👤 <b>Sotuvchi:</b> ${sellerName}
📞 <b>Mijoz:</b> ${leadName}
⏱ <b>Davomiyligi:</b> ${durationSeconds} soniya
⭐ <b>AI Scorecard Balli:</b> <b>${score} / 10</b>

📊 <b>Skript Mosligi:</b> ${aiEvaluation?.greetingScriptScore || 90}%
❌ <b>Taqiqlangan so'zlar:</b> ${flagged ? "Tutildi ⚠️" : "Aniqlanmadi ✅"}

📝 <b>AI Xulosasi:</b>
<i>"${summary}"</i>

💡 <b>ROP uchun AI Tavsiyasi:</b>
${recommendations.map(r => `• ${r}`).join('\n')}

🔗 <a href="https://sot-ai-crm.vercel.app">SOT AI Dashboardida ko'rish</a>
  `.trim();

  try {
    await axios.post(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      chat_id: targetChatId,
      text: messageText,
      parse_mode: 'HTML',
      disable_web_page_preview: true
    });
    console.log(`🚀 Telegram Bot alert sent successfully to Chat ID: ${targetChatId}`);
    return true;
  } catch (err) {
    console.error("Telegram Bot send failed:", err.message);
    return false;
  }
}

/**
 * Handle incoming Telegram Bot webhook updates (/start command to capture ROP chat_id)
 */
export function registerTelegramChatId(chatId) {
  lastChatId = chatId;
  console.log(`📌 Telegram ROP Chat ID registered: ${chatId}`);
}
