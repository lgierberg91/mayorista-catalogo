// Solo URL y clave pública publishable/anon. Nunca incluir service_role.
window.CATALOG_CONFIG = {
  url: 'https://ixzzbgbdaxpdphatnkxj.supabase.co',
  publicKey: 'sb_publishable_90pRTVfjrpmlKxg1KGukjg_LEkdYI0_',
  // WhatsApp que recibe consultas y pedidos (formato internacional, sin +).
  whatsappNumber: '5491158975896',
  // URL de la Web App de Google Apps Script que guarda los mails del pop-up en Google Sheets
  // (ver integrations/newsletter-google-sheets.gs). Vacío = todavía sin conectar.
  newsletterEndpoint: ''
};
