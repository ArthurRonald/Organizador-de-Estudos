import React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useStudyHub } from '../context/StudyHubContext';

export default function Toast() {
  const { toast, dismissToast } = useStudyHub();

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      className={`toast ${isError ? 'toast-error' : 'toast-success'}`}
      role="status"
      aria-live="polite"
    >
      {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} color="#22c55e" />}
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Fechar aviso"
        style={{
          background: 'transparent',
          border: 0,
          color: '#cbd5e1',
          cursor: 'pointer',
          padding: 2,
          display: 'inline-flex',
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
