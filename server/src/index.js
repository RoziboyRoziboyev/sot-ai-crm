import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';

import { router as facebookRouter } from './routes/facebookWebhooks.js';
import { router as integrationsRouter } from './routes/integrations.js';
import { router as authRouter } from './routes/auth.js';
import { errorHandler } from './middleware/errorHandler.js';
import { transcribeAudio, evaluateTranscriptWithLLM } from './services/aiPipeline.js';
import { sendTelegramCallAlert, handleTelegramUpdate, getRegisteredChats, getDefaultChatId } from './services/telegramBot.js';
import { verifyWhatsAppWebhook, processWhatsAppUpdate } from './services/whatsappService.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const upload = multer({ limits: { fileSize: 25 * 1024 * 1024 } }); // 25MB max

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const io = new SocketIOServer(server, {
  cors: { origin: [CLIENT_URL, 'http://localhost:5173', 'https://ai-sales-crm-five.vercel.app'], methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'] }
});

app.use(cors({ origin: [CLIENT_URL, 'http://localhost:5173', 'https://ai-sales-crm-five.vercel.app'], credentials: true }));
app.use(express.json({ limit: '25mb' }));

const PORT = process.env.PORT || 4000;

// Multi-Company (Multi-Tenant) State
let companies = [
  {
    id: 'comp_apex',
    name: 'Apex Tech LLC',
    slug: 'apex-tech',
    webhookSecret: 'sec_apex_987654',
    amoCrmSubdomain: 'apextech.amocrm.ru',
    createdAt: '2026-07-01 10:00'
  },
  {
    id: 'comp_softline',
    name: 'Softline Asia',
    slug: 'softline-asia',
    webhookSecret: 'sec_softline_123456',
    amoCrmSubdomain: 'softline.amocrm.ru',
    createdAt: '2026-07-10 14:30'
  }
];

let sellers = [
  { id: 'sel_1', companyId: 'comp_apex', name: 'Jasur Rahimov', phone: '+998 90 123 45 67', status: 'ONLINE', assignedLeadsCount: 14 },
  { id: 'sel_2', companyId: 'comp_apex', name: 'Malika Alimova', phone: '+998 93 987 65 43', status: 'ONLINE', assignedLeadsCount: 12 },
  { id: 'sel_3', companyId: 'comp_softline', name: 'Sardor Karimov', phone: '+998 97 555 12 34', status: 'BREAK', assignedLeadsCount: 9 },
];

let leads = [
  { id: 'lead_101', companyId: 'comp_apex', name: 'Otabek Turdiyev', company: 'Apex Tech LLC', phone: '+998 90 111 22 33', budget: 15000000, status: 'new', assignedSellerId: 'sel_1', createdAt: '2026-07-23 08:00' },
  { id: 'lead_102', companyId: 'comp_softline', name: 'Dilnoza Karimova', company: 'Softline Asia', phone: '+998 93 444 55 66', budget: 32000000, status: 'contacted', assignedSellerId: 'sel_3', createdAt: '2026-07-23 08:15' },
  { id: 'lead_103', companyId: 'comp_apex', name: 'Bobur Mirzayev', company: 'Evos Holding', phone: '+998 97 777 88 99', budget: 45000000, status: 'demo_scheduled', assignedSellerId: 'sel_1', createdAt: '2026-07-23 08:30' }
];

let calls = [];

// Auto-Assignment Logic for incoming Facebook Leads
app.locals.autoAssignLead = async (leadData) => {
  const targetCompanyId = leadData.companyId || companies[0].id;
  const companySellers = sellers.filter(s => s.companyId === targetCompanyId);
  const onlineSellers = companySellers.filter(s => s.status === 'ONLINE' || s.status === 'online');
  const targetSeller = onlineSellers.length > 0
    ? onlineSellers.sort((a, b) => a.assignedLeadsCount - b.assignedLeadsCount)[0]
    : (companySellers[0] || sellers[0]);

  if (targetSeller) targetSeller.assignedLeadsCount += 1;

  const createdLead = {
    id: `lead_${Date.now()}`,
    companyId: targetCompanyId,
    ...leadData,
    assignedSellerId: targetSeller ? targetSeller.id : null,
    createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
  };

  leads.unshift(createdLead);
  console.log(`🎯 Lead Auto-Assigned [Company ${targetCompanyId}]: "${createdLead.name}" -> Seller "${targetSeller?.name}"`);

  io.emit('new_lead_assigned', { lead: createdLead, seller: targetSeller, companyId: targetCompanyId });
  return createdLead;
};

// Mount Facebook Webhooks Router
app.use('/api/v1', facebookRouter);

// Mount Integrations Router (Bitrix24 + amoCRM push)
app.use('/api/v1/integrations', integrationsRouter);

// Mount Auth & Database Seed Router
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/db', authRouter);

// ── Telegram Bot Incoming Webhook ────────────────────────────────────────────
app.post('/api/v1/telegram/webhook', async (req, res) => {
  res.status(200).json({ ok: true }); // Respond immediately to Telegram
  try {
    await handleTelegramUpdate(req.body, io);
  } catch (err) {
    console.error('Telegram webhook error:', err.message);
  }
});

// Telegram status endpoint
app.get('/api/v1/telegram/status', (req, res) => {
  res.json({
    registeredChats: getRegisteredChats(),
    defaultChatId: getDefaultChatId(),
    botToken: process.env.TELEGRAM_BOT_TOKEN ? '✅ Set' : '❌ Not set',
  });
});

// ── WhatsApp Business API Webhooks ───────────────────────────────────────────
app.get('/api/v1/webhooks/whatsapp', verifyWhatsAppWebhook);

app.post('/api/v1/webhooks/whatsapp', async (req, res) => {
  res.status(200).send('EVENT_RECEIVED');
  try {
    await processWhatsAppUpdate(req.body, io);
  } catch (err) {
    console.error('WhatsApp webhook error:', err.message);
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date(), version: '2.4.0' });
});

