import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, LogOut, Trash2 } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import { useStudyHub } from '../context/StudyHubContext';

function getInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'US';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function AccountPage() {
  const {
    currentUser,
    disciplines,
    tasks,
    updateAccount,
    deleteAccount,
    logout,
    showToast,
  } = useStudyHub();

  const navigate = useNavigate();

  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const handleSave = (event) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError('');
    setSavedSuccess(false);

    const result = updateAccount({ name, email, password });
    if (!result.ok) {
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      if (result.formError) setFormError(result.formError);
      return;
    }

    setPassword('');
    setSavedSuccess(true);
    showToast('Dados da conta atualizados com sucesso.');
  };

  const handleReset = () => {
    setName(currentUser?.name || '');
    setEmail(currentUser?.email || '');
    setPassword('');
    setFieldErrors({});
    setFormError('');
    setSavedSuccess(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleConfirmDeleteAccount = () => {
    const result = deleteAccount();
    if (!result.ok) {
      setConfirmDeleteOpen(false);
      setFormError(result.message);
      return;
    }
    navigate('/login');
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Minha Conta</h1>
          <p className="page-subtitle">
            Gerencie seus dados pessoais, segurança e sessão ativa
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleLogout}
        >
          <LogOut size={16} />
          Sair da sessão
        </button>
      </header>

      {savedSuccess && (
        <div
          className="alert alert-success"
          style={{ marginBottom: 20 }}
          role="status"
        >
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <span className="alert-title">Alterações salvas</span>
            <span>Os dados da sua conta foram atualizados com sucesso.</span>
          </div>
        </div>
      )}

      {formError && (
        <div
          className="alert alert-error"
          style={{ marginBottom: 20 }}
          role="alert"
        >
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <span className="alert-title">Erro ao processar</span>
            <span>{formError}</span>
          </div>
        </div>
      )}

      <div className="account-grid">
        <section className="card account-card">
          <div className="account-user-head">
            <span
              className="avatar-circle"
              style={{ width: 46, height: 46, fontSize: '0.95rem' }}
            >
              {getInitials(currentUser?.name)}
            </span>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Dados da conta</h2>
              <p
                style={{
                  margin: '2px 0 0',
                  fontSize: '0.82rem',
                  color: 'var(--color-text-muted)',
                }}
              >
                Atualize seu nome, e-mail de acesso ou senha.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} noValidate>
            <div className="form-group">
              <label htmlFor="acc-name" className="form-label">
                Nome completo
              </label>
              <input
                id="acc-name"
                type="text"
                className={`form-control ${
                  fieldErrors.name ? 'input-error' : ''
                }`}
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

            <div className="form-group">
              <label htmlFor="acc-email" className="form-label">
                E-mail de acesso
              </label>
              <input
                id="acc-email"
                type="email"
                className={`form-control ${
                  fieldErrors.email ? 'input-error' : ''
                }`}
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
              <label htmlFor="acc-password" className="form-label">
                Nova senha (opcional)
              </label>
              <input
                id="acc-password"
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

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 10,
                marginTop: 8,
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                Salvar alterações
              </button>
            </div>
          </form>
        </section>

        <div>
          <section className="card account-card">
            <h2 style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>
              Sessão ativa
            </h2>
            <p
              style={{
                margin: '0 0 18px',
                fontSize: '0.86rem',
                color: 'var(--color-text-secondary)',
              }}
            >
              Você está autenticado neste navegador. Ao encerrar a sessão, você
              retornará para a tela de login.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-block"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              Fazer logout
            </button>
          </section>

          <section className="card account-card danger-zone">
            <h2
              style={{
                margin: '0 0 8px',
                fontSize: '1.05rem',
                color: 'var(--color-danger-text)',
              }}
            >
              Zona de perigo
            </h2>
            <p
              style={{
                margin: '0 0 18px',
                fontSize: '0.86rem',
                color: 'var(--color-text-secondary)',
              }}
            >
              Excluir sua conta remove permanentemente seus dados, disciplinas e
              tarefas cadastradas.
            </p>
            <button
              type="button"
              className="btn btn-danger-outline btn-block"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              <Trash2 size={16} />
              Excluir minha conta
            </button>
          </section>
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmDeleteOpen}
        title="Excluir conta permanentemente?"
        description={`Esta ação não pode ser desfeita. Sua conta, suas ${disciplines.length} disciplina(s) e todas as ${tasks.length} tarefa(s) cadastradas serão removidas e sua sessão será encerrada.`}
        onConfirm={handleConfirmDeleteAccount}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  );
}
