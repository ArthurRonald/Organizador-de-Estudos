import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Plus, Search } from 'lucide-react';
import { useStudyHub } from '../context/StudyHubContext';
import { REFERENCE_TODAY } from '../repositories/seedData';
import { formatDueDateLabel } from '../services/taskService';

export default function DashboardPage() {
  const { currentUser, disciplines, tasks, toggleTask } = useStudyHub();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const firstName = currentUser?.name?.trim().split(/\s+/)[0] || 'Estudante';

  const disciplineMap = useMemo(() => {
    const map = {};
    disciplines.forEach((d) => {
      map[d.id] = d;
    });
    return map;
  }, [disciplines]);

  const pendingTasks = useMemo(
    () => tasks.filter((t) => t.status !== 'Concluída'),
    [tasks]
  );
  const completedTasks = useMemo(
    () => tasks.filter((t) => t.status === 'Concluída'),
    [tasks]
  );

  const progressPct =
    tasks.length > 0
      ? Math.round((completedTasks.length / tasks.length) * 100)
      : 0;

  const nextTask = pendingTasks[0] || null;
  const nextDiscipline = nextTask
    ? disciplineMap[nextTask.disciplineId]
    : null;

  const normalizedQuery = search.trim().toLowerCase();

  const visibleDeliveries = useMemo(() => {
    const ordered = [...pendingTasks, ...completedTasks.slice(0, 1)];
    if (!normalizedQuery) return ordered.slice(0, 5);
    return ordered.filter((task) => {
      const discName = disciplineMap[task.disciplineId]?.name || '';
      return (
        task.title.toLowerCase().includes(normalizedQuery) ||
        discName.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [pendingTasks, completedTasks, normalizedQuery, disciplineMap]);

  const visibleDisciplines = useMemo(() => {
    if (!normalizedQuery) return disciplines;
    return disciplines.filter((d) =>
      d.name.toLowerCase().includes(normalizedQuery)
    );
  }, [disciplines, normalizedQuery]);

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Olá, {firstName}</h1>
          <p className="page-subtitle">
            Terça-feira, 01 dez 2026 · Período 2026/2
          </p>
        </div>

        <div className="page-actions">
          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="search"
              className="form-control"
              placeholder="Buscar disciplinas ou tarefas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar disciplinas ou tarefas"
            />
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/tarefas?nova=1')}
          >
            <Plus size={16} />
            Nova tarefa
          </button>
        </div>
      </header>

      <section className="kpi-grid" aria-label="Resumo acadêmico">
        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Disciplinas ativas</span>
            <span className="badge badge-blue">Ativas</span>
          </div>
          <div className="kpi-value">
            {String(disciplines.length).padStart(2, '0')}
          </div>
          <div className="kpi-foot">Semestre 2026/2</div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Tarefas pendentes</span>
            <span className="badge badge-amber">Atenção</span>
          </div>
          <div className="kpi-value">
            {String(pendingTasks.length).padStart(2, '0')}
          </div>
          <div className="kpi-foot">Acompanhe os prazos da semana</div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Concluídas</span>
            <span className="badge badge-green">{progressPct}%</span>
          </div>
          <div className="kpi-value">
            {String(completedTasks.length).padStart(2, '0')}
          </div>
          <div className="kpi-foot">de {tasks.length} tarefas totais</div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Próxima entrega</span>
            <span className="badge badge-red">
              {nextTask?.dueDate === REFERENCE_TODAY ? 'Hoje' : 'Prazo'}
            </span>
          </div>
          <div className="kpi-value" style={{ fontSize: '1.35rem' }}>
            {nextTask
              ? nextTask.dueDate === REFERENCE_TODAY
                ? 'Hoje · 23:59'
                : formatDueDateLabel(nextTask.dueDate)
              : 'Em dia'}
          </div>
          <div className="kpi-foot">
            {nextTask
              ? `${nextTask.title.slice(0, 26)}${
                  nextTask.title.length > 26 ? '...' : ''
                } · ${nextDiscipline?.name || ''}`
              : 'Nenhuma pendência aberta'}
          </div>
        </article>
      </section>

      <div className="dashboard-grid">
        <section className="card">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Próximas entregas</h2>
              <p className="panel-sub">
                Organizadas por prazo · clique para marcar como concluída
              </p>
            </div>
            <Link to="/tarefas" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
              Ver todas →
            </Link>
          </div>

          <div className="panel-body">
            {visibleDeliveries.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
                Nenhuma tarefa encontrada para o filtro aplicado.
              </p>
            ) : (
              <div className="task-mini-list">
                {visibleDeliveries.map((task) => {
                  const disc = disciplineMap[task.disciplineId];
                  const isDone = task.status === 'Concluída';
                  const isToday =
                    !isDone && task.dueDate <= REFERENCE_TODAY;

                  return (
                    <div key={task.id} className="task-mini-row">
                      <div className="task-mini-left">
                        <button
                          type="button"
                          className={`check-circle ${isDone ? 'checked' : ''}`}
                          onClick={() => toggleTask(task.id)}
                          aria-label={
                            isDone
                              ? `Reabrir tarefa ${task.title}`
                              : `Concluir tarefa ${task.title}`
                          }
                        >
                          {isDone && <Check size={13} strokeWidth={3} />}
                        </button>
                        <div style={{ minWidth: 0 }}>
                          <div
                            className={`task-title ${isDone ? 'done' : ''}`}
                          >
                            {task.title}
                          </div>
                          <div className="task-meta">
                            <span
                              className="dot"
                              style={{
                                backgroundColor: disc?.color || '#2b44ff',
                              }}
                            />
                            <span>{disc?.name || 'Sem disciplina'}</span>
                          </div>
                        </div>
                      </div>

                      <span
                        className={`badge ${
                          isDone
                            ? 'badge-green'
                            : isToday
                            ? 'badge-red'
                            : 'badge-slate'
                        }`}
                      >
                        {isDone
                          ? 'Concluída'
                          : formatDueDateLabel(task.dueDate, task.dueTime)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <div>
          <section className="card">
            <div className="panel-header">
              <div>
                <h2 className="panel-title">Minhas disciplinas</h2>
                <p className="panel-sub">Resumo por cadeira do semestre</p>
              </div>
              <Link
                to="/disciplinas"
                style={{ fontSize: '0.84rem', fontWeight: 600 }}
              >
                Gerenciar →
              </Link>
            </div>

            <div className="panel-body">
              {visibleDisciplines.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
                  Nenhuma disciplina cadastrada ainda.
                </p>
              ) : (
                <div className="disc-summary-list">
                  {visibleDisciplines.map((disc) => {
                    const discTasks = tasks.filter(
                      (t) => t.disciplineId === disc.id
                    );
                    const discDone = discTasks.filter(
                      (t) => t.status === 'Concluída'
                    ).length;
                    const discPending = discTasks.length - discDone;

                    return (
                      <div key={disc.id} className="disc-summary-row">
                        <span className="disc-summary-name">
                          <span
                            className="dot"
                            style={{ backgroundColor: disc.color }}
                          />
                          <span>{disc.name}</span>
                        </span>
                        <span className="disc-summary-stats">
                          {discPending}{' '}
                          {discPending === 1 ? 'pendente' : 'pendentes'} ·{' '}
                          {discDone}/{discTasks.length}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <section className="semester-banner" aria-label="Progresso do semestre">
            <div className="semester-banner-top">
              <strong style={{ fontSize: '0.96rem' }}>
                Progresso do semestre
              </strong>
              <span style={{ fontSize: '0.86rem', color: '#93c5fd', fontWeight: 700 }}>
                {progressPct}% concluído
              </span>
            </div>
            <div className="progress-bar-track" style={{ marginBottom: 12 }}>
              <div
                className="progress-bar-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '0.8rem',
                color: '#cbd5e1',
              }}
            >
              {completedTasks.length} de {tasks.length} tarefas finalizadas.
              Continue mantendo o ritmo nas entregas desta semana.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
