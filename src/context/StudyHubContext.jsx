import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  deleteUserAccount,
  getActiveSession,
  loginUser,
  logoutUser,
  registerUser,
  updateUserAccount,
} from '../services/authService';
import {
  createDiscipline,
  deleteDiscipline,
  listDisciplinesByUser,
  updateDiscipline,
} from '../services/disciplineService';
import {
  createTask,
  deleteTask,
  listTasksByUser,
  toggleTaskStatus,
  updateTask,
} from '../services/taskService';

const StudyHubContext = createContext(null);

export function StudyHubProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => getActiveSession());
  const [disciplines, setDisciplines] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const refreshData = useCallback((userId) => {
    if (!userId) {
      setDisciplines([]);
      setTasks([]);
      return;
    }
    setDisciplines(listDisciplinesByUser(userId));
    setTasks(listTasksByUser(userId));
  }, []);

  useEffect(() => {
    refreshData(currentUser?.id);
  }, [currentUser?.id, refreshData]);

  const login = useCallback((credentials) => {
    const result = loginUser(credentials);
    if (result.ok) {
      setCurrentUser(result.user);
    }
    return result;
  }, []);

  const register = useCallback((payload) => {
    return registerUser(payload);
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setCurrentUser(null);
    setDisciplines([]);
    setTasks([]);
  }, []);

  const updateAccount = useCallback(
    (payload) => {
      if (!currentUser) return { ok: false, formError: 'Sessão inválida.' };
      const result = updateUserAccount(currentUser.id, payload);
      if (result.ok) {
        setCurrentUser(result.user);
      }
      return result;
    },
    [currentUser]
  );

  const deleteAccount = useCallback(() => {
    if (!currentUser) return { ok: false, message: 'Sessão inválida.' };
    const result = deleteUserAccount(currentUser.id);
    if (result.ok) {
      setCurrentUser(null);
      setDisciplines([]);
      setTasks([]);
    }
    return result;
  }, [currentUser]);

  const addDiscipline = useCallback(
    (payload) => {
      if (!currentUser) return { ok: false, formError: 'Sessão inválida.' };
      const result = createDiscipline(currentUser.id, payload);
      if (result.ok) {
        refreshData(currentUser.id);
        showToast('Disciplina cadastrada com sucesso.');
      }
      return result;
    },
    [currentUser, refreshData, showToast]
  );

  const editDiscipline = useCallback(
    (disciplineId, payload) => {
      if (!currentUser) return { ok: false, formError: 'Sessão inválida.' };
      const result = updateDiscipline(currentUser.id, disciplineId, payload);
      if (result.ok) {
        refreshData(currentUser.id);
        showToast('Disciplina atualizada com sucesso.');
      }
      return result;
    },
    [currentUser, refreshData, showToast]
  );

  const removeDiscipline = useCallback(
    (disciplineId) => {
      if (!currentUser) return { ok: false, message: 'Sessão inválida.' };
      const result = deleteDiscipline(currentUser.id, disciplineId);
      if (result.ok) {
        refreshData(currentUser.id);
        showToast('Disciplina removida com sucesso.');
      } else {
        showToast(result.message, 'error');
      }
      return result;
    },
    [currentUser, refreshData, showToast]
  );

  const addTask = useCallback(
    (payload) => {
      if (!currentUser) return { ok: false, formError: 'Sessão inválida.' };
      const result = createTask(currentUser.id, payload);
      if (result.ok) {
        refreshData(currentUser.id);
        showToast('Tarefa adicionada com sucesso.');
      }
      return result;
    },
    [currentUser, refreshData, showToast]
  );

  const editTask = useCallback(
    (taskId, payload) => {
      if (!currentUser) return { ok: false, formError: 'Sessão inválida.' };
      const result = updateTask(currentUser.id, taskId, payload);
      if (result.ok) {
        refreshData(currentUser.id);
        showToast('Tarefa atualizada com sucesso.');
      }
      return result;
    },
    [currentUser, refreshData, showToast]
  );

  const toggleTask = useCallback(
    (taskId) => {
      if (!currentUser) return { ok: false, message: 'Sessão inválida.' };
      const result = toggleTaskStatus(currentUser.id, taskId);
      if (result.ok) {
        refreshData(currentUser.id);
        showToast(
          result.status === 'Concluída'
            ? 'Tarefa marcada como concluída com sucesso.'
            : 'Tarefa reaberta como pendente.'
        );
      } else {
        showToast(result.message, 'error');
      }
      return result;
    },
    [currentUser, refreshData, showToast]
  );

  const removeTask = useCallback(
    (taskId) => {
      if (!currentUser) return { ok: false, message: 'Sessão inválida.' };
      const result = deleteTask(currentUser.id, taskId);
      if (result.ok) {
        refreshData(currentUser.id);
        showToast('Tarefa excluída com sucesso.');
      } else {
        showToast(result.message, 'error');
      }
      return result;
    },
    [currentUser, refreshData, showToast]
  );

  const value = useMemo(
    () => ({
      currentUser,
      disciplines,
      tasks,
      toast,
      showToast,
      dismissToast,
      login,
      register,
      logout,
      updateAccount,
      deleteAccount,
      addDiscipline,
      editDiscipline,
      removeDiscipline,
      addTask,
      editTask,
      toggleTask,
      removeTask,
    }),
    [
      currentUser,
      disciplines,
      tasks,
      toast,
      showToast,
      dismissToast,
      login,
      register,
      logout,
      updateAccount,
      deleteAccount,
      addDiscipline,
      editDiscipline,
      removeDiscipline,
      addTask,
      editTask,
      toggleTask,
      removeTask,
    ]
  );

  return (
    <StudyHubContext.Provider value={value}>
      {children}
    </StudyHubContext.Provider>
  );
}

export function useStudyHub() {
  const ctx = useContext(StudyHubContext);
  if (!ctx) {
    throw new Error('useStudyHub deve ser usado dentro de StudyHubProvider.');
  }
  return ctx;
}
