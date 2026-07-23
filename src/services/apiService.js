import { io } from 'socket.io-client';

export const API_BASE_URL = '';

// Initialize Socket.io connection using current host (proxied via Vite)
export const socket = io({
  transports: ['websocket', 'polling'],
  autoConnect: true,
  reconnectionAttempts: 10
});

socket.on('connect', () => {
  console.log('⚡ Connected to Smart CRM Real-time WebSocket Server:', socket.id);
});

socket.on('connect_error', (err) => {
  console.warn('WebSocket connection error:', err.message);
});

/**
 * Fetch Initial Application State (Sellers, Leads, Calls)
 */
export async function fetchInitialState() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/state`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Failed to fetch backend state, using local fallback:', err.message);
    return null;
  }
}

/**
 * Update Seller Shift Status
 */
export async function updateSellerShiftStatus(sellerId, status) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/sellers/${sellerId}/shift`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return await res.json();
  } catch (err) {
    console.warn('Failed to sync shift status with backend:', err.message);
    return { success: false };
  }
}

/**
 * Update Lead Pipeline Status
 */
export async function updateLeadStatus(leadId, status) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/leads/${leadId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return await res.json();
  } catch (err) {
    console.warn('Failed to update lead status:', err.message);
    return { success: false };
  }
}

/**
 * Upload Audio Recording Blob & Trigger AI STT / LLM Evaluation
 */
export async function uploadAndAnalyzeCallAudio({ audioBlob, sellerId, sellerName, leadId, leadName, durationSeconds, language = 'uz' }) {
  try {
    const formData = new FormData();
    if (audioBlob) {
      formData.append('audio', audioBlob, `call_${Date.now()}.webm`);
    }
    formData.append('sellerId', sellerId || '');
    formData.append('sellerName', sellerName || 'Jasur Rahimov');
    formData.append('leadId', leadId || '');
    formData.append('leadName', leadName || 'Mijoz');
    formData.append('durationSeconds', durationSeconds || 45);
    formData.append('language', language);

    const res = await fetch(`${API_BASE_URL}/api/v1/calls/analyze`, {
      method: 'POST',
      body: formData
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Call audio upload failed:', err.message);
    return null;
  }
}

/**
 * Simulate Facebook Webhook Lead Submission
 */
export async function sendFacebookWebhookLead(leadData) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/webhooks/facebook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        object: 'page',
        entry: [{
          changes: [{
            field: 'leadgen',
            value: leadData
          }]
        }]
      })
    });
    return await res.json();
  } catch (err) {
    console.warn('Webhook lead submission error:', err.message);
    return null;
  }
}
