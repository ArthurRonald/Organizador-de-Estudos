import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, GitBranch, Mail, Phone } from 'lucide-react';
import { useStudyHub } from '../context/StudyHubContext';
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
} from '../repositories/storageRepo';

export default function ContactPage() {
  const { currentUser, showToast } = useStudyHub();

  const [name, setName] = useState(
    currentUser?.name?.split(' ').slice(0, 2).join(' ') || ''
  );
  const [email, setEmail] = useState(currentUser?.email || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = {};

    if (!name.trim()) errors.name = 'Informe seu nome.';
    if (!email.trim() || !email.includes('@')) {
      errors.email = 'Informe um e-mail válido.';
    }
    if (!subject.trim()) errors.subject = 'Informe o assunto da mensagem.';
    if (!message.trim()) errors.message = 'Escreva sua mensagem.';

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const existing = readStorage(STORAGE_KEYS.CONTACT_MESSAGES, []);
    const saved = writeStorage(STORAGE_KEYS.CONTACT_MESSAGES, [
      ...existing,
      {
        id: `msg_${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        sentAt: new Date().toISOString(),
      },
    ]);

    if (!saved.ok) {
      showToast(saved.message, 'error');
      return;
    }

    setSubject('');
    setMessage('');
    setFieldErrors({});
    showToast('Mensagem enviada com sucesso para a equipe StudyHub.');
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Contato</h1>
          <p className="page-subtitle">
            Fale com a equipe do StudyHub para dúvidas, sugestões ou suporte
          </p>
        </div>
        <Link to="/" className="btn btn-secondary btn-sm">
          ← Voltar ao início
        </Link>
      </header>

      <div className="two-col-grid" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <article className="card" style={{ padding: 20, display: 'flex', gap: 14 }}>
            <div className="empty-state-icon" style={{ marginBottom: 0 }}>
              <Mail size={22} />
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                E-mail de suporte
              </strong>
              <span style={{ display: 'block', color: 'var(--color-primary)', fontWeight: 600 }}>
                contato@studyhub.edu.br
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Respondemos em até 24 horas úteis
              </span>
            </div>
          </article>

          <article className="card" style={{ padding: 20, display: 'flex', gap: 14 }}>
            <div
              className="empty-state-icon"
              style={{
                marginBottom: 0,
                background: 'var(--color-success-soft)',
                color: 'var(--color-success)',
              }}
            >
              <Phone size={22} />
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                Telefone / WhatsApp
              </strong>
              <span style={{ display: 'block', color: 'var(--color-success)', fontWeight: 600 }}>
                +55 (83) 98766-5543
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Segunda a sexta, das 14h às 18h
              </span>
            </div>
          </article>

          <article className="card" style={{ padding: 20, display: 'flex', gap: 14 }}>
            <div
              className="empty-state-icon"
              style={{
                marginBottom: 0,
                background: '#f3e8ff',
                color: '#7c3aed',
              }}
            >
              <GitBranch size={22} />
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                Repositório do projeto
              </strong>
              <span style={{ display: 'block', color: '#7c3aed', fontWeight: 600 }}>
                github.com/ArthurRonald/Organizador-de-Estudos
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Código aberto da disciplina TDIG · UEPB
              </span>
            </div>
          </article>
        </div>

        <section className="card" style={{ padding: 24 }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '1.1rem' }}>
            Envie uma mensagem
          </h2>
          <p
            style={{
              margin: '0 0 18px',
              fontSize: '0.84rem',
              color: 'var(--color-text-muted)',
            }}
          >
            Tem alguma sugestão de melhoria ou encontrou algum problema? Escreva
            para nossa equipe.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Seu nome *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className={`form-control ${
                    fieldErrors.name ? 'input-error' : ''
                  }`}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (fieldErrors.name) {
                      setFieldErrors((p) => ({ ...p, name: '' }));
                    }
                  }}
                />
                {fieldErrors.name && (
                  <span className="field-error">
                    <AlertCircle size={13} />
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Seu e-mail *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className={`form-control ${
                    fieldErrors.email ? 'input-error' : ''
                  }`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors((p) => ({ ...p, email: '' }));
                    }
                  }}
                />
                {fieldErrors.email && (
                  <span className="field-error">
                    <AlertCircle size={13} />
                    {fieldErrors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Assunto *
              </label>
              <input
                id="contact-subject"
                type="text"
                className={`form-control ${
                  fieldErrors.subject ? 'input-error' : ''
                }`}
                placeholder="Sugestão de filtro por prioridade nas tarefas"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (fieldErrors.subject) {
                    setFieldErrors((p) => ({ ...p, subject: '' }));
                  }
                }}
              />
              {fieldErrors.subject && (
                <span className="field-error">
                  <AlertCircle size={13} />
                  {fieldErrors.subject}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-msg" className="form-label">
                Mensagem *
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                className={`form-control ${
                  fieldErrors.message ? 'input-error' : ''
                }`}
                placeholder="Escreva os detalhes da sua dúvida ou sugestão..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (fieldErrors.message) {
                    setFieldErrors((p) => ({ ...p, message: '' }));
                  }
                }}
              />
              {fieldErrors.message && (
                <span className="field-error">
                  <AlertCircle size={13} />
                  {fieldErrors.message}
                </span>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 10,
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSubject('');
                  setMessage('');
                  setFieldErrors({});
                }}
              >
                Limpar
              </button>
              <button type="submit" className="btn btn-primary">
                Enviar mensagem
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
