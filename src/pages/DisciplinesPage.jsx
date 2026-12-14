import React, { useMemo, useState } from 'react';
import { AlertCircle, Edit3, Plus, Search, Trash2 } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import { useStudyHub } from '../context/StudyHubContext';
import { DISCIPLINE_COLORS } from '../repositories/seedData';

export default function DisciplinesPage() {
  const {
    disciplines,
    tasks,
    addDiscipline,
    editDiscipline,
    removeDiscipline,
  } = useStudyHub();

  const [filterText, setFilterText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDiscipline, setEditingDiscipline] = useState(null);

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState(DISCIPLINE_COLORS[0].hex);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredDisciplines = useMemo(() => {
    const query = filterText.trim().toLowerCase();
    if (!query) return disciplines;
    return disciplines.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query) ||
        d.code.toLowerCase().includes(query)
    );
  }, [disciplines, filterText]);

  const openCreateModal = () => {
    setEditingDiscipline(null);
    setName('');
    setCode('');
    setDescription('');
    setColor(DISCIPLINE_COLORS[0].hex);
    setFieldErrors({});
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (discipline) => {
    setEditingDiscipline(discipline);
    setName(discipline.name);
    setCode(discipline.code || '');
    setDescription(discipline.description || '');
    setColor(discipline.color || DISCIPLINE_COLORS[0].hex);
    setFieldErrors({});
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setFieldErrors({});
    setFormError('');

    const payload = { name, description, color, code };
    const result = editingDiscipline
      ? editDiscipline(editingDiscipline.id, payload)
      : addDiscipline(payload);

    if (!result.ok) {
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      if (result.formError) setFormError(result.formError);
      return;
    }

    setModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    removeDiscipline(deleteTarget.id);
    setDeleteTarget(null);
  };

  const linkedTasksCount = deleteTarget
    ? tasks.filter((t) => t.disciplineId === deleteTarget.id).length
    : 0;

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Disciplinas</h1>
          <p className="page-subtitle">
            {disciplines.length}{' '}
            {disciplines.length === 1
              ? 'disciplina cadastrada'
              : 'disciplinas cadastradas'}{' '}
            · organize suas cadeiras do semestre
          </p>
        </div>

        <div className="page-actions">
          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="search"
              className="form-control"
              placeholder="Filtrar disciplina por nome..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              aria-label="Filtrar disciplina por nome"
            />
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={openCreateModal}
          >
            <Plus size={16} />
            Nova disciplina
          </button>
        </div>
      </header>

      <section className="disciplines-grid" aria-label="Lista de disciplinas">
        {filteredDisciplines.map((disc) => {
          const discTasks = tasks.filter((t) => t.disciplineId === disc.id);
          const doneCount = discTasks.filter(
            (t) => t.status === 'Concluída'
          ).length;
          const pendingCount = discTasks.length - doneCount;
          const pct =
            discTasks.length > 0
              ? Math.round((doneCount / discTasks.length) * 100)
              : 0;

          return (
            <article key={disc.id} className="card discipline-card">
              <div
                className="discipline-accent"
                style={{ backgroundColor: disc.color }}
              />
              <div className="discipline-body">
                <div className="discipline-head">
                  <span className="discipline-code">{disc.code}</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => openEditModal(disc)}
                      title={`Editar ${disc.name}`}
                      aria-label={`Editar disciplina ${disc.name}`}
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn-danger"
                      onClick={() => setDeleteTarget(disc)}
                      title={`Excluir ${disc.name}`}
                      aria-label={`Excluir disciplina ${disc.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <h2 className="discipline-title">{disc.name}</h2>
                <p className="discipline-desc">{disc.description}</p>

                <div className="discipline-foot">
                  <div className="discipline-foot-meta">
                    <span>
                      {pendingCount}{' '}
                      {pendingCount === 1 ? 'pendente' : 'pendentes'} ·{' '}
                      {doneCount}{' '}
                      {doneCount === 1 ? 'concluída' : 'concluídas'}
                    </span>
                    <strong style={{ color: 'var(--color-text)' }}>
                      {pct}%
                    </strong>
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
              </div>
            </article>
          );
        })}

        <button
          type="button"
          className="discipline-add-card"
          onClick={openCreateModal}
        >
          <Plus size={24} />
          <strong style={{ fontSize: '0.96rem', color: 'var(--color-text)' }}>
            Nova disciplina
          </strong>
          <span style={{ fontSize: '0.82rem' }}>
            Adicione outra cadeira do semestre
          </span>
        </button>
      </section>

      <Modal
        isOpen={modalOpen}
        title={
          editingDiscipline ? 'Editar disciplina' : 'Cadastrar disciplina'
        }
        subtitle="Preencha o nome e uma descrição para organizar suas tarefas."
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
            <button
              type="submit"
              form="discipline-form"
              className="btn btn-primary"
            >
              Salvar disciplina
            </button>
          </>
        }
      >
        <form id="discipline-form" onSubmit={handleSave} noValidate>
          {formError && (
            <div className="alert alert-error" style={{ marginBottom: 14 }}>
              <AlertCircle size={18} />
              <span>{formError}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="disc-name" className="form-label">
              Nome da disciplina *
            </label>
            <input
              id="disc-name"
              type="text"
              className={`form-control ${
                fieldErrors.name ? 'input-error' : ''
              }`}
              placeholder="Ex: Sistemas Operacionais"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: '' }));
                }
              }}
            />
            {fieldErrors.name && (
              <span className="field-error">
                <AlertCircle size={13} />
                {fieldErrors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="disc-code" className="form-label">
              Código (opcional)
            </label>
            <input
              id="disc-code"
              type="text"
              className="form-control"
              placeholder="Ex: GRAD.05155"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="disc-desc" className="form-label">
              Descrição (opcional)
            </label>
            <textarea
              id="disc-desc"
              rows={3}
              className="form-control"
              placeholder="Processos, threads, escalonamento, gerência de memória e sistemas de arquivos."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 10 }}>
            <span className="form-label">Cor de identificação</span>
            <div className="color-swatches">
              {DISCIPLINE_COLORS.map((swatch) => (
                <button
                  key={swatch.id}
                  type="button"
                  aria-label={`Cor ${swatch.label}`}
                  className={`color-swatch ${
                    color === swatch.hex ? 'selected' : ''
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                  onClick={() => setColor(swatch.hex)}
                />
              ))}
            </div>
          </div>

          <div className="alert alert-info" style={{ marginTop: 12 }}>
            <span>
              Validação: nome obrigatório e sem duplicidade no cadastro.
            </span>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title={`Excluir disciplina "${deleteTarget?.name || ''}"?`}
        description={
          linkedTasksCount > 0
            ? `Esta ação não pode ser desfeita. A disciplina e ${linkedTasksCount} tarefa(s) vinculada(s) serão removidas do armazenamento local.`
            : 'Esta ação não pode ser desfeita. A disciplina será removida permanentemente do armazenamento local.'
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
