import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe2,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import GlassCard from './GlassCard';
import { PROFILE } from '../data/portfolioData';

const INQUIRY_TOPICS = [
  'Operations & Supply Chain',
  'AI Automation & Vibe Coding',
  'Procurement & ERP Systems',
  'Marketing & Web Systems',
];

/**
 * Architectural contact portal with instant clipboard actions and an interactive
 * brief composer preparing a structured Email or WhatsApp inquiry.
 */
export default function ContactGlassPortal() {
  const [copiedField, setCopiedField] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Fallback ignored in restricted frames
    }
  };

  const composedText = `Hi Syed Abdul Raqeeb,\n\nI'm ${senderName || 'a visitor from your portfolio'} reaching out regarding: ${topic}.\n\n${
    message || 'Would love to connect and collaborate.'
  }`;

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry — ${topic}`
  )}&body=${encodeURIComponent(composedText)}`;

  const whatsappHref = `${PROFILE.contact.uaeWhatsapp}?text=${encodeURIComponent(composedText)}`;

  return (
    <section id="connect" className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6">
      <GlassCard strong prismBeam className="p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <div className="lg:col-span-6">
            <span className="neu-chip text-accent inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em]">
              Let&apos;s Build Together
            </span>
            <h2 className="text-ink mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Initiate <span className="text-prism">Collaboration</span>
            </h2>
            <p className="text-ink-secondary mt-3 max-w-lg text-sm leading-relaxed sm:text-base">
              Based in Dubai, UAE (Open to GCC Relocation · Active UAE Visa &amp; Driving License)
              for industrial supply chain operations, procurement systems, AI workflows, and custom web engineering.
            </p>

            <div className="mt-7 space-y-3">
              <div className="neu-inset-sm flex items-center justify-between rounded-2xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <Mail className="text-accent h-4 w-4" />
                  <div>
                    <div className="text-ink-muted font-mono text-[10px] uppercase">Direct Email</div>
                    <div className="text-ink text-sm font-semibold">{PROFILE.contact.email}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.contact.email)}
                  className="neu-chip text-ink inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px]"
                >
                  {copiedField === 'email' ? (
                    <Check className="text-accent h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="neu-inset-sm flex items-center justify-between rounded-2xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <Phone className="text-accent h-4 w-4" />
                  <div>
                    <div className="text-ink-muted font-mono text-[10px] uppercase">UAE Mobile &amp; WhatsApp</div>
                    <div className="text-ink text-sm font-semibold">{PROFILE.contact.uaePhone}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('uae', PROFILE.contact.uaePhone)}
                  aria-label="Copy UAE Mobile"
                  className="neu-chip text-ink inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px]"
                >
                  {copiedField === 'uae' ? (
                    <Check className="text-accent h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedField === 'uae' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-chip text-ink inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Linkedin className="text-accent h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-chip text-ink inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Github className="text-accent h-4 w-4" />
                <span>GitHub · RaqeebSyedCR7</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.contact.companySite}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-chip text-ink inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Globe2 className="text-accent h-4 w-4" />
                <span>RAIZ HORIZON</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Brief Composer Column */}
          <div className="neu-panel rounded-3xl p-5 sm:p-6 lg:col-span-6">
            <h3 className="text-ink font-display text-lg font-bold">Interactive Brief Composer</h3>
            <p className="text-ink-muted mt-1 text-xs">
              Select a focus area and launch a pre-filled Email or UAE WhatsApp message.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {INQUIRY_TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    topic === item
                      ? 'btn-accent font-semibold'
                      : 'neu-chip text-ink-secondary hover:text-ink'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your Name / Company"
                className="neu-inset-sm text-ink w-full rounded-2xl px-4 py-3 text-sm placeholder:text-[var(--ink-muted)] placeholder:opacity-80 outline-none focus:ring-1 focus:ring-[var(--accent)]"
              />
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your role, supply chain ops, AI workflow, or website idea..."
                className="neu-inset-sm text-ink w-full resize-none rounded-2xl px-4 py-3 text-sm placeholder:text-[var(--ink-muted)] placeholder:opacity-80 outline-none focus:ring-1 focus:ring-[var(--accent)]"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="btn-accent inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
              >
                <Send className="h-4 w-4" />
                <span>Send via Email</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-chip text-ink inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
              >
                <MessageCircle className="text-accent h-4 w-4" />
                <span>WhatsApp UAE</span>
              </a>
            </div>
          </div>
        </div>
      </GlassCard>

      <footer className="text-ink-muted mt-10 flex flex-col items-center justify-between gap-3 px-2 font-mono text-xs sm:flex-row">
        <span>© {new Date().getFullYear()} {PROFILE.name} · Built with Three.js + React + Neumorphism</span>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={PROFILE.contact.sourceRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent inline-flex items-center gap-1 font-medium hover:underline"
          >
            <span>Open Source (MIT) · Use This Template</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <span>Press Ctrl+K for Command Palette</span>
        </div>
      </footer>
    </section>
  );
}
