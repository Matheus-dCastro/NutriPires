import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Info,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { submitContactInquiry } from '../services/portfolioService';
import type { SiteProfile } from '../types/portfolio';
import { BotanicalAccent } from './BotanicalAccent';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  profile: SiteProfile;
  preselectedSubject: string;
}

function buildWhatsAppUrl(
  rawWhatsApp: string,
  text: string
): string | null {
  const trimmed = rawWhatsApp.trim();
  if (!trimmed) return null;

  let baseUrl = trimmed;
  if (!/^https?:\/\//i.test(baseUrl)) {
    const digits = baseUrl.replace(/\D/g, '');
    if (!digits) return null;
    const withCountry = digits.length <= 11 ? `55${digits}` : digits;
    baseUrl = `https://wa.me/${withCountry}`;
  }

  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}text=${encodeURIComponent(text)}`;
}

export function ContactSection({
  profile,
  preselectedSubject,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [subject, setSubject] = useState(preselectedSubject || '');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedSubject) {
      setSubject(preselectedSubject);
    }
  }, [preselectedSubject]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setSubmitError(null);
    setSentSuccess(false);
    setLastWhatsappUrl(null);

    const payload = {
      senderName: senderName.trim(),
      senderContact: senderContact.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    const formattedText = [
      `Olá ${profile.fullName}! Vim pelo seu portfólio (${profile.brandName}).`,
      '',
      `*Nome / Empresa:* ${payload.senderName}`,
      `*Contato:* ${payload.senderContact}`,
      `*Assunto:* ${payload.subject}`,
      `*Detalhes:* ${payload.message}`,
    ].join('\n');

    try {
      // 1. Registra a proposta no painel administrativo (Supabase / Propostas)
      await submitContactInquiry(payload);

      // 2. Abre o WhatsApp da nutricionista com a proposta pronta para envio
      const whatsappLink = buildWhatsAppUrl(profile.whatsappUrl, formattedText);
      setLastWhatsappUrl(whatsappLink);
      if (whatsappLink) {
        window.open(whatsappLink, '_blank', 'noopener,noreferrer');
      }

      setSenderName('');
      setSenderContact('');
      setSubject('');
      setMessage('');
      setSentSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Não foi possível enviar sua proposta agora.'
      );
    } finally {
      setSending(false);
    }
  }

  const links = [
    profile.contactEmail && {
      label: profile.contactEmail,
      href: `mailto:${profile.contactEmail}`,
      icon: <Mail size={18} />,
    },
    profile.linkedinUrl && {
      label: 'LinkedIn',
      href: profile.linkedinUrl,
      icon: <Linkedin size={18} />,
    },
    profile.instagramUrl && {
      label: 'Instagram Profissional',
      href: profile.instagramUrl,
      icon: <Instagram size={18} />,
    },
    profile.lattesUrl && {
      label: 'Currículo Lattes',
      href: profile.lattesUrl,
      icon: <BookOpen size={18} />,
    },
    profile.whatsappUrl && {
      label: 'WhatsApp para Trabalhos & Projetos',
      href: profile.whatsappUrl,
      icon: <MessageCircle size={18} />,
    },
  ].filter(Boolean) as Array<{ label: string; href: string; icon: React.ReactNode }>;

  return (
    <section id="contato" className="section">
      <div className="container">
        <Reveal>
          <div className="contact-layout">
            <div className="contact-card contact-card-vertical" style={{ position: 'relative', overflow: 'hidden' }}>
              <BotanicalAccent
                className="botanical-hero-right"
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <span
                  className="pill"
                  style={{
                    background: 'rgba(255,255,255,0.16)',
                    color: '#ffffff',
                    width: 'fit-content',
                  }}
                >
                  Contato &amp; Contratações
                </span>
                <h2>Vamos tirar seu projeto do papel?</h2>
                <p>
                  Entre em contato para palestras, oficinas, criação de materiais educativos,
                  conteúdo científico, estágios ou parcerias profissionais.
                </p>
              </div>

              <div className="contact-links">
                {links.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    className="contact-link-btn"
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                      {item.icon}
                      {item.label}
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <form className="admin-card" onSubmit={handleSubmit}>
              <div>
                <h3 style={{ fontSize: '1.35rem' }}>Enviar Proposta ou Mensagem</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                  Sua proposta será enviada diretamente para o <strong>WhatsApp</strong> da{' '}
                  {profile.fullName} e ficará registrada no painel de atendimento.
                </p>
              </div>

              {sentSuccess && (
                <div
                  className="alert-box alert-info"
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
                    <span>
                      Proposta registrada com sucesso! Abrimos o WhatsApp com sua mensagem pronta.
                    </span>
                  </div>
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontWeight: 600,
                        textDecoration: 'underline',
                        fontSize: '0.86rem',
                      }}
                    >
                      Caso não tenha aberto automaticamente, clique aqui para abrir o WhatsApp
                    </a>
                  )}
                </div>
              )}

              {submitError && <div className="alert-box alert-error">{submitError}</div>}

              <div className="field">
                <label htmlFor="contactName">Seu Nome / Empresa</label>
                <input
                  id="contactName"
                  type="text"
                  placeholder="Ex.: Clínica Vida ou Ana Paula"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="contactInfo">Seu E-mail ou WhatsApp</label>
                <input
                  id="contactInfo"
                  type="text"
                  placeholder="Ex.: nome@empresa.com ou (31) 99999-9999"
                  value={senderContact}
                  onChange={(e) => setSenderContact(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="contactSubject">Tipo de Trabalho / Assunto</label>
                <input
                  id="contactSubject"
                  type="text"
                  placeholder="Ex.: Palestra em escola, material educativo, vaga de estágio..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="contactMsg">Detalhes do projeto ou oportunidade</label>
                <textarea
                  id="contactMsg"
                  placeholder="Conte um pouco sobre a demanda, prazo ou objetivo..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={sending}>
                <MessageCircle size={17} aria-hidden="true" />
                {sending ? 'Registrando e abrindo WhatsApp...' : 'Enviar Proposta no WhatsApp'}
              </button>
            </form>
          </div>
        </Reveal>

        {profile.ethicalNotice && (
          <div className="ethical-box" role="note">
            <Info
              size={18}
              style={{ flexShrink: 0, marginTop: '2px', color: 'var(--brand-primary)' }}
              aria-hidden="true"
            />
            <p>{profile.ethicalNotice}</p>
          </div>
        )}
      </div>
    </section>
  );
}