// Company Management APIs
app.get('/api/v1/companies', (req, res) => {
  res.json(companies);
});

app.post('/api/v1/companies', (req, res) => {
  const { name, amoCrmSubdomain } = req.body;
  if (!name) return res.status(400).json({ error: 'Company name is required' });

  const newCompany = {
    id: `comp_${Date.now()}`,
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    webhookSecret: `sec_${Math.random().toString(36).substring(2, 10)}`,
    amoCrmSubdomain: amoCrmSubdomain || '',
    createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
  };

  companies.unshift(newCompany);
  io.emit('company_created', newCompany);
  res.status(201).json(newCompany);
});

// amoCRM Multi-Tenant Webhook Endpoint
app.post('/api/v1/integrations/amocrm/webhook/:secret?', (req, res) => {
  const secret = req.params.secret;
  const targetCompany = companies.find(c => c.webhookSecret === secret) || companies[0];

  console.log(`📥 amoCRM Webhook received for Company: ${targetCompany.name} (${targetCompany.id})`);
  console.log('Webhook Body:', JSON.stringify(req.body, null, 2));

  res.json({ success: true, companyId: targetCompany.id, message: `Webhook processed for ${targetCompany.name}` });
});

// Get State (Filtered by Company ID if provided)
app.get('/api/v1/state', (req, res) => {
  const companyId = req.headers['x-company-id'] || req.query.companyId;
  if (companyId) {
    return res.json({
      companies,
      sellers: sellers.filter(s => s.companyId === companyId),
      leads: leads.filter(l => l.companyId === companyId),
      calls: calls.filter(c => c.companyId === companyId)
    });
  }
  res.json({ companies, sellers, leads, calls });
});

// Get Sellers
app.get('/api/v1/sellers', (req, res) => {
  const companyId = req.headers['x-company-id'] || req.query.companyId;
  if (companyId) {
    return res.json(sellers.filter(s => s.companyId === companyId));
  }
  res.json(sellers);
});

// Get Leads
app.get('/api/v1/leads', (req, res) => {
  const companyId = req.headers['x-company-id'] || req.query.companyId;
  if (companyId) {
    return res.json(leads.filter(l => l.companyId === companyId));
  }
  res.json(leads);
});

// Update Lead Status
app.patch('/api/v1/leads/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const lead = leads.find(l => l.id === id);
  if (lead) {
    lead.status = status;
    io.emit('lead_status_updated', { leadId: id, status });
    return res.json({ success: true, lead });
  }
  res.status(404).json({ error: 'Lead not found' });
});

// Update Seller Shift Status
app.post('/api/v1/sellers/:id/shift', (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'ONLINE' | 'BREAK' | 'OFFLINE'

  const seller = sellers.find(s => s.id === id);
  if (seller) {
    seller.status = status;
    io.emit('seller_status_changed', { sellerId: id, status, seller });
    return res.json({ success: true, seller });
  }
  res.status(404).json({ error: 'Seller not found' });
});

// Process Call Audio & AI Scorecard Pipeline (Supports optional File Upload)
app.post('/api/v1/calls/analyze', upload.single('audio'), async (req, res) => {
  try {
    const { sellerId, leadId, leadName, sellerName, durationSeconds, language } = req.body;
    const audioBuffer = req.file ? req.file.buffer : null;

    // Run STT & LLM Evaluation
    const transcript = await transcribeAudio(audioBuffer, language || 'uz');
    const aiEvaluation = await evaluateTranscriptWithLLM(transcript, sellerName || 'Jasur Rahimov', leadName || 'Mijoz');

    const callLog = {
      id: `call_${Date.now()}`,
      leadName: leadName || 'Mijoz',
      sellerName: sellerName || 'Jasur Rahimov',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      durationSeconds: parseInt(durationSeconds || 45, 10),
      language: language || 'uz',
      flagged: aiEvaluation.flagged,
      transcript,
      aiEvaluation
    };

    calls.unshift(callLog);

    // Broadcast new call analysis to all connected clients
    io.emit('new_call_analyzed', callLog);
    if (callLog.flagged) io.emit('flagged_call_alert', callLog);

    // Auto-push to Bitrix24/amoCRM if configured
    try {
      const { default: axios } = await import('axios');
      await axios.post(`http://localhost:${PORT}/api/v1/integrations/bitrix24/push`, { callLog }).catch(() => {});
    } catch (_) {}

    // Auto-send Telegram alert
    try {
      await sendTelegramCallAlert(callLog);
    } catch (_) {}

    res.json(callLog);
  } catch (err) {
    console.error('Call analysis failed:', err);
    res.status(500).json({ error: 'Failed to analyze call' });
  }
});

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, '../../dist');

// Serve compiled React frontend statically
app.use(express.static(clientDistPath));

// Fallback route for React SPA routing
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
    return next();
  }
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

// Socket.io Connection
io.on('connection', (socket) => {
  console.log(`🔌 Client connected to Socket.io: ${socket.id}`);

  // Send current state on connection
  socket.emit('initial_state', { sellers, leads, calls });

  socket.on('disconnect', () => {
    console.log(`🔌 Client disconnected: ${socket.id}`);
  });
});

// Global Express Error Handler Middleware
app.use(errorHandler);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Smart Sales AI Backend Server running on port ${PORT}`);
  console.log(`🔗 Facebook Webhook Endpoint: http://localhost:${PORT}/api/v1/webhooks/facebook`);
});

