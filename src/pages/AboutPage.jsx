import React from 'react';
import { Link } from 'react-router-dom';

const TEAM_MEMBERS = [
  { initials: 'AR', name: 'Arthur Ronald', role: 'Front-end & UI', color: '#2B44FF' },
  { initials: 'JV', name: 'João Victor', role: 'Modelagem & Front-end', color: '#0F766E' },
  { initials: 'LN', name: 'Lucas Nóbrega', role: 'Arquitetura & Full-stack', color: '#7C3AED' },
  { initials: 'KE', name: 'Karlos Eduardo', role: 'Front-end & QA', color: '#9A3E0A' },
];

export default function AboutPage() {
  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Sobre o StudyHub</h1>
          <p className="page-subtitle">
            Conheça a proposta, os objetivos e a equipe por trás do projeto
          </p>
        </div>
        <Link to="/" className="btn btn-secondary btn-sm">
          ← Voltar ao início
        </Link>
      </header>

      <section className="about-hero">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <img
            src="/img/favicon.svg"
            alt="StudyHub"
            style={{ width: 28, height: 28 }}
          />
          <div>
            <strong style={{ display: 'block', fontSize: '0.95rem' }}>
              StudyHub
            </strong>
            <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
              Organizador de Estudos
            </span>
          </div>
        </div>
        <h2 style={{ margin: '0 0 10px', fontSize: '1.65rem' }}>
          Planejamento acadêmico simples, claro e eficiente.
        </h2>
        <p style={{ margin: 0, color: '#cbd5e1', maxWidth: 680 }}>
          O StudyHub é uma plataforma simples e intuitiva que ajuda estudantes a
          planejar seus estudos, gerenciar disciplinas, tarefas e eventos, e
          acompanhar seu progresso acadêmico em um único ambiente.
        </p>
      </section>

      <div className="two-col-grid" style={{ marginBottom: 20 }}>
        <section className="card" style={{ padding: 22 }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>
            Nosso objetivo
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: '0.88rem',
              color: 'var(--color-text-secondary)',
            }}
          >
            Tornar o planejamento dos estudos mais simples e acessível, reunindo
            recursos que auxiliem o estudante no acompanhamento de sua rotina
            acadêmica com clareza de prazos e prioridades.
          </p>
        </section>

        <section className="card" style={{ padding: 22 }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>Nossa visão</h2>
          <p
            style={{
              margin: 0,
              fontSize: '0.88rem',
              color: 'var(--color-text-secondary)',
            }}
          >
            Contribuir para uma experiência de estudos mais eficiente, ajudando
            estudantes a administrarem melhor suas atividades, suas disciplinas
            e seu tempo ao longo de todo o semestre.
          </p>
        </section>
      </div>

      <section className="card" style={{ padding: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 16,
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: '1.05rem' }}>
              Equipe de desenvolvimento
            </h2>
            <p
              style={{
                margin: '2px 0 0',
                fontSize: '0.8rem',
                color: 'var(--color-text-muted)',
              }}
            >
              UEPB · Campus I · Ciência da Computação · Tecnologias de
              Desenvolvimento de Interface Gráfica (2026/2)
            </p>
          </div>
          <span className="badge badge-blue">Projeto Acadêmico</span>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: 12,
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <span
                className="avatar-circle"
                style={{ backgroundColor: member.color }}
              >
                {member.initials}
              </span>
              <div>
                <strong style={{ display: 'block', fontSize: '0.86rem' }}>
                  {member.name}
                </strong>
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
