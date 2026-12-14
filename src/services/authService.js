/**
 * Serviço de Autenticação e Conta (Camada Service)
 * Implementa validação inline por campo e controle de sessão com localStorage.
 */

import {
  DEMO_USER,
  INITIAL_DISCIPLINES,
  INITIAL_TASKS,
} from '../repositories/seedData';
import {
  STORAGE_KEYS,
  readStorage,
  removeStorage,
  writeStorage,
} from '../repositories/storageRepo';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ensureSeededData() {
  const users = readStorage(STORAGE_KEYS.USERS, null);
  if (users === null) {
    writeStorage(STORAGE_KEYS.USERS, [DEMO_USER]);
    writeStorage(STORAGE_KEYS.DISCIPLINES, INITIAL_DISCIPLINES);
    writeStorage(STORAGE_KEYS.TASKS, INITIAL_TASKS);
    return;
  }

  // Migra o e-mail demo antigo caso o navegador já tenha dados locais da Versão Alfa
  if (
    Array.isArray(users) &&
    users.some(
      (u) => u.id === DEMO_USER.id && u.email.endsWith('@aluno.uepb.edu.br')
    )
  ) {
    const migratedUsers = users.map((u) =>
      u.id === DEMO_USER.id && u.email.endsWith('@aluno.uepb.edu.br')
        ? { ...u, email: DEMO_USER.email }
        : u
    );
    writeStorage(STORAGE_KEYS.USERS, migratedUsers);
  }
}

export function getActiveSession() {
  ensureSeededData();
  const session = readStorage(STORAGE_KEYS.SESSION, null);
  if (!session || !session.userId) return null;

  const users = readStorage(STORAGE_KEYS.USERS, []);
  const user = users.find((item) => item.id === session.userId);
  if (!user) return null;

  const { password: _removed, ...safeUser } = user;
  return safeUser;
}

export function loginUser({ email, password }) {
  ensureSeededData();
  const trimmedEmail = (email || '').trim().toLowerCase();
  const rawPassword = password || '';

  const fieldErrors = {};
  if (!trimmedEmail) {
    fieldErrors.email = 'Informe seu e-mail.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    fieldErrors.email = 'Informe um e-mail válido.';
  }

  if (!rawPassword) {
    fieldErrors.password = 'Informe sua senha.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const users = readStorage(STORAGE_KEYS.USERS, []);
  const matched = users.find(
    (u) => u.email.toLowerCase() === trimmedEmail && u.password === rawPassword
  );

  if (!matched) {
    return {
      ok: false,
      formError: 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.',
    };
  }

  const saved = writeStorage(STORAGE_KEYS.SESSION, {
    userId: matched.id,
    loggedInAt: new Date().toISOString(),
  });

  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  const { password: _removed, ...safeUser } = matched;
  return { ok: true, user: safeUser };
}

export function registerUser({ name, email, password }) {
  ensureSeededData();
  const trimmedName = (name || '').trim();
  const trimmedEmail = (email || '').trim().toLowerCase();
  const rawPassword = password || '';

  const fieldErrors = {};
  if (!trimmedName || trimmedName.length < 3) {
    fieldErrors.name = 'Informe seu nome completo (mínimo 3 caracteres).';
  }

  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    fieldErrors.email = 'Informe um e-mail válido ou verifique os dados.';
  }

  if (!rawPassword || rawPassword.length < 8) {
    fieldErrors.password = 'A senha deve ter no mínimo 8 caracteres.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const users = readStorage(STORAGE_KEYS.USERS, []);
  const emailTaken = users.some((u) => u.email.toLowerCase() === trimmedEmail);
  if (emailTaken) {
    return {
      ok: false,
      fieldErrors: {
        email: 'Este e-mail já está em uso. Utilize outro endereço.',
      },
    };
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name: trimmedName,
    email: trimmedEmail,
    password: rawPassword,
    createdAt: new Date().toISOString(),
  };

  const saved = writeStorage(STORAGE_KEYS.USERS, [...users, newUser]);
  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  return {
    ok: true,
    message: 'Conta criada com sucesso! Faça login para acessar seu painel.',
  };
}

export function updateUserAccount(userId, { name, email, password }) {
  const trimmedName = (name || '').trim();
  const trimmedEmail = (email || '').trim().toLowerCase();
  const rawPassword = password || '';

  const fieldErrors = {};
  if (!trimmedName || trimmedName.length < 3) {
    fieldErrors.name = 'Informe seu nome completo (mínimo 3 caracteres).';
  }

  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    fieldErrors.email = 'Informe um e-mail válido.';
  }

  if (rawPassword && rawPassword.length < 8) {
    fieldErrors.password = 'A nova senha deve ter no mínimo 8 caracteres.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const users = readStorage(STORAGE_KEYS.USERS, []);
  const emailTaken = users.some(
    (u) => u.id !== userId && u.email.toLowerCase() === trimmedEmail
  );

  if (emailTaken) {
    return {
      ok: false,
      fieldErrors: {
        email: 'Este e-mail já pertence a outra conta.',
      },
    };
  }

  const updatedUsers = users.map((user) => {
    if (user.id !== userId) return user;
    return {
      ...user,
      name: trimmedName,
      email: trimmedEmail,
      password: rawPassword ? rawPassword : user.password,
    };
  });

  const saved = writeStorage(STORAGE_KEYS.USERS, updatedUsers);
  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  const updatedUser = updatedUsers.find((u) => u.id === userId);
  const { password: _removed, ...safeUser } = updatedUser;
  return { ok: true, user: safeUser };
}

export function deleteUserAccount(userId) {
  const users = readStorage(STORAGE_KEYS.USERS, []);
  const disciplines = readStorage(STORAGE_KEYS.DISCIPLINES, []);
  const tasks = readStorage(STORAGE_KEYS.TASKS, []);

  const nextUsers = users.filter((u) => u.id !== userId);
  const nextDisciplines = disciplines.filter((d) => d.userId !== userId);
  const nextTasks = tasks.filter((t) => t.userId !== userId);

  const savedUsers = writeStorage(STORAGE_KEYS.USERS, nextUsers);
  if (!savedUsers.ok) {
    return { ok: false, message: savedUsers.message };
  }

  const savedDisc = writeStorage(STORAGE_KEYS.DISCIPLINES, nextDisciplines);
  if (!savedDisc.ok) {
    return { ok: false, message: savedDisc.message };
  }

  const savedTasks = writeStorage(STORAGE_KEYS.TASKS, nextTasks);
  if (!savedTasks.ok) {
    return { ok: false, message: savedTasks.message };
  }

  removeStorage(STORAGE_KEYS.SESSION);
  return { ok: true };
}

export function logoutUser() {
  return removeStorage(STORAGE_KEYS.SESSION);
}
