/**
 * Repositório de Armazenamento (Camada Repo)
 * Centraliza leitura/escrita no localStorage com tratamento explícito
 * de exceções QuotaExceededError conforme determinação da 1ª entrega.
 */

const STORAGE_KEYS = {
  USERS: 'studyhub_users_v1',
  SESSION: 'studyhub_session_v1',
  DISCIPLINES: 'studyhub_disciplines_v1',
  TASKS: 'studyhub_tasks_v1',
  CONTACT_MESSAGES: 'studyhub_contact_messages_v1',
};

function isQuotaExceededError(error) {
  if (!error) return false;
  return (
    error.name === 'QuotaExceededError' ||
    error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    error.code === 22 ||
    error.code === 1014
  );
}

export function readStorage(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.error(`[storageRepo] Falha ao ler a chave "${key}":`, error);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    const serialized = JSON.stringify(value);
    window.localStorage.setItem(key, serialized);
    return { ok: true };
  } catch (error) {
    if (isQuotaExceededError(error)) {
      return {
        ok: false,
        error: 'QUOTA_EXCEEDED',
        message:
          'Limite de armazenamento do navegador (localStorage) atingido. Exclua itens antigos ou libere espaço antes de salvar.',
      };
    }

    return {
      ok: false,
      error: 'STORAGE_WRITE_ERROR',
      message:
        'Não foi possível salvar os dados no navegador. Verifique as permissões de armazenamento.',
    };
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
    return { ok: true };
  } catch (error) {
    console.error(`[storageRepo] Falha ao remover a chave "${key}":`, error);
    return {
      ok: false,
      error: 'STORAGE_REMOVE_ERROR',
      message: 'Não foi possível remover os dados do armazenamento local.',
    };
  }
}

export { STORAGE_KEYS };
