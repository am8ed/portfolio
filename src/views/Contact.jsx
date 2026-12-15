import React, { useState } from 'react';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { GithubIcon } from '../components/icons.jsx';
import { CONTACT_EMAIL, FORM_ENDPOINT, track, whatsappLink } from '../lib/site.js';

export default function Contact({ lang }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', company: '' });
  const [formError, setFormError] = useState('');
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | sent | error
  const [draftLink, setDraftLink] = useState('');

  const buildMailto = (d) => {
    const subject = d.subject || 'Project inquiry from am8ed.site';
    const body = `${d.message}\n\n—\n${d.name}\n${d.email}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    // Keep the browser's own constraint checks (required + type=email) but own
    // the messaging: noValidate stops the native bubble, checkValidity still
    // reports what is wrong, and the copy stays bilingual.
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      setFormError(lang === 'en' ? 'Add your name, your email and a line about the project first.' : 'اكتب اسمك وبريدك وسطر عن المشروع الأول.');
      setFormStatus('error');
      return;
    }

    // Honeypot: bots fill every field, people never see this one.
    if (formData.company) return;

    if (!FORM_ENDPOINT) {
      const link = buildMailto(formData);
      setDraftLink(link);
      setFormStatus('idle');
      window.location.href = link;
      return;
    }

    setFormStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Project inquiry from am8ed.site',
          message: formData.message,
          _subject: `am8ed.site — ${formData.subject || 'project inquiry'}`
        })
      });

      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);

      setFormStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '', company: '' });
      track('contact-submit', { language: lang });
    } catch {
      setFormStatus('error');
      setDraftLink(buildMailto(formData));
      setFormError(lang === 'en'
        ? 'The form could not send. Use the email draft or WhatsApp below — both reach me directly.'
        : 'الفورم ماقدرش يبعت. استخدم مسودة البريد أو الواتساب تحت — الاتنين بيوصلوني على طول.');
    }
  };

  return (
  <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
  <div className="text-center space-y-4 max-w-2xl mx-auto">
    <h1 className="text-4xl sm:text-5xl font-extrabold">{lang === 'en' ? 'Get In Touch' : 'تواصل مع أمجد سيد'}</h1>
    <p className="text-base text-body">
      {lang === 'en'
        ? 'Have a web development, cloud infrastructure, or digital marketing project? Reach out directly.'
        : 'هل لديك مشروع برمجي، استشارة خوادم سحابية، أو تسويق رقمي؟ تواصل معي مباشرة.'}
    </p>
  </div>

  <div className={`p-8 sm:p-12 rounded-3xl border space-y-6 panel`}>
    <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Full Name' : 'الاسم الكامل'}</label>
          <input
            type="text"
            required
            id="contact-name"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Amged Sayed"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}</label>
          <input
            type="email"
            required
            id="contact-email"
            name="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@company.com"
            className="field"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Subject' : 'الموضوع'}</label>
        <input
          type="text"
          id="contact-subject"
            name="subject"
            value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="Web Development Project Inquiry"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold text-muted mb-1.5">{lang === 'en' ? 'Message' : 'الرسالة'}</label>
        <textarea
          rows={4}
          required
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about your project goals..."
          className="field"
        />
      </div>

      {/* Honeypot: invisible to people, filled in by bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={formStatus === 'sending'}
        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Send className="w-4 h-4" />
        <span>
          {formStatus === 'sending'
            ? (lang === 'en' ? 'Sending…' : 'بيتبعت…')
            : FORM_ENDPOINT
              ? (lang === 'en' ? 'Send message' : 'ابعت الرسالة')
              : (lang === 'en' ? 'Open email draft' : 'افتح مسودة البريد')}
        </span>
      </button>
    </form>

    <div role="status" aria-live="polite">
      {formStatus === 'sent' && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-sm space-y-1">
          <p className="font-bold text-strong">{lang === 'en' ? 'Message sent.' : 'رسالتك اتبعتت.'}</p>
          <p className="text-body">
            {lang === 'en'
              ? 'I reply from amgd.sayed@gmail.com — check that inbox (and spam, the first time).'
              : 'هرد عليك من amgd.sayed@gmail.com — بص في الإنبوكس (وفي السبام أول مرة).'}
          </p>
        </div>
      )}

      {formStatus === 'error' && formError && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-sm space-y-2">
          <p className="font-bold c-red">{formError}</p>
          {draftLink && (
            <a href={draftLink} className="link font-bold">{CONTACT_EMAIL}</a>
          )}
        </div>
      )}
    </div>

    <p className="text-xs text-muted">
      {lang === 'en'
        ? 'Your name, email and message go to my inbox (via Formspree) and nowhere else: no newsletter, no sharing.'
        : 'اسمك وبريدك ورسالتك بيروحوا لإنبوكسي (عن طريق Formspree) وبس: مفيش قوائم بريدية ولا مشاركة.'}
    </p>
  </div>

  <div className={`p-6 sm:p-8 rounded-3xl border text-center space-y-4 panel-emerald`}>
    <h2 className={`text-lg font-bold text-strong`}>
      {lang === 'en' ? 'Faster: message me on WhatsApp' : 'أسرع: كلمني على واتساب'}
    </h2>
    <p className={`text-sm text-body`}>
      {lang === 'en'
        ? 'WhatsApp reaches me directly and gets the fastest reply. The form above also lands in my inbox.'
        : 'الواتساب بيوصلني على طول وردّه أسرع. الفورم اللي فوق كمان بيوصل لإنبوكسي.'}
    </p>
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noreferrer"
      onClick={() => track('whatsapp-click', { placement: 'contact', language: lang })}
      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl btn-whatsapp font-bold transition shadow-xl shadow-emerald-900/20"
    >
      <MessageSquare className="w-5 h-5" />
      <span>{lang === 'en' ? 'WhatsApp +20 11 02033165' : 'واتساب +20 11 02033165'}</span>
    </a>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
    <a href="mailto:amgd.sayed@gmail.com" className={`p-6 rounded-2xl border transition mini-card`}>
      <Mail className="w-6 h-6 text-blue-500 mx-auto mb-2" />
      <span className="text-xs font-bold block text-muted">Email</span>
      <span className={`text-sm font-bold text-strong`}>amgd.sayed@gmail.com</span>
    </a>

    <a href="https://github.com/am8ed" target="_blank" rel="noreferrer" className={`p-6 rounded-2xl border transition mini-card`}>
      <GithubIcon className="w-6 h-6 text-blue-500 mx-auto mb-2" />
      <span className="text-xs font-bold block text-muted">GitHub</span>
      <span className={`text-sm font-bold text-strong`}>github.com/am8ed</span>
    </a>
  </div>
  </div>
  );
}
