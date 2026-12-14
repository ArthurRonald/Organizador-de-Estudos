import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useStudyHub } from '../context/StudyHubContext';
import { DEMO_USER } from '../repositories/seedData';

const PREVIEW_DELIVERIES = [
  {
    title: 'Protótipo de telas no Figma',
    subject: 'Interface Gráfica',
    due: 'Hoje · 23:59',
    urgent: true,
  },
  {
    title: 'Modelagem ER — Sprint 2',
    subject: 'Banco de Dados',
    due: '04 dez',
    urgent: false,
  },
  {
    title: 'Testes de Integração API',
    subject: 'Eng. Software II',
    due: '07 dez',
    urgent: false,
  },
];

export default function AuthPage({ initialMode = 'login' }) {
  const { login, register } = useStudyHub();
  const navigate = useNavigate();

  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState(
    initialMode === 'login' ? DEMO_USER.email : ''
  );
  const [password, setPassword] = useState(
    initialMode === 'login' ? DEMO_USER.password : ''
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setFieldErrors({});
    setFormError('');
    setSuccessMessage('');
    if (initialMode === 'register') {
      setName('');
      setEmail('');
      setPassword('');
    } else {
      setEmail(DEMO_USER.email);
      setPassword(DEMO_USER.password);
    }
  }, [initialMode]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setFieldErrors({});
    setFormError('');
    setSuccessMessage('');
    if (nextMode === 'register') {
      setName('');
      setEmail('');
      setPassword('');
    } else {
      setEmail(DEMO_USER.email);
      setPassword(DEMO_USER.password);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError('');
    setSuccessMessage('');

    if (mode === 'login') {
      const result = login({ email, password });
      if (!result.ok) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        if (result.formError) setFormError(result.formError);
        return;
      }
      navigate('/');
      return;
    }

    const result = register({ name, email, password });
    if (!result.ok) {
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      if (result.formError) setFormError(result.formError);
      return;
    }

    setMode('login');
    setSuccessMessage(result.message);
    setPassword('');
  };

  return (
    <div className="auth-split">
      <section className="auth-hero" aria-label="Apresentação do StudyHub">
        <div className="auth-hero-brand">
          <img
            src="/img/favicon.svg"
            alt="Logo StudyHub"
            style={{ width: 38, height: 38 }}
          />
          <div>
            <div className="auth-hero-brand-name">StudyHub</div>
            <div className="auth-hero-brand-sub">Organizador de Estudos</div>
          </div>
        </div>

        <div className="auth-hero-content">
          <span className="auth-pill">
            {mode === 'login'
              ? 'ORGANIZAÇÃO ACADÊMICA SEM ESTRESSE'
              : 'COMECE EM MENOS DE 1 MINUTO'}
          </span>

          <h1>
            {mode === 'login'
              ? 'Todas as suas disciplinas e prazos em um só lugar.'
              : 'Crie sua conta e domine o ritmo do semestre.'}
          </h1>

          <p>
            {mode === 'login'
              ? 'Planeje entregas, acompanhe tarefas pendentes e mantenha sua rotina de estudos em dia durante todo o semestre.'
              : 'Cadastre suas cadeiras da graduação, acompanhe entregas próximas e visualize seu progresso semanal.'}
          </p>

          <div className="auth-preview-card">
            <div className="auth-preview-header">
              <span>Próximas entregas da semana</span>
              <span className="badge badge-green">3 em dia</span>
            </div>

            {PREVIEW_DELIVERIES.map((item) => (
              <div key={item.title} className="auth-preview-row">
                <div>
                  <strong>{item.title}</strong>
                  <span className="auth-preview-sub">{item.subject}</span>
                </div>
                <span
                  className={`badge ${
                    item.urgent ? 'badge-amber' : 'badge-slate'
                  }`}
                >
                  {item.due}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="auth-hero-footer">
          UEPB · Ciência da Computação · Disciplina de Interface Gráfica (TDIG)
        </div>
      </section>

      <main className="auth-panel">
        <div className="auth-card">
          <div className="segmented-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`segmented-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Fazer login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={`segmented-tab ${mode === 'register' ? 'active' : ''}`}
              onClick={() => switchMode('register')}
            >
              Criar conta
            </button>
          </div>

          <h2 style={{ margin: '0 0 6px', fontSize: '1.35rem' }}>
            {mode === 'login' ? 'Bem-vindo(a) de volta' : 'Criar nova conta'}
          </h2>
          <p
            style={{
              margin: '0 0 20px',
              fontSize: '0.86rem',
              color: 'var(--color-text-muted)',
            }}
          >
            {mode === 'login'
              ? 'Entre com seu e-mail e senha para acessar seu painel de estudos.'
              : 'Preencha seus dados abaixo para iniciar no StudyHub.'}
          </p>

          {successMessage && (
            <div className="alert alert-success" style={{ marginBottom: 16 }}>
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{successMessage}</span>
            </div>
          )}

          {formError && (
            <div
              className="alert alert-error"
              role="alert"
              style={{ marginBottom: 16 }}
            >
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <span className="alert-title">Credenciais inválidas</span>
                <span>{formError}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {mode === 'register' && (
              <div className="form-group">
                <label htmlFor="auth-name" className="form-label">
                  Nome completo
                </label>
                <input
                  id="auth-name"
                  type="text"
                  className={`form-control ${
                    fieldErrors.name ? 'input-error' : ''
                  }`}
                  placeholder="Lucas Nóbrega de Araújo"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (fieldErrors.name) {
                      setFieldErrors((prev) => ({ ...prev, name: '' }));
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
            )}

            <div className="form-group">
              <label htmlFor="auth-email" className="form-label">
                E-mail
              </label>
              <input
                id="auth-email"
                type="email"
                className={`form-control ${
                  fieldErrors.email ? 'input-error' : ''
                }`}
                placeholder={DEMO_USER.email}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: '' }));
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

            <div className="form-group">
              <label htmlFor="auth-password" className="form-label">
                {mode === 'login' ? 'Senha' : 'Senha (mínimo 8 caracteres)'}
              </label>
              <input
                id="auth-password"
                type="password"
                className={`form-control ${
                  fieldErrors.password ? 'input-error' : ''
                }`}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
              />
              {fieldErrors.password && (
                <span className="field-error">
                  <AlertCircle size={13} />
                  {fieldErrors.password}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              {mode === 'register' && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                  onClick={() => switchMode('login')}
                >
                  Cancelar
                </button>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                {mode === 'login' ? 'Entrar no painel' : 'Criar conta'}
              </button>
            </div>
          </form>

          {mode === 'login' && (
            <p
              style={{
                marginTop: 14,
                marginBottom: 0,
                fontSize: '0.78rem',
                color: 'var(--color-text-muted)',
                textAlign: 'center',
              }}
            >
              Conta demo pré-preenchida para validação da Versão Alfa.
            </p>
          )}

          <p
            style={{
              marginTop: 18,
              marginBottom: 0,
              fontSize: '0.84rem',
              textAlign: 'center',
              color: 'var(--color-text-secondary)',
            }}
          >
            {mode === 'login' ? (
              <>
                Ainda não tem uma conta?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Criar conta gratuitamente
                </button>
              </>
            ) : (
              <>
                Já possui conta?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Voltar para o login
                </button>
              </>
            )}
          </p>
        </div>
      </main>
    </div>
  );
}
