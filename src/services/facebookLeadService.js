/**
 * Facebook Lead Ads / Meta Graph API Webhook Service & Field Mapping
 */

export const MOCK_FB_PAGES = [
  {
    id: "fb_page_101",
    name: "Smart CRM Official Page",
    category: "Software Company",
    formsCount: 3,
    activeLeadsToday: 14,
    status: "connected", // 'connected' | 'disconnected'
    accessToken: "EAABz...meta_access_token_valid"
  }
];

export const MOCK_FB_FORMS = [
  {
    id: "form_501",
    name: "Enterprise CRM Consultation Form (FB Lead Ad #1)",
    createdDate: "2026-07-01",
    totalSubmissions: 142,
    fieldMapping: {
      full_name: "name",
      phone_number: "phone",
      company_name: "company",
      budget_range: "value"
    }
  },
  {
    id: "form_502",
    name: "AI Speech Scorecard Demo Request (FB Instant Form)",
    createdDate: "2026-07-15",
    totalSubmissions: 89,
    fieldMapping: {
      full_name: "name",
      phone_number: "phone",
      company_name: "company"
    }
  }
];

/**
 * Simulates receiving a real Meta Graph API Webhook event:
 * POST /webhooks/facebook
 */
export const simulateFacebookWebhookLead = ({
  formId = "form_501",
  fullName = "Shohruh Rahmonov",
  phone = "+998 90 777 88 99",
  company = "Meta Campaign Lead LLC",
  budgetEstimate = 20000000
}) => {
  const leadId = `lead_fb_${Date.now()}`;
  
  return {
    id: leadId,
    name: fullName,
    company: company,
    phone: phone,
    status: "new", // auto new
    source: "Facebook Lead Ads",
    facebookDetails: {
      formId,
      formName: formId === "form_501" ? "Enterprise CRM Form" : "AI Scorecard Form",
      adSetId: "adset_meta_902",
      campaignName: "FB_Targeting_Sales_Managers_UZ",
      receivedAt: new Date().toISOString()
    },
    createdAt: new Date().toISOString(),
    productName: "Facebook Lead Ads Lead (Auto Ingested)",
    value: budgetEstimate,
    notes: "Mijoz Facebook Lead Ads formasini to'ldirdi. Tizim tomonidan avtomatik qabul qilindi.",
    lastCallDate: null
  };
};
