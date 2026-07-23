import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';

import { router as facebookRouter } from './routes/facebookWebhooks.js';
import { transcribeAudio, evaluateTranscriptWithLLM } from './services/aiPipeline.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const upload = multer({ limits: { fileSize: 25 * 1024 * 1024 } }); // 25MB max

const io = new SocketIOServer(server, {
  cors: { origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] }
});

app.use(cors());
app.use(express.json({ limit: '25mb' }));

const PORT = process.env.PORT || 4000;

// In-Memory Production State fallback (synced with PostgreSQL/Redis)
let sellers = [
  { id: 'sel_1', name: 'Jasur Rahimov', phone: '+998 90 123 45 67', status: 'ONLINE', assignedLeadsCount: 14 },
  { id: 'sel_2', name: 'Malika Alimova', phone: '+998 93 987 65 43', status: 'ONLINE', assignedLeadsCount: 12 },
  { id: 'sel_3', name: 'Sardor Karimov', phone: '+998 97 555 12 34', status: 'BREAK', assignedLeadsCount: 9 },
];

let leads = [
  { id: 'lead_101', name: 'Otabek Turdiyev', company: 'Apex Tech LLC', phone: '+998 90 111 22 33', budget: 15000000, status: 'new', assignedSellerId: 'sel_1', createdAt: '2026-07-23 08:00' },
  { id: 'lead_102', name: 'Dilnoza Karimova', company: 'Softline Asia', phone: '+998 93 444 55 66', budget: 32000000, status: 'contacted', assignedSellerId: 'sel_2', createdAt: '2026-07-23 08:15' },
  { id: 'lead_103', name: 'Bobur Mirzayev', company: 'Evos Holding', phone: '+998 97 777 88 99', budget: 45000000, status: 'demo_scheduled', assignedSellerId: 'sel_1', createdAt: '2026-07-23 08:30' }
];

let calls = [];

// Auto-Assignment Logic for incoming Facebook Leads
app.locals.autoAssignLead = async (leadData) => {
  // Find online seller with lowest workload
  const onlineSellers = sellers.filter(s => s.status === 'ONLINE' || s.status === 'online');
  const targetSeller = onlineSellers.length > 0
    ? onlineSellers.sort((a, b) => a.assignedLeadsCount - b.assignedLeadsCount)[0]
    : sellers[0];

  targetSeller.assignedLeadsCount += 1;

  const createdLead = {
    id: `lead_${Date.now()}`,
    ...leadData,
    assignedSellerId: targetSeller.id,
    createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
  };

  leads.unshift(createdLead);

  console.log(`🎯 Lead Auto-Assigned: "${createdLead.name}" -> Seller "${targetSeller.name}"`);

  // Broadcast real-time Socket.io event to connected Seller Mobile PWA / Admin Dashboard
  io.emit('new_lead_assigned', {
    lead: createdLead,
    seller: targetSeller
  });

  return createdLead;
};

// Mount Facebook Webhooks Router
app.use('/api/v1', facebookRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date(), version: '2.4.0' });
});

// Get Initial State
app.get('/api/v1/state', (req, res) => {
  res.json({ sellers, leads, calls });
});

// Get Sellers
app.get('/api/v1/sellers', (req, res) => {
  res.json(sellers);
});

// Get Leads
app.get('/api/v1/leads', (req, res) => {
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

    // Broadcast new call analysis to all connected clients (Admin Dashboard & Mobile)
    io.emit('new_call_analyzed', callLog);

    if (callLog.flagged) {
      io.emit('flagged_call_alert', callLog);
    }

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

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Smart Sales AI Backend Server running on port ${PORT}`);
  console.log(`🔗 Facebook Webhook Endpoint: http://localhost:${PORT}/api/v1/webhooks/facebook`);
});

