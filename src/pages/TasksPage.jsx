import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  Check,
  Edit3,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import { useStudyHub } from '../context/StudyHubContext';
import { REFERENCE_TODAY } from '../repositories/seedData';
import {
  formatDueDateLabel,
  getDeadlineGroup,
} from '../services/taskService';

export default function TasksPage() {
  const {
    disciplines,
    tasks,
    addTask,
    editTask,
    toggleTask,
    removeTask,
    showToast,
  } = useStudyHub();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState('all');
  const [disciplineFilter, setDisciplineFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');
  const [searchText, setSearchText] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [title, setTitle] = useState('');
  const [disciplineId, setDisciplineId] = useState('');
  const [dueDate, setDueDate] = useState(REFERENCE_TODAY);
  const [description, setDescription] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (searchParams.get('nova') === '1') {
      if (disciplines.length > 0) {
        setEditingTask(null);
        setTitle('');
        setDisciplineId(disciplines[0].id);
        setDueDate('2026-12-12');
        setDescription('');
        setFieldErrors({});
        setFormError('');
        setModalOpen(true);
      } else {
        showToast(
          'Cadastre ao menos uma disciplina antes de criar uma tarefa.',
          'error'
        );
      }
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams, disciplines, showToast]);

  const disciplineMap = useMemo(() => {
    const map = {};
    disciplines.forEach((d) => {
      map[d.id] = d;
    });
    return map;
  }, [disciplines]);

  const pendingCount = useMemo(
    () => tasks.filter((t) => t.status !== 'Concluída').length,
    [tasks]
  );
  const completedCount = useMemo(
    () => tasks.filter((t) => t.status === 'Concluída').length,
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    const list = tasks.filter((task) => {
      if (statusFilter === 'pending' && task.status === 'Concluída') {
        return false;
      }
      if (statusFilter === 'done' && task.status !== 'Concluída') {
        return false;
      }
      if (disciplineFilter !== 'all' && task.disciplineId !== disciplineFilter) {
        return false;
      }
      if (query) {
        const discName = disciplineMap[task.disciplineId]?.name || '';
        const matches =
          task.title.toLowerCase().includes(query) ||
          (task.description || '').toLowerCase().includes(query) ||
          discName.toLowerCase().includes(query);
        if (!matches) return false;
      }
      return true;
    });

    return [...list].sort((a, b) =>
      sortOrder === 'asc'
        ? a.dueDate.localeCompare(b.dueDate)
        : b.dueDate.localeCompare(a.dueDate)
    );
  }, [
    tasks,
    statusFilter,
    disciplineFilter,
    searchText,
    sortOrder,
    disciplineMap,
  ]);

  const groupedTasks = useMemo(() => {
    const groups = {
      today: [],
      week: [],
      upcoming: [],
      done: [],
    };

    filteredTasks.forEach((task) => {
      if (task.status === 'Concluída') {
        groups.done.push(task);
      } else {
        groups[getDeadlineGroup(task.dueDate)].push(task);
      }
    });

    return groups;
  }, [filteredTasks]);

  const openCreateModal = () => {
    if (disciplines.length === 0) {
      showToast(
        'Cadastre ao menos uma disciplina antes de adicionar tarefas.',
        'error'
      );
      navigate('/disciplinas');
      return;
    }
    setEditingTask(null);
    setTitle('');
    setDisciplineId(disciplines[0].id);
    setDueDate('2026-12-12');
    setDescription('');
    setFieldErrors({});
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDisciplineId(task.disciplineId);
    setDueDate(task.dueDate);
    setDescription(task.description || '');
    setFieldErrors({});
    setFormError('');
    setModalOpen(true);
  };

  const handleSaveTask = (event) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError('');

    const payload = { title, disciplineId, dueDate, description };
    const result = editingTask
      ? editTask(editingTask.id, payload)
      : addTask(payload);

    if (!result.ok) {
      if (result.code === 'NEEDS_DISCIPLINE') {
        setModalOpen(false);
        navigate('/disciplinas');
        return;
      }
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      if (result.formError) setFormError(result.formError);
      return;
    }

    setModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    removeTask(deleteTarget.id);
    setDeleteTarget(null);
  };

  // Estado vazio conforme Diagrama de Atividades (Subfluxo Cadastrar Tarefa -> Redirecionado) e Protótipo Figma
  if (disciplines.length === 0) {
    return (
      <div>
        <header className="page-header">
          <div>
            <h1 className="page-title">Tarefas</h1>
            <p className="page-subtitle">
              Cadastre ao menos uma disciplina antes de adicionar tarefas
            </p>
          </div>
          <Link to="/disciplinas" className="btn btn-primary">
            Ir para Disciplinas
          </Link>
        </header>

        <div
          className="alert alert-warning"
          style={{ marginBottom: 24 }}
          role="status"
        >
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <span className="alert-title">Nenhuma disciplina cadastrada</span>
            <span>
              Toda tarefa precisa estar vinculada a uma disciplina. Você será
              redirecionado para a tela de Disciplinas.
            </span>
          </div>
        </div>

        <section className="card empty-state-card">
          <div className="empty-state-icon">
            <BookOpen size={26} />
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>
            Cadastre sua primeira disciplina
          </h2>
          <p
            style={{
              margin: '0 0 22px',
              color: 'var(--color-text-muted)',
              fontSize: '0.9rem',
            }}
          >
            Para organizar suas tarefas e acompanhar prazos de entrega, primeiro
            crie pelo menos uma disciplina na aba Disciplinas.
          </p>
          <div
            style={{ display: 'flex', justifyContent: 'center', gap: 12 }}
          >
            <Link to="/" className="btn btn-secondary">
              Voltar ao início
            </Link>
            <Link to="/disciplinas" className="btn btn-primary">
              Ir para Disciplinas →
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const renderGroup = (label, items, isCritical = false) => {
    if (items.length === 0) return null;
    return (
      <section className="task-group">
        <h2
          className={`task-group-title ${isCritical ? 'critical' : ''}`}
        >
          {label}
        </h2>
        {items.map((task) => {
          const disc = disciplineMap[task.disciplineId];
          const isDone = task.status === 'Concluída';

          return (
            <article key={task.id} className="card task-row-card">
              <div className="task-row-main">
                <button
                  type="button"
                  className={`check-circle ${isDone ? 'checked' : ''}`}
                  style={{ marginTop: 2 }}
                  onClick={() => toggleTask(task.id)}
                  aria-label={
                    isDone
                      ? `Reabrir tarefa ${task.title}`
                      : `Marcar ${task.title} como concluída`
                  }
                >
                  {isDone && <Check size={13} strokeWidth={3} />}
                </button>
                <div style={{ minWidth: 0 }}>
                  <div className={`task-title ${isDone ? 'done' : ''}`}>
                    {task.title}
                  </div>
                  {task.description && (
                    <p className="task-row-desc">{task.description}</p>
                  )}
                </div>
              </div>

              <div className="task-row-right">
                {disc && (
                  <span className="badge badge-slate">
                    <span
                      className="dot"
                      style={{ backgroundColor: disc.color }}
                    />
                    {disc.name}
                  </span>
                )}

                <span
                  className={`task-due-label ${
                    !isDone && isCritical ? 'critical' : ''
                  }`}
                >
                  {isDone
                    ? `Entregue ${formatDueDateLabel(
                        task.completedAt || task.dueDate
                      )}`
                    : formatDueDateLabel(task.dueDate, task.dueTime)}
                </span>

                <div style={{ display: 'flex', gap: 2 }}>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => openEditModal(task)}
                    title={`Editar ${task.title}`}
                    aria-label={`Editar tarefa ${task.title}`}
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn-danger"
                    onClick={() => setDeleteTarget(task)}
                    title={`Excluir ${task.title}`}
                    aria-label={`Excluir tarefa ${task.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    );
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Tarefas</h1>
          <p className="page-subtitle">
            {pendingCount} pendências · {completedCount} concluídas ·
            organizadas automaticamente por prazo
          </p>
        </div>

        <div className="page-actions">
          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="search"
              className="form-control"
              placeholder="Buscar tarefa..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              aria-label="Buscar tarefa"
            />
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={openCreateModal}
          >
            <Plus size={16} />
            Nova tarefa
          </button>
        </div>
      </header>

      <div className="filter-toolbar">
        <div className="tab-pills" role="tablist">
          <button
            type="button"
            className={`tab-pill ${statusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            Todas ({tasks.length})
          </button>
          <button
            type="button"
            className={`tab-pill ${
              statusFilter === 'pending' ? 'active' : ''
            }`}
            onClick={() => setStatusFilter('pending')}
          >
            Pendentes ({pendingCount})
          </button>
          <button
            type="button"
            className={`tab-pill ${statusFilter === 'done' ? 'active' : ''}`}
            onClick={() => setStatusFilter('done')}
          >
            Concluídas ({completedCount})
          </button>
        </div>

        <div className="filter-selects">
          <select
            className="form-control"
            aria-label="Filtrar por disciplina"
            value={disciplineFilter}
            onChange={(e) => setDisciplineFilter(e.target.value)}
          >
            <option value="all">Disciplina: Todas</option>
            {disciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          <select
            className="form-control"
            aria-label="Ordenar por prazo"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Prazo: Mais próximas</option>
            <option value="desc">Prazo: Mais distantes</option>
          </select>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="card" style={{ padding: 32, textAlign: 'center' }}>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            Nenhuma tarefa encontrada para os filtros selecionados.
          </p>
        </div>
      ) : (
        <>
          {renderGroup('HOJE · PRAZO CRÍTICO', groupedTasks.today, true)}
          {renderGroup('ESTA SEMANA', groupedTasks.week)}
          {renderGroup('PRÓXIMAS ENTREGAS', groupedTasks.upcoming)}
          {renderGroup('CONCLUÍDAS RECENTEMENTE', groupedTasks.done)}
        </>
      )}

      <Modal
        isOpen={modalOpen}
        title={editingTask ? 'Editar tarefa' : 'Nova tarefa'}
        subtitle="Defina título, disciplina, data de entrega e detalhes da atividade."
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setModalOpen(false)}
            >
              Cancelar
            </button>
            <button type="submit" form="task-form" className="btn btn-primary">
              {editingTask ? 'Salvar alterações' : 'Adicionar tarefa'}
            </button>
          </>
        }
      >
        <form id="task-form" onSubmit={handleSaveTask} noValidate>
          {formError && (
            <div className="alert alert-error" style={{ marginBottom: 14 }}>
              <AlertCircle size={18} />
              <span>{formError}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="task-title" className="form-label">
              Título da tarefa *
            </label>
            <input
              id="task-title"
              type="text"
              className={`form-control ${
                fieldErrors.title ? 'input-error' : ''
              }`}
              placeholder="Ex: Desenvolver telas HTML5 + CSS3 da 2ª entrega"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (fieldErrors.title) {
                  setFieldErrors((prev) => ({ ...prev, title: '' }));
                }
              }}
            />
            {fieldErrors.title && (
              <span className="field-error">
                <AlertCircle size={13} />
                {fieldErrors.title}
              </span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-disc" className="form-label">
                Disciplina *
              </label>
              <select
                id="task-disc"
                className={`form-control ${
                  fieldErrors.disciplineId ? 'input-error' : ''
                }`}
                value={disciplineId}
                onChange={(e) => {
                  setDisciplineId(e.target.value);
                  if (fieldErrors.disciplineId) {
                    setFieldErrors((prev) => ({ ...prev, disciplineId: '' }));
                  }
                }}
              >
                <option value="">Selecione...</option>
                {disciplines.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
              {fieldErrors.disciplineId && (
                <span className="field-error">
                  <AlertCircle size={13} />
                  {fieldErrors.disciplineId}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="task-date" className="form-label">
                Data de entrega *
              </label>
              <input
                id="task-date"
                type="date"
                className={`form-control ${
                  fieldErrors.dueDate ? 'input-error' : ''
                }`}
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (fieldErrors.dueDate) {
                    setFieldErrors((prev) => ({ ...prev, dueDate: '' }));
                  }
                }}
              />
              {fieldErrors.dueDate && (
                <span className="field-error">
                  <AlertCircle size={13} />
                  {fieldErrors.dueDate}
                </span>
              )}
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 10 }}>
            <label htmlFor="task-desc" className="form-label">
              Descrição (opcional)
            </label>
            <textarea
              id="task-desc"
              rows={3}
              className="form-control"
              placeholder="Implementar formulários semânticos, validações e persistência no localStorage conforme a 1ª entrega."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="alert alert-info" style={{ marginTop: 12 }}>
            <span>
              Status inicial: Pendente · campos Título, Disciplina e Data são
              obrigatórios.
            </span>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title={`Excluir tarefa "${deleteTarget?.title || ''}"?`}
        description="Esta ação não pode ser desfeita. A tarefa será removida permanentemente do armazenamento local."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
