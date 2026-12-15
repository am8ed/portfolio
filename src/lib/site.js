// Facts and helpers shared by every view. One copy only.
export const CONTACT_EMAIL = 'amgd.sayed@gmail.com';
export const WHATSAPP_NUMBER = '201102033165';
export const WHATSAPP_TEXT = {
  en: 'Hi Amged, I want to build a web product and would like to know the steps and the cost.',
  ar: 'مهتم أعمل موقع أو منصة، عايز أعرف الخطوات والتكلفة'
};

// Production Formspree form. VITE_FORMSPREE_ENDPOINT overrides it (staging,
// or an empty value to fall back to the mail-app draft).
export const FORM_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xeakkdgk';

export const whatsappLink = (lang) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lang === 'ar' ? WHATSAPP_TEXT.ar : WHATSAPP_TEXT.en)}`;

// Umami loads deferred from index.html; every call is optional so a blocked
// analytics script can never break an interaction.
export const track = (name, data) => {
  if (typeof window === 'undefined') return;
  try {
    window.umami?.track(name, data);
  } catch {
    /* analytics must never throw into the UI */
  }
};
