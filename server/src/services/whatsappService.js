import axios from 'axios';
import { evaluateTranscriptWithLLM } from './aiPipeline.js';

// Meta WhatsApp Business API config
const WA_TOKEN = process.env.WHATSAPP_TOKEN || '';
const WA_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || '';
const WA_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'sot_ai_verify_2026';
const WA_API = `https://graph.facebook.com/v19.0/${WA_PHONE_NUMBER_ID}/messages`;

// ── 1. Verify webhook (GET) ───────────────────────────────────────────────────
export function verifyWhatsAppWebhook(req, res) {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === WA_VERIFY_TOKEN) {
    console.log('✅ WhatsApp webhook verified');
    return res.status(200).send(challenge);
  }
  console.warn('❌ WhatsApp webhook verification failed');
  res.status(403).json({ error: 'Verification failed' });
}

// ── 2. Process incoming WhatsApp message ──────────────────────────────────────
export async function processWhatsAppUpdate(body, io) {
  try {
    const entry = body.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const messages = value?.messages;
    if (!messages || messages.length === 0) return;

    const msg = messages[0];
    const from = msg.from;           // Phone number
    const msgType = msg.type;        // text | audio | image

    console.log(`📱 WhatsApp message from ${from} [type: ${msgType}]`);

    if (msgType === 'text') {
      const text = msg.text?.body || '';

      // /start command
      if (text.toLowerCase() === '/start' || text === 'Salom' || text === 'Привет') {
        await sendWhatsAppMessage(from, `✅ *SOT AI CRM ga xush kelibsiz!*\n\nSotuvchi-mijoz suhbatini yuboring, AI tahlil qiladi.\n\nFormat:\n*Sotuvchi:* [matn]\n*Mijoz:* [matn]\n\nYoki audio xabar yuboring 🎙️`);
        return;
      }

      // Parse conversation lines for analysis
      const lines = text.split('\n').filter(l => l.trim());
      const transcript = [];
      for (const line of lines) {
        const agentMatch = line.match(/^(sotuvchi|agent|менеджер):\s*(.+)/i);
        const custMatch = line.match(/^(mijoz|customer|клиент):\s*(.+)/i);
        if (agentMatch) transcript.push({ speaker: 'Agent', text: agentMatch[2] });
        else if (custMatch) transcript.push({ speaker: 'Customer', text: custMatch[2] });
      }

      if (transcript.length >= 2) {
        await sendWhatsAppMessage(from, '🤖 _AI tahlil boshlanmoqda..._');
        const result = await evaluateTranscriptWithLLM(transcript, 'Sotuvchi', 'Mijoz');
        const score = result.overallScore;
        const badge = result.flagged ? '🚨 SIFATSIZ' : score >= 8 ? '✅ AJOYIB' : score >= 6 ? '⚠️ O\'RTA' : '❌ PAST';
        const reply = `${badge} *AI TAHLIL NATIJASI*\n\n⭐ Ball: *${score}/10*\n📊 Salomlashish: ${result.greetingScriptScore}%\n🎯 E'tiroz hal qilish: ${result.objectionHandlingScore}%\n\n📝 *Xulosa:*\n${result.summary}\n\n💡 *Tavsiyalar:*\n${(result.coachingTips || result.recommendations || []).map(t => `• ${t}`).join('\n')}`;
        await sendWhatsAppMessage(from, reply);

        if (io) {
          const callLog = {
            id: `wa_${Date.now()}`, source: 'whatsapp',
            leadName: `WhatsApp +${from}`, sellerName: 'WhatsApp Sotuvchi',
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            durationSeconds: transcript.length * 15,
            transcript, aiEvaluation: result, flagged: result.flagged,
          };
          io.emit('new_call_analyzed', callLog);
          if (result.flagged) io.emit('flagged_call_alert', callLog);
        }
      } else {
        await sendWhatsAppMessage(from, "ℹ️ Suhbat formatini to'g'ri yuboring:\n*Sotuvchi:* ...\n*Mijoz:* ...");
      }
    }

    if (msgType === 'audio') {
      await sendWhatsAppMessage(from, '🎙️ Audio xabar qabul qilindi. Tez orada audio tahlil funksiyasi qo\'shiladi. Hozircha matn formatida yuboring.');
    }
  } catch (err) {
    console.error('WhatsApp update processing error:', err.message);
  }
}

// ── 3. Send WhatsApp Message ──────────────────────────────────────────────────
export async function sendWhatsAppMessage(to, text) {
  if (!WA_TOKEN || !WA_PHONE_NUMBER_ID) {
    console.log(`📱 [WhatsApp MOCK] To: ${to} | Msg: ${text.substring(0, 80)}...`);
    return;
  }
  try {
    await axios.post(WA_API, {
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body: text },
    }, { headers: { Authorization: `Bearer ${WA_TOKEN}`, 'Content-Type': 'application/json' } });
    console.log(`✅ WhatsApp message sent to +${to}`);
  } catch (err) {
    console.error('WhatsApp send failed:', err.response?.data || err.message);
  }
}

export { WA_VERIFY_TOKEN };
