import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

/**
 * Modal de Confirmação para Ações Destrutivas
 * Atende à determinação pedagógica nº 1 da professora (Heurística de Prevenção de Erros).
 */
export default function ConfirmModal({
  isOpen,
  title,
  description,
  warningText = 'Em caso de falha no armazenamento, os dados serão mantidos e um erro será exibido.',
  confirmLabel = 'Confirmar exclusão',
  cancelLabel = 'Cancelar',
  onConfirm,
  onCancel,
}) {
  return (
    <Modal
      isOpen={isOpen}
      title={title}
      onClose={onCancel}
      size="sm"
      footer={
        <>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p style={{ margin: '0 0 14px', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
        {description}
      </p>

      <div className="alert alert-warning">
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <span className="alert-title">Atenção</span>
          <span>{warningText}</span>
        </div>
      </div>
    </Modal>
  );
}
