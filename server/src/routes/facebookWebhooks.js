import express from 'express';
import axios from 'axios';

export const router = express.Router();

const VERIFY_TOKEN = process.env.FB_VERIFY_TOKEN || 'smart_crm_fb_verify_token_2026';
const PAGE_ACCESS_TOKEN = process.env.FB_PAGE_ACCESS_TOKEN || 'EAABz...meta_access_token';

/**
 * 1. Meta Webhook Verification Challenge (GET)
 * Meta for Developers checks this endpoint when subscribing to 'leadgen' events.
 */
router.get('/webhooks/facebook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('✅ Facebook Webhook Verified successfully!');
    return res.status(200).send(challenge);
  } else {
    console.error('❌ Facebook Webhook verification failed: Token mismatch');
    return res.sendStatus(403);
  }
});

/**
 * 2. Meta Webhook Leadgen Event Notification (POST)
 * Receives real-time lead submissions from Facebook Lead Ads.
 */
router.post('/webhooks/facebook', async (req, res) => {
  try {
    const body = req.body;

    if (body.object === 'page') {
      for (const entry of body.entry) {
        for (const change of entry.changes) {
          if (change.field === 'leadgen') {
            const leadgenId = change.value.leadgen_id;
            const formId = change.value.form_id;
            const pageId = change.value.page_id;

            console.log(`📥 Incoming FB Lead Ad notification: LeadgenID=${leadgenId}, FormID=${formId}`);

            // Fetch full lead payload from Meta Graph API
            try {
              const fbResponse = await axios.get(
                `https://graph.facebook.com/v19.0/${leadgenId}`,
                { params: { access_token: PAGE_ACCESS_TOKEN } }
              );

              const leadData = fbResponse.data;
              console.log('Parsed Facebook Lead Payload:', leadData);

              // Extract field values
              let name = 'Meta Customer';
              let phone = '+998 90 000 00 00';
              let company = 'Facebook Campaign Lead';

              if (leadData.field_data) {
                leadData.field_data.forEach(field => {
                  if (field.name === 'full_name' || field.name === 'name') name = field.values[0];
                  if (field.name === 'phone_number' || field.name === 'phone') phone = field.values[0];
                  if (field.name === 'company_name' || field.name === 'company') company = field.values[0];
                });
              }

              // Pass lead to auto-assignment engine
              if (req.app.locals.autoAssignLead) {
                await req.app.locals.autoAssignLead({
                  name,
                  phone,
                  company,
                  source: 'Facebook Lead Ads',
                  facebookDetails: { leadgenId, formId, pageId }
                });
              }

            } catch (apiErr) {
              console.error('Error fetching lead from Meta Graph API:', apiErr.message);
            }
          }
        }
      }

      return res.status(200).send('EVENT_RECEIVED');
    }

    res.sendStatus(404);
  } catch (error) {
    console.error('Error handling FB Webhook POST:', error);
    res.status(500).send('Internal Error');
  }
});
