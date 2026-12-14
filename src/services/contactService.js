/**
 * Serviço de Contato (Camada Service)
 * Centraliza validação inline e envio de mensagens de suporte preservando
 * a separação estrita View -> Service -> Repository.
 */

import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
} from '../repositories/storageRepo';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sendContactMessage({ name, email, subject, message }) {
  const trimmedName = (name || '').trim();
  const trimmedEmail = (email || '').trim();
  const trimmedSubject = (subject || '').trim();
  const trimmedMessage = (message || '').trim();

  const fieldErrors = {};
  if (!trimmedName) fieldErrors.name = 'Informe seu nome.';
  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    fieldErrors.email = 'Informe um e-mail válido.';
  }
  if (!trimmedSubject) fieldErrors.subject = 'Informe o assunto da mensagem.';
  if (!trimmedMessage) fieldErrors.message = 'Escreva sua mensagem.';

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const existing = readStorage(STORAGE_KEYS.CONTACT_MESSAGES, []);
  const newMessage = {
    id: `msg_${Date.now()}`,
    name: trimmedName,
    email: trimmedEmail,
    subject: trimmedSubject,
    message: trimmedMessage,
    sentAt: new Date().toISOString(),
  };

  const saved = writeStorage(STORAGE_KEYS.CONTACT_MESSAGES, [
    ...existing,
    newMessage,
  ]);

  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  return { ok: true, data: newMessage };
}
