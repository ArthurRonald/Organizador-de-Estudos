# StudyHub — Organizador de Estudos

Sistema web para ajudar estudantes a organizar sua rotina acadêmica em um só lugar: gerenciamento de conta, disciplinas, tarefas com prazos, calendário e acompanhamento de progresso.

## Versão Alfa / Esqueleto Codificado (2ª Entrega)

A aplicação foi estruturada em **HTML5**, **CSS3**, **JavaScript (ES6+)** e **React** (com Vite e React Router), seguindo a arquitetura em camadas definida nos diagramas UML e aplicando as determinações pedagógicas da 1ª entrega:

1. **Modais de Confirmação (`ConfirmModal`)** em todas as ações destrutivas (exclusão de conta, disciplina e tarefa).
2. **Feedback Inline nos Formulários** com destaque visual nos campos inválidos e mensagens explicativas abaixo do componente.
3. **Tratamento de Exceções de Armazenamento** (`try/catch` para `QuotaExceededError` na gravação em `localStorage`).

### Organização das Camadas

```text
├── docs/                  # Documentação e diagramas UML da 1ª entrega
├── public/img/            # Identidade visual e ícones SVG do StudyHub
├── src/
│   ├── components/        # Componentes visuais reutilizáveis (View)
│   ├── context/           # Estado compartilhado e integração com serviços (Controller)
│   ├── pages/             # Telas principais fiéis ao protótipo do Figma (View)
│   ├── repositories/      # Persistência em localStorage e dados mockados (Repo)
│   ├── services/          # Regras de negócio e validação inline (Service)
│   └── styles/            # Design tokens, estilos globais e layouts (CSS3)
├── index.html             # Ponto de entrada HTML5
├── package.json           # Dependências React, React Router e Vite
└── vite.config.js         # Configuração do ambiente de desenvolvimento
```

### Como executar localmente

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Tecnologias

* HTML5
* CSS3
* JavaScript (ES6+)
* React & React Router

## Documentação (1ª entrega – modelagem UML)

* `docs/relatorio/`: relatório final (PDF e DOCX)
* `docs/diagrams/Diagramas.drawio`: diagramas editáveis (casos de uso, atividades e sequência)
* `docs/diagrams/figuras/`: imagens dos 19 diagramas usadas no relatório
