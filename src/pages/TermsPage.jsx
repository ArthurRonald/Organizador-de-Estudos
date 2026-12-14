import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CLAUSES = [
  {
    num: '01',
    title: 'Aceitação dos termos',
    text: 'Ao acessar e utilizar o StudyHub, o usuário declara estar de acordo com estes Termos de Uso e com as condições aqui descritas.',
  },
  {
    num: '02',
    title: 'Uso da plataforma',
    text: 'O StudyHub é uma plataforma destinada à organização de estudos, permitindo o gerenciamento de disciplinas, tarefas, eventos e progresso acadêmico.',
  },
  {
    num: '03',
    title: 'Responsabilidades do usuário',
    text: 'O usuário é responsável pelas informações inseridas na plataforma e pelo uso adequado de seus recursos, não sendo permitido utilizá-lo para atividades ilícitas.',
  },
  {
    num: '04',
    title: 'Conteúdo inserido pelo usuário',
    text: 'O usuário permanece responsável pelos conteúdos, anotações e materiais que cadastrar no sistema, devendo possuir os direitos necessários para utilizá-los.',
  },
  {
    num: '05',
    title: 'Conta e segurança',
    text: 'Ao criar uma conta na plataforma, o estudante deve manter seus dados de acesso em segurança e não compartilhar suas credenciais com terceiros.',
  },
  {
    num: '06',
    title: 'Disponibilidade e alterações',
    text: 'O StudyHub poderá passar por manutenções ou atualizações acadêmicas, e estes Termos de Uso poderão ser revisados para acompanhar novas funcionalidades.',
  },
  {
    num: '07',
    title: 'Propriedade intelectual',
    text: 'O nome, identidade visual, layout e código desenvolvidos para o StudyHub pertencem aos seus respectivos responsáveis acadêmicos.',
  },
  {
    num: '08',
    title: 'Alterações nos termos',
    text: 'Estes Termos de Uso poderão ser atualizados para refletir melhorias na plataforma ou novos requisitos da disciplina.',
  },
  {
    num: '09',
    title: 'Contato',
    text: 'Em caso de dúvidas ou sugestões relacionadas aos Termos de Uso, utilize os canais disponibilizados na aba Contato.',
  },
  {
    num: '10',
    title: 'Vigência',
    text: 'Estes termos entram em vigor a partir de sua publicação na plataforma.',
  },
];

export default function TermsPage() {
  const [activeNum, setActiveNum] = useState('01');

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Termos de Uso</h1>
          <p className="page-subtitle">
            Vigência a partir de 2026 · regras de utilização da plataforma
            StudyHub
          </p>
        </div>
        <Link to="/" className="btn btn-secondary btn-sm">
          ← Voltar ao início
        </Link>
      </header>

      <div className="terms-layout">
        <aside className="card" style={{ padding: 14 }}>
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--color-text-muted)',
              padding: '4px 8px 10px',
            }}
          >
            Índice das cláusulas
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {CLAUSES.map((clause) => (
              <a
                key={clause.num}
                href={`#clausula-${clause.num}`}
                onClick={() => setActiveNum(clause.num)}
                className={`nav-item ${
                  activeNum === clause.num ? 'active' : ''
                }`}
                style={{ fontSize: '0.82rem', padding: '7px 10px' }}
              >
                {Number(clause.num)}. {clause.title}
              </a>
            ))}
          </nav>
        </aside>

        <section className="card" style={{ padding: 24 }}>
          {CLAUSES.map((clause) => (
            <article
              key={clause.num}
              id={`clausula-${clause.num}`}
              style={{ marginBottom: 22 }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                <span className="badge badge-blue">{clause.num}</span>
                <h2 style={{ margin: 0, fontSize: '1rem' }}>
                  {clause.title}
                </h2>
              </div>
              <p
                style={{
                  margin: '0 0 0 38px',
                  fontSize: '0.88rem',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {clause.text}
              </p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
