import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Mail, Phone, Send } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Entry-Level Role Opportunity',
    message: '',
  });
  const [feedback, setFeedback] = useState('');

  const { personal } = resumeData;

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      setCopiedKey('');
    }
  };

  const handleOpenMailClient = (event) => {
    event.preventDefault();
    const bodyLines = [
      form.message || `Hi ${personal.name},`,
      '',
      form.name ? `From: ${form.name}` : '',
      form.email ? `Reply Email: ${form.email}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      form.subject || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setFeedback('Opened your default email client with the prefilled message.');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">05 / Connect</span>
            <h2 className="section-title">
              Start a <span className="hero-serif-italic">Conversation</span>
            </h2>
            <p className="section-subtitle">
              Seeking entry-level Software Developer, Full Stack Developer, or AI Engineer roles.
              Reach out directly via email, phone, or GitHub.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="glass-card contact-item-card">
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <a href={`mailto:${personal.email}`} className="contact-value">
                    {personal.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => copyValue('email', personal.email)}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copiedKey === 'email' ? (
                  <Check size={16} color="var(--emerald)" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>

            <div className="glass-card contact-item-card">
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-label">Phone</div>
                  <a href={`tel:${personal.phone}`} className="contact-value">
                    {personal.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => copyValue('phone', personal.phone)}
                aria-label="Copy phone number"
                title="Copy phone number"
              >
                {copiedKey === 'phone' ? (
                  <Check size={16} color="var(--emerald)" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>

            <div className="glass-card contact-item-card">
              <div className="contact-item-left">
                <div className="contact-icon">
                  <Github size={18} />
                </div>
                <div>
                  <div className="contact-label">GitHub</div>
                  <a
                    href={personal.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-value"
                  >
                    {personal.githubLabel}
                  </a>
                </div>
              </div>
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Open GitHub profile"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          <div className="glass-card panel-card">
            <h3 className="panel-title" style={{ marginBottom: '1rem' }}>
              <Send size={18} color="var(--blue-glow)" />
              <span>Compose Message</span>
            </h3>

            <form className="composer-form" onSubmit={handleOpenMailClient}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Recruiter / Hiring Manager"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder={`Hi ${personal.name}, we'd like to connect regarding...`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-blue">
                  <Mail size={16} />
                  <span>Open in Email Client</span>
                </button>
                {feedback && (
                  <span style={{ fontSize: '0.84rem', color: 'var(--emerald)' }}>{feedback}</span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
