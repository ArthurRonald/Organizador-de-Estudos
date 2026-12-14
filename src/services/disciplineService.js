/**
 * Serviço de Disciplinas (Camada Service)
 * Implementa validações dos Quadros 3 e 4 do relatório UML e persistência segura.
 */

import { DISCIPLINE_COLORS } from '../repositories/seedData';
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
} from '../repositories/storageRepo';

export function listDisciplinesByUser(userId) {
  const all = readStorage(STORAGE_KEYS.DISCIPLINES, []);
  return all.filter((item) => item.userId === userId);
}

export function createDiscipline(userId, { name, description, color, code }) {
  const trimmedName = (name || '').trim();
  const trimmedDesc = (description || '').trim();
  const trimmedCode = (code || '').trim().toUpperCase();

  const fieldErrors = {};
  if (!trimmedName) {
    fieldErrors.name = 'Informe o nome da disciplina.';
  }

  const all = readStorage(STORAGE_KEYS.DISCIPLINES, []);
  const userDisciplines = all.filter((item) => item.userId === userId);

  if (
    trimmedName &&
    userDisciplines.some(
      (item) => item.name.toLowerCase() === trimmedName.toLowerCase()
    )
  ) {
    fieldErrors.name = 'Disciplina já cadastrada.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const nextCode =
    trimmedCode ||
    `GRAD.${String(5100 + userDisciplines.length + 1).padStart(5, '0')}`;

  const newDiscipline = {
    id: `disc_${Date.now()}`,
    userId,
    code: nextCode,
    name: trimmedName,
    description:
      trimmedDesc || 'Ementa e tópicos de estudo organizados no StudyHub.',
    color: color || DISCIPLINE_COLORS[0].hex,
  };

  const saved = writeStorage(STORAGE_KEYS.DISCIPLINES, [...all, newDiscipline]);
  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  return { ok: true, discipline: newDiscipline };
}

export function updateDiscipline(
  userId,
  disciplineId,
  { name, description, color, code }
) {
  const trimmedName = (name || '').trim();
  const trimmedDesc = (description || '').trim();
  const trimmedCode = (code || '').trim().toUpperCase();

  const fieldErrors = {};
  if (!trimmedName) {
    fieldErrors.name = 'Informe o nome da disciplina.';
  }

  const all = readStorage(STORAGE_KEYS.DISCIPLINES, []);
  const userDisciplines = all.filter((item) => item.userId === userId);

  if (
    trimmedName &&
    userDisciplines.some(
      (item) =>
        item.id !== disciplineId &&
        item.name.toLowerCase() === trimmedName.toLowerCase()
    )
  ) {
    fieldErrors.name = 'Disciplina já cadastrada.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const updatedAll = all.map((item) => {
    if (item.id !== disciplineId || item.userId !== userId) return item;
    return {
      ...item,
      name: trimmedName,
      description: trimmedDesc,
      color: color || item.color,
      code: trimmedCode || item.code,
    };
  });

  const saved = writeStorage(STORAGE_KEYS.DISCIPLINES, updatedAll);
  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  return {
    ok: true,
    discipline: updatedAll.find((item) => item.id === disciplineId),
  };
}

export function deleteDiscipline(userId, disciplineId) {
  const allDisciplines = readStorage(STORAGE_KEYS.DISCIPLINES, []);
  const allTasks = readStorage(STORAGE_KEYS.TASKS, []);

  const nextDisciplines = allDisciplines.filter(
    (item) => !(item.id === disciplineId && item.userId === userId)
  );
  const nextTasks = allTasks.filter(
    (task) => !(task.disciplineId === disciplineId && task.userId === userId)
  );

  const savedDisc = writeStorage(STORAGE_KEYS.DISCIPLINES, nextDisciplines);
  if (!savedDisc.ok) {
    return { ok: false, message: savedDisc.message };
  }

  const savedTasks = writeStorage(STORAGE_KEYS.TASKS, nextTasks);
  if (!savedTasks.ok) {
    return { ok: false, message: savedTasks.message };
  }

  return { ok: true };
}
