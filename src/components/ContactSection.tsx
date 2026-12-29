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
  Send,
} from 'lucide-react';
import { submitContactInquiry } from '../services/portfolioService';
import type { ServiceOffering, SiteProfile } from '../types/portfolio';

interface ContactSectionProps {
  profile: SiteProfile;
  services: ServiceOffering[];
  preselectedSubject: string;
}

export function ContactSection({
  profile,
  services,
  preselectedSubject,
}: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [subject, setSubject] = useState(
    preselectedSubject || services[0]?.title || 'Proposta de Trabalho / Parceria'
  );
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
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
    try {
      await submitContactInquiry({
        senderName: senderName.trim(),
        senderContact: senderContact.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setSenderName('');
      setSenderContact('');
      setMessage('');
      setSentSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Não foi possível enviar sua mensagem agora.'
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
        <div className="contact-layout">
          <div className="contact-card contact-card-vertical">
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
                Sua mensagem chega diretamente no painel da {profile.fullName}.
              </p>
            </div>

            {sentSuccess && (
              <div
                className="alert-box alert-info"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <CheckCircle2 size={17} />
                Mensagem enviada com sucesso! Obrigada pelo contato.
              </div>
            )}

            {submitError && <div className="alert-box alert-error">{submitError}</div>}

            <div className="field">
              <label htmlFor="contactName">Seu Nome / Empresa</label>
              <input
                id="contactName"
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
                list="service-subjects"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
              <datalist id="service-subjects">
                {services.map((srv) => (
                  <option key={srv.id} value={srv.title} />
                ))}
                <option value="Oportunidade de Estágio" />
                <option value="Parceria / Outro assunto" />
              </datalist>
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
              <Send size={16} aria-hidden="true" />
              {sending ? 'Enviando...' : 'Enviar Mensagem'}
            </button>
          </form>
        </div>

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
