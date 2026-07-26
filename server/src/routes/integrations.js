import { Router } from 'express';
import axios from 'axios';

export const router = Router();

// In-memory integration config store (use DB in production)
let integrationConfig = {
  bitrix24: { webhookUrl: '', enabled: false },
  amocrm: { subdomain: '', apiToken: '', enabled: false },
};

// ── GET current integration config ────────────────────────────────────────────
router.get('/config', (req, res) => {
  res.json({
    bitrix24: { webhookUrl: integrationConfig.bitrix24.webhookUrl, enabled: integrationConfig.bitrix24.enabled },
    amocrm: { subdomain: integrationConfig.amocrm.subdomain, enabled: integrationConfig.amocrm.enabled },
  });
});

// ── SAVE integration config ────────────────────────────────────────────────────
router.post('/config', (req, res) => {
  const { bitrix24, amocrm } = req.body;
  if (bitrix24) Object.assign(integrationConfig.bitrix24, bitrix24);
  if (amocrm) Object.assign(integrationConfig.amocrm, amocrm);
  console.log('🔧 Integration config updated:', JSON.stringify(integrationConfig, null, 2));
  res.json({ success: true, config: { bitrix24: { ...integrationConfig.bitrix24, webhookUrl: integrationConfig.bitrix24.webhookUrl }, amocrm: { subdomain: integrationConfig.amocrm.subdomain, enabled: integrationConfig.amocrm.enabled } } });
});

// ── PUSH to Bitrix24: Create Activity / Comment on Deal ───────────────────────
router.post('/bitrix24/push', async (req, res) => {
  const { callLog } = req.body;
  const { webhookUrl, enabled } = integrationConfig.bitrix24;

  if (!enabled || !webhookUrl) {
    return res.json({ success: false, message: 'Bitrix24 integration not configured or disabled.' });
  }

  try {
    const score = callLog?.aiEvaluation?.overallScore || 0;
    const summary = callLog?.aiEvaluation?.summary || '';
    const tips = (callLog?.aiEvaluation?.recommendations || []).join('\n');
    const objections = (callLog?.aiEvaluation?.objections || []).join(', ');

    const comment = `🤖 SOT AI CRM Tahlili\n\nSotuvchi: ${callLog.sellerName}\nMijoz: ${callLog.leadName}\nBall: ${score}/10\n\n📝 Xulosa:\n${summary}\n\n❌ E'tirozlar: ${objections || 'Aniqlanmadi'}\n\n💡 Tavsiyalar:\n${tips}`;

    // Bitrix24 REST API via Incoming Webhook
    const url = webhookUrl.endsWith('/') ? `${webhookUrl}crm.activity.add` : `${webhookUrl}/crm.activity.add`;
    await axios.post(url, {
      fields: {
        OWNER_TYPE_ID: 2, // CRM_DEAL
        SUBJECT: `SOT AI Call Analysis — ${callLog.sellerName} (${score}/10)`,
        DESCRIPTION: comment,
        DESCRIPTION_TYPE: 1,
        TYPE_ID: 6, // Call
        DIRECTION: 2,
        COMPLETED: 'Y',
        RESPONSIBLE_ID: 1,
      },
    });

    console.log(`✅ Bitrix24 activity created for call ${callLog.id}`);
    res.json({ success: true, message: 'Bitrix24 ga muvaffaqiyatli yuborildi.' });
  } catch (err) {
    console.error('Bitrix24 push failed:', err.response?.data || err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── TEST Bitrix24 Connection ──────────────────────────────────────────────────
router.post('/bitrix24/test', async (req, res) => {
  const { webhookUrl } = req.body;
  if (!webhookUrl) return res.status(400).json({ success: false, error: 'webhookUrl required' });
  try {
    const url = webhookUrl.endsWith('/') ? `${webhookUrl}profile` : `${webhookUrl}/profile`;
    const response = await axios.get(url, { timeout: 5000 });
    const userName = response.data?.result?.NAME || 'Unknown';
    res.json({ success: true, message: `✅ Bitrix24 ulanish muvaffaqiyatli! Foydalanuvchi: ${userName}` });
  } catch (err) {
    res.status(400).json({ success: false, error: `❌ Bitrix24 ulanmadi: ${err.message}` });
  }
});

// ── PUSH to amoCRM: Add Note to Deal ─────────────────────────────────────────
router.post('/amocrm/push', async (req, res) => {
  const { callLog, dealId } = req.body;
  const { subdomain, apiToken, enabled } = integrationConfig.amocrm;

  if (!enabled || !subdomain || !apiToken) {
    return res.json({ success: false, message: 'amoCRM integration not configured or disabled.' });
  }

  try {
    const score = callLog?.aiEvaluation?.overallScore || 0;
    const summary = callLog?.aiEvaluation?.summary || '';
    const tips = (callLog?.aiEvaluation?.recommendations || []).join('\n');

    const noteText = `🤖 SOT AI CRM — Ball: ${score}/10\n\n${summary}\n\nTavsiyalar:\n${tips}`;

    await axios.post(
      `https://${subdomain}.amocrm.ru/api/v4/leads/notes`,
      [{ entity_id: dealId || 1, note_type: 'common', params: { text: noteText } }],
      { headers: { Authorization: `Bearer ${apiToken}`, 'Content-Type': 'application/json' } }
    );

    console.log(`✅ amoCRM note added for call ${callLog.id}`);
    res.json({ success: true, message: 'amoCRM ga muvaffaqiyatli yuborildi.' });
  } catch (err) {
    console.error('amoCRM push failed:', err.response?.data || err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── TEST amoCRM Connection ────────────────────────────────────────────────────
router.post('/amocrm/test', async (req, res) => {
  const { subdomain, apiToken } = req.body;
  if (!subdomain || !apiToken) return res.status(400).json({ success: false, error: 'subdomain and apiToken required' });
  try {
    const response = await axios.get(
      `https://${subdomain}.amocrm.ru/api/v4/account`,
      { headers: { Authorization: `Bearer ${apiToken}` }, timeout: 5000 }
    );
    const name = response.data?.name || subdomain;
    res.json({ success: true, message: `✅ amoCRM ulanish muvaffaqiyatli! Akkaunt: ${name}` });
  } catch (err) {
    res.status(400).json({ success: false, error: `❌ amoCRM ulanmadi: ${err.message}` });
  }
});
