import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useStudyHub } from '../context/StudyHubContext';
import { REFERENCE_TODAY } from '../repositories/seedData';

const WEEKDAYS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

const MONTHS_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

export default function CalendarPage() {
  const { disciplines, tasks, toggleTask } = useStudyHub();
  const navigate = useNavigate();

  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(11); // 0-indexed -> 11 = Dezembro
  const [selectedDay, setSelectedDay] = useState(REFERENCE_TODAY);

  const disciplineMap = useMemo(() => {
    const map = {};
    disciplines.forEach((d) => {
      map[d.id] = d;
    });
    return map;
  }, [disciplines]);

  const calendarDays = useMemo(() => {
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(
        day
      ).padStart(2, '0')}`;
      cells.push({ day, iso });
    }
    return cells;
  }, [year, month]);

  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach((task) => {
      if (!map[task.dueDate]) map[task.dueDate] = [];
      map[task.dueDate].push(task);
    });
    return map;
  }, [tasks]);

  const selectedDayTasks = tasksByDate[selectedDay] || [];

  const upcomingMonthTasks = useMemo(() => {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    return tasks.filter(
      (t) => t.dueDate.startsWith(prefix) && t.status !== 'Concluída'
    );
  }, [tasks, year, month]);

  const goPrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setYear(2026);
    setMonth(11);
    setSelectedDay(REFERENCE_TODAY);
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Calendário</h1>
          <p className="page-subtitle">
            Visualize seus prazos de tarefas e compromissos acadêmicos no mês
          </p>
        </div>

        <div className="page-actions">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={goPrevMonth}
              aria-label="Mês anterior"
            >
              <ChevronLeft size={16} />
            </button>
            <span
              className="btn btn-secondary btn-sm"
              style={{ cursor: 'default', minWidth: 140 }}
            >
              {MONTHS_PT[month]} {year}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={goNextMonth}
              aria-label="Próximo mês"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={goToday}
          >
            Hoje
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => navigate('/tarefas?nova=1')}
          >
            <Plus size={16} />
            Nova tarefa
          </button>
        </div>
      </header>

      <div className="calendar-layout">
        <section className="card" style={{ overflow: 'hidden' }}>
          <div className="calendar-grid">
            {WEEKDAYS.map((wd) => (
              <div key={wd} className="calendar-weekday">
                {wd}
              </div>
            ))}

            {calendarDays.map((cell, idx) => {
              if (!cell) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="calendar-day"
                    style={{ background: '#f8fafc', cursor: 'default' }}
                  />
                );
              }

              const dayTasks = tasksByDate[cell.iso] || [];
              const isToday = cell.iso === REFERENCE_TODAY;
              const isSelected = cell.iso === selectedDay;

              return (
                <div
                  key={cell.iso}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedDay(cell.iso)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedDay(cell.iso);
                    }
                  }}
                  className={`calendar-day ${isToday ? 'today' : ''} ${
                    isSelected ? 'selected' : ''
                  }`}
                >
                  <span className="calendar-day-num">{cell.day}</span>
                  {dayTasks.slice(0, 2).map((task) => {
                    const disc = disciplineMap[task.disciplineId];
                    return (
                      <span
                        key={task.id}
                        className="calendar-event-pill"
                        style={{
                          backgroundColor: `${disc?.color || '#2b44ff'}1a`,
                          color: disc?.color || '#2b44ff',
                        }}
                      >
                        {task.title}
                      </span>
                    );
                  })}
                  {dayTasks.length > 2 && (
                    <span
                      style={{
                        fontSize: '0.68rem',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      +{dayTasks.length - 2} mais
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div>
          <section className="card" style={{ padding: 20, marginBottom: 16 }}>
            <h2 style={{ margin: '0 0 4px', fontSize: '1.05rem' }}>
              Dia selecionado: {selectedDay.split('-').reverse().join('/')}
            </h2>
            <p
              style={{
                margin: '0 0 16px',
                fontSize: '0.8rem',
                color: 'var(--color-text-muted)',
              }}
            >
              {selectedDayTasks.length}{' '}
              {selectedDayTasks.length === 1
                ? 'entrega agendada'
                : 'entregas agendadas'}
            </p>

            {selectedDayTasks.length === 0 ? (
              <p
                style={{
                  margin: 0,
                  fontSize: '0.86rem',
                  color: 'var(--color-text-muted)',
                }}
              >
                Nenhuma tarefa agendada para esta data.
              </p>
            ) : (
              selectedDayTasks.map((task) => {
                const disc = disciplineMap[task.disciplineId];
                const isDone = task.status === 'Concluída';
                return (
                  <div
                    key={task.id}
                    style={{
                      padding: 12,
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--color-border)',
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: '0.76rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: 4,
                      }}
                    >
                      <span
                        className="dot"
                        style={{ backgroundColor: disc?.color || '#2b44ff' }}
                      />
                      <span>{disc?.name}</span>
                    </div>
                    <strong
                      style={{ display: 'block', fontSize: '0.92rem', marginBottom: 8 }}
                    >
                      {task.title}
                    </strong>
                    <button
                      type="button"
                      className={`btn btn-sm btn-block ${
                        isDone ? 'btn-secondary' : 'btn-primary'
                      }`}
                      onClick={() => toggleTask(task.id)}
                    >
                      {isDone ? 'Reabrir tarefa' : 'Marcar como concluída'}
                    </button>
                  </div>
                );
              })
            )}
          </section>

          <section className="card" style={{ padding: 20 }}>
            <h2 style={{ margin: '0 0 12px', fontSize: '0.98rem' }}>
              Próximas datas em {MONTHS_PT[month]}
            </h2>
            {upcomingMonthTasks.length === 0 ? (
              <p
                style={{
                  margin: 0,
                  fontSize: '0.84rem',
                  color: 'var(--color-text-muted)',
                }}
              >
                Sem pendências para este mês.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {upcomingMonthTasks.map((task) => {
                  const disc = disciplineMap[task.disciplineId];
                  return (
                    <div
                      key={task.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontSize: '0.82rem',
                      }}
                    >
                      <span
                        className="dot"
                        style={{ backgroundColor: disc?.color || '#2b44ff' }}
                      />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <strong style={{ display: 'block' }}>{task.title}</strong>
                        <span style={{ color: 'var(--color-text-muted)' }}>
                          {disc?.name} · {task.dueDate.split('-').reverse().join('/')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
