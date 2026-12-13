import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { Language } from '../data/portfolioData';
import { StarburstIcon } from './StarburstIcon';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const isFr = lang === 'fr';
  const [copied, setCopied] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<'pro' | 'influence'>('pro');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeEmail =
    inquiryType === 'influence' ? 'charlotte.nnt@gmail.com' : 'charlotte.nonet@efap.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(activeEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${activeEmail}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative flex-1 flex items-center justify-center py-20 md:py-28 px-6 bg-light-surface-container-high grain-overlay"
    >
      <div className="relative bg-dusty-pink text-chocolate max-w-2xl w-full pt-14 pb-0 px-6 sm:px-8 md:px-14 border border-chocolate/20 shadow-sm">
        {/* Chrome Star Metallic Pin */}
        <div
          className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-off-white via-chrome-silver to-[#9FA4AE] border border-chocolate/35 shadow-sm flex items-center justify-center"
          aria-hidden="true"
        >
          <StarburstIcon className="w-5 h-5 text-chocolate" />
        </div>

        <div className="flex flex-col gap-4 pb-12">
          <span className="font-label text-label-sm uppercase text-chocolate">
            {isFr
              ? 'Disponible Avril ou Juillet 2027 • Stage 6 Mois'
              : 'Available April or July 2027 • 6-Month Internship'}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-chocolate text-balance">
            {isFr ? 'UN PROJET EN TÊTE ?' : 'HAVE A PROJECT IN MIND?'}
          </h1>
          <p className="font-body text-body-lg text-chocolate max-w-prose">
            {isFr
              ? 'Créons ensemble un projet créatif et porteur de sens.'
              : "Let's create something meaningful together."}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen((prev) => !prev);
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-2 font-label text-label-lg uppercase text-chocolate border-b border-chocolate pb-1 hover:opacity-70 transition-opacity duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{isFr ? 'ENGAGER LA CONVERSATION' : 'START A CONVERSATION'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate/80 hover:text-chocolate transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFr ? 'Email copié' : 'Email copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFr ? "Copier l'email" : 'Copy email'}</span>
                </>
              )}
            </button>
          </div>

          {drawerOpen && (
            <div className="mt-4 bg-off-white border border-chocolate/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-label text-label-sm uppercase text-chocolate">
                  {isFr
                    ? 'Contact Direct — Beauté, Mode & Digital'
                    : 'Direct Inquiry — Beauty, Fashion & Digital'}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={isFr ? 'Fermer le formulaire' : 'Close inquiry form'}
                  className="p-1 text-chocolate hover:opacity-70 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="flex flex-col gap-3 py-3">
                  <p className="font-headline text-headline-sm text-chocolate">
                    {isFr
                      ? `Merci${senderName ? `, ${senderName}` : ''}.`
                      : `Thank you${senderName ? `, ${senderName}` : ''}.`}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {isFr
                      ? `Votre message est prêt. Ouvrez votre messagerie pour l’envoyer directement à ${activeEmail}.`
                      : `Your note is ready. Open your mail client to send it directly to ${activeEmail}.`}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={`mailto:${activeEmail}?subject=${encodeURIComponent(
                        `${
                          inquiryType === 'influence' ? 'Influence Inquiry' : 'Portfolio Inquiry'
                        } from ${senderName || 'Visitor'}`
                      )}&body=${encodeURIComponent(
                        `${messageText}\n\nReply to: ${senderEmail}`
                      )}`}
                      className="inline-flex items-center gap-2 bg-chocolate text-off-white px-4 py-2 font-label text-label-sm uppercase hover:opacity-90 transition-opacity"
                    >
                      {isFr ? 'Ouvrir la messagerie' : 'Open Mail Client'}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessageText('');
                      }}
                      className="font-label text-label-sm uppercase text-chocolate underline cursor-pointer"
                    >
                      {isFr ? 'Modifier le message' : 'Edit message'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setInquiryType('pro')}
                      className={`px-3 py-1.5 font-label text-[10px] uppercase border text-center transition-colors cursor-pointer ${
                        inquiryType === 'pro'
                          ? 'bg-chocolate text-off-white border-chocolate'
                          : 'bg-light-surface-container-lowest text-chocolate border-light-outline-variant hover:border-chocolate'
                      }`}
                    >
                      {isFr ? 'Stage & Pro' : 'Internship & Pro'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType('influence')}
                      className={`px-3 py-1.5 font-label text-[10px] uppercase border text-center transition-colors cursor-pointer ${
                        inquiryType === 'influence'
                          ? 'bg-chocolate text-off-white border-chocolate'
                          : 'bg-light-surface-container-lowest text-chocolate border-light-outline-variant hover:border-chocolate'
                      }`}
                    >
                      {isFr ? 'Influence & Collabs' : 'Influence & Collabs'}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={isFr ? 'Votre nom' : 'Your name'}
                      aria-label={isFr ? 'Votre nom' : 'Your name'}
                      className="bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:border-chocolate"
                    />
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={isFr ? 'Votre email' : 'Your email'}
                      aria-label={isFr ? 'Votre email' : 'Your email'}
                      className="bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:border-chocolate"
                    />
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={
                      isFr
                        ? 'Parlez-moi de votre équipe, opportunité de stage ou projet créatif...'
                        : 'Share a few words about your team, internship opportunity, or creative project...'
                    }
                    aria-label="Message"
                    className="bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:border-chocolate"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-chocolate text-off-white px-5 py-2 font-label text-label-sm uppercase hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      {isFr ? 'Préparer le message' : 'Prepare Message'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Torn/Dashed Editorial Bottom Contact Strips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-dashed border-chocolate/40">
          <a
            href="mailto:charlotte.nonet@efap.com"
            className="py-4 px-4 border-b sm:border-r border-dashed border-chocolate/40 hover:bg-off-white/40 transition-colors duration-200 text-center"
          >
            <span className="font-label text-[10px] uppercase text-chocolate/70 block mb-0.5">
              {isFr ? 'Stage & Recrutement' : 'Internship & Pro'}
            </span>
            <span className="font-body text-body-sm text-chocolate block">
              charlotte.nonet@efap.com
            </span>
          </a>
          <a
            href="mailto:charlotte.nnt@gmail.com"
            className="py-4 px-4 border-b border-dashed border-chocolate/40 hover:bg-off-white/40 transition-colors duration-200 text-center"
          >
            <span className="font-label text-[10px] uppercase text-chocolate/70 block mb-0.5">
              {isFr ? 'Influence & Collaborations' : 'Influence & Collaborations'}
            </span>
            <span className="font-body text-body-sm text-chocolate block">
              charlotte.nnt@gmail.com
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/charlotte-nonet"
            target="_blank"
            rel="noopener noreferrer"
            className="py-4 px-4 border-b sm:border-b-0 sm:border-r border-dashed border-chocolate/40 hover:bg-off-white/40 transition-colors duration-200 text-center"
          >
            <span className="font-body text-body-sm text-chocolate block">
              linkedin.com/in/charlotte-nonet
            </span>
          </a>
          <div className="py-4 px-4 text-center">
            <span className="font-body text-body-sm text-chocolate block">
              Paris, FRANCE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
