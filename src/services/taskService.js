/**
 * Serviço de Tarefas (Camada Service)
 * Implementa validações dos Quadros 5 e 6 do relatório UML e ordenação por prazo.
 */

import { REFERENCE_TODAY } from '../repositories/seedData';
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
} from '../repositories/storageRepo';
import { listDisciplinesByUser } from './disciplineService';

function isValidIsoDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

export function listTasksByUser(userId) {
  const all = readStorage(STORAGE_KEYS.TASKS, []);
  return all
    .filter((item) => item.userId === userId)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

export function createTask(userId, { title, disciplineId, dueDate, description }) {
  const disciplines = listDisciplinesByUser(userId);
  if (disciplines.length === 0) {
    return {
      ok: false,
      code: 'NEEDS_DISCIPLINE',
      formError:
        'Cadastre ao menos uma disciplina antes de adicionar tarefas.',
    };
  }

  const trimmedTitle = (title || '').trim();
  const trimmedDesc = (description || '').trim();

  const fieldErrors = {};
  if (!trimmedTitle) {
    fieldErrors.title = 'Informe o título da tarefa.';
  }
  if (!disciplineId || !disciplines.some((d) => d.id === disciplineId)) {
    fieldErrors.disciplineId = 'Selecione uma disciplina.';
  }
  if (!isValidIsoDate(dueDate)) {
    fieldErrors.dueDate = 'Data de entrega inválida.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const all = readStorage(STORAGE_KEYS.TASKS, []);
  const newTask = {
    id: `task_${Date.now()}`,
    userId,
    disciplineId,
    title: trimmedTitle,
    description: trimmedDesc,
    dueDate,
    dueTime: '23:59',
    status: 'Pendente',
  };

  const saved = writeStorage(STORAGE_KEYS.TASKS, [...all, newTask]);
  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  return { ok: true, task: newTask };
}

export function updateTask(
  userId,
  taskId,
  { title, disciplineId, dueDate, description }
) {
  const disciplines = listDisciplinesByUser(userId);
  const trimmedTitle = (title || '').trim();
  const trimmedDesc = (description || '').trim();

  const fieldErrors = {};
  if (!trimmedTitle) {
    fieldErrors.title = 'Informe o título da tarefa.';
  }
  if (!disciplineId || !disciplines.some((d) => d.id === disciplineId)) {
    fieldErrors.disciplineId = 'Selecione uma disciplina.';
  }
  if (!isValidIsoDate(dueDate)) {
    fieldErrors.dueDate = 'Data de entrega inválida.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const all = readStorage(STORAGE_KEYS.TASKS, []);
  const updatedAll = all.map((task) => {
    if (task.id !== taskId || task.userId !== userId) return task;
    return {
      ...task,
      title: trimmedTitle,
      disciplineId,
      dueDate,
      description: trimmedDesc,
    };
  });

  const saved = writeStorage(STORAGE_KEYS.TASKS, updatedAll);
  if (!saved.ok) {
    return { ok: false, formError: saved.message };
  }

  return {
    ok: true,
    task: updatedAll.find((item) => item.id === taskId),
  };
}

export function toggleTaskStatus(userId, taskId) {
  const all = readStorage(STORAGE_KEYS.TASKS, []);
  let nextStatus = 'Pendente';

  const updatedAll = all.map((task) => {
    if (task.id !== taskId || task.userId !== userId) return task;
    nextStatus = task.status === 'Concluída' ? 'Pendente' : 'Concluída';
    return {
      ...task,
      status: nextStatus,
      completedAt:
        nextStatus === 'Concluída'
          ? REFERENCE_TODAY
          : undefined,
    };
  });

  const saved = writeStorage(STORAGE_KEYS.TASKS, updatedAll);
  if (!saved.ok) {
    return { ok: false, message: saved.message };
  }

  return { ok: true, status: nextStatus };
}

export function deleteTask(userId, taskId) {
  const all = readStorage(STORAGE_KEYS.TASKS, []);
  const nextTasks = all.filter(
    (task) => !(task.id === taskId && task.userId === userId)
  );

  const saved = writeStorage(STORAGE_KEYS.TASKS, nextTasks);
  if (!saved.ok) {
    return { ok: false, message: saved.message };
  }

  return { ok: true };
}

export function formatDueDateLabel(dueDate, dueTime = '23:59') {
  if (!dueDate) return '';
  if (dueDate === REFERENCE_TODAY) {
    return `Hoje · ${dueTime}`;
  }
  const [year, month, day] = dueDate.split('-');
  const months = [
    'jan',
    'fev',
    'mar',
    'abr',
    'mai',
    'jun',
    'jul',
    'ago',
    'set',
    'out',
    'nov',
    'dez',
  ];
  const monthLabel = months[Number(month) - 1] || month;
  return `${day} ${monthLabel} ${year}`;
}

export function getDeadlineGroup(dueDate) {
  if (!dueDate) return 'upcoming';
  if (dueDate <= REFERENCE_TODAY) return 'today';
  const todayMs = new Date(`${REFERENCE_TODAY}T00:00:00`).getTime();
  const dueMs = new Date(`${dueDate}T00:00:00`).getTime();
  const diffDays = Math.round((dueMs - todayMs) / (1000 * 60 * 60 * 24));
  if (diffDays <= 7) return 'week';
  return 'upcoming';
}
