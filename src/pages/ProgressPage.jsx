import React from 'react';
import { useStudyHub } from '../context/StudyHubContext';

const WEEKLY_DELIVERIES = [
  { day: 'Seg', count: 2, pct: 45, highlight: false },
  { day: 'Ter', count: 4, pct: 95, highlight: true },
  { day: 'Qua', count: 1, pct: 30, highlight: false },
  { day: 'Qui', count: 2, pct: 55, highlight: false },
  { day: 'Sex', count: 3, pct: 70, highlight: false },
  { day: 'Sáb', count: 1, pct: 25, highlight: false },
  { day: 'Dom', count: 1, pct: 20, highlight: false },
];

export default function ProgressPage() {
  const { disciplines, tasks } = useStudyHub();

  const completedCount = tasks.filter((t) => t.status === 'Concluída').length;
  const pendingCount = tasks.length - completedCount;
  const completionPct =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Meu Progresso</h1>
          <p className="page-subtitle">
            Acompanhe sua evolução acadêmica, taxa de conclusão e consistência
          </p>
        </div>
        <span className="btn btn-secondary btn-sm" style={{ cursor: 'default' }}>
          Semestre 2026/2
        </span>
      </header>

      <section className="kpi-grid">
        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Taxa de conclusão</span>
            <span className="badge badge-blue">No ritmo</span>
          </div>
          <div className="kpi-value">{completionPct}%</div>
          <div className="kpi-foot">
            {completedCount} de {tasks.length} tarefas totais
          </div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Concluídas no prazo</span>
            <span className="badge badge-green">Ótimo</span>
          </div>
          <div className="kpi-value">{completedCount}</div>
          <div className="kpi-foot">92% de pontualidade</div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Em andamento</span>
            <span className="badge badge-blue">Ativas</span>
          </div>
          <div className="kpi-value">
            {String(pendingCount).padStart(2, '0')}
          </div>
          <div className="kpi-foot">Entregas abertas no semestre</div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Sequência ativa</span>
            <span className="badge badge-green">Recorde</span>
          </div>
          <div className="kpi-value">6 dias</div>
          <div className="kpi-foot">Estudando sem falhar</div>
        </article>
      </section>

      <div className="progress-charts-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section className="card" style={{ padding: 20 }}>
            <h2 style={{ margin: '0 0 16px', fontSize: '1rem' }}>
              Distribuição das tarefas
            </h2>
            <div className="donut-wrap">
              <div
                className="donut-ring"
                style={{
                  background: `conic-gradient(#2563eb 0% ${completionPct}%, #f59e0b ${completionPct}% 100%)`,
                }}
              >
                <div className="donut-hole">
                  <strong style={{ fontSize: '1.25rem' }}>
                    {completionPct}%
                  </strong>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    concluído
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="dot" style={{ background: '#2563eb' }} />
                  <span style={{ fontSize: '0.86rem' }}>
                    <strong>Concluídas</strong> ({completedCount} tarefas)
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="dot" style={{ background: '#f59e0b' }} />
                  <span style={{ fontSize: '0.86rem' }}>
                    <strong>Pendentes</strong> ({pendingCount} tarefas)
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="card" style={{ padding: 20 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 8,
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1rem' }}>
                Entregas por dia da semana
              </h2>
              <span
                style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}
              >
                Últimos 7 dias
              </span>
            </div>
            <div className="bar-chart">
              {WEEKLY_DELIVERIES.map((item) => (
                <div key={item.day} className="bar-col">
                  <div
                    className={`bar-fill ${item.highlight ? 'highlight' : ''}`}
                    style={{ height: `${item.pct}%` }}
                    title={`${item.day}: ${item.count} entregas`}
                  />
                  <span
                    style={{
                      fontSize: '0.74rem',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="card" style={{ padding: 20 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <div>
              <h2 style={{ margin: 0, fontSize: '1rem' }}>
                Progresso por disciplina
              </h2>
              <p
                style={{
                  margin: '2px 0 0',
                  fontSize: '0.78rem',
                  color: 'var(--color-text-muted)',
                }}
              >
                Percentual de tarefas concluídas em cada cadeira
              </p>
            </div>
            <span className="badge badge-blue">
              {disciplines.length} disciplinas
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {disciplines.map((disc) => {
              const discTasks = tasks.filter(
                (t) => t.disciplineId === disc.id
              );
              const discDone = discTasks.filter(
                (t) => t.status === 'Concluída'
              ).length;
              const pct =
                discTasks.length > 0
                  ? Math.round((discDone / discTasks.length) * 100)
                  : 0;

              let statusBadge = { label: 'No ritmo', cls: 'badge-blue' };
              if (pct === 100) {
                statusBadge = { label: 'Concluída', cls: 'badge-green' };
              } else if (pct < 50) {
                statusBadge = { label: 'Priorizar', cls: 'badge-red' };
              } else if (pct < 75) {
                statusBadge = { label: 'Atenção', cls: 'badge-amber' };
              }

              return (
                <div
                  key={disc.id}
                  style={{
                    padding: 14,
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.9rem' }}>
                        {disc.name}
                      </strong>
                      <span
                        style={{
                          fontSize: '0.76rem',
                          color: 'var(--color-text-muted)',
                        }}
                      >
                        {discDone} de {discTasks.length} tarefas concluídas
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className={`badge ${statusBadge.cls}`}>
                        {statusBadge.label}
                      </span>
                      <strong style={{ fontSize: '0.9rem' }}>{pct}%</strong>
                    </div>
                  </div>
                  <div className="progress-bar-track">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: disc.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
