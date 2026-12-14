# StudyHub — Organizador de Estudos

Sistema web desenvolvido na disciplina **Tecnologias de Desenvolvimento de Interface Gráfica (TDIG)** — Bacharelado em Ciência da Computação (UEPB, Campus I) — para ajudar estudantes a organizar sua rotina acadêmica em um só lugar: gerenciamento de conta, disciplinas, tarefas com prazos, calendário e acompanhamento de progresso.

---

## Links da 2ª Entrega

- **Protótipo Navegável & Style Guide (Figma):** https://www.figma.com/design/YKZp6af4US2wA1Ysj3g60P
- **Relatório Técnico e Diagramas UML (PDF):** `docs/relatorio/Relatorio_TDIG_FINAL.pdf`

---

## Versão Alfa / Esqueleto Codificado (2ª Entrega)

A aplicação foi estruturada em **HTML5**, **CSS3**, **JavaScript (ES6+)** e **React** (com **Vite** e **React Router**), alinhada ao Style Guide do Figma (`Cobalt Indigo #2B44FF`, `Alabaster #F6F7FB`, `Navy #0F172A`, `Plus Jakarta Sans` + `Inter`, contraste auditado **WCAG 2.1 AA/AAA**) e aplicando integralmente as determinações pedagógicas da 1ª entrega:

1. **Modais de Confirmação (`ConfirmModal`)** em todas as ações destrutivas (exclusão de conta, disciplina e tarefa).
2. **Feedback Inline nos Formulários** com borda destacada e mensagem explicativa abaixo do campo inválido, preservando os dados digitados.
3. **Tratamento de Exceções de Armazenamento** (`try/catch` capturando `QuotaExceededError` no `localStorage`) e **sincronização entre abas** via evento `storage`.

### Organização das Camadas

```text
├── docs/
│   ├── diagrams/              # Diagramas UML editáveis (.drawio) e 20 PNGs (fig01..fig20)
│   └── relatorio/             # Relatório técnico atualizado da 2ª entrega (PDF e DOCX)
├── public/img/                # Identidade visual e ícones SVG do StudyHub
├── src/
│   ├── components/            # Componentes visuais reutilizáveis (View: AppLayout, Modal, ConfirmModal, Toast)
│   ├── context/               # Estado compartilhado, sincronização entre abas e integração (Controller/ViewModel)
│   ├── pages/                 # 10 telas fiéis ao protótipo do Figma (View)
│   ├── repositories/          # Persistência em localStorage com QuotaExceededError e dados mockados (Repo)
│   ├── services/              # Regras de negócio e validação inline (auth, discipline, task, contact)
│   └── styles/                # Design tokens WCAG AA+, estilos globais, topbar/sidebar e páginas (CSS3)
├── index.html                 # Ponto de entrada HTML5 (Plus Jakarta Sans + Inter)
├── package.json               # Dependências React, React Router, Lucide e Vite
└── vite.config.js             # Configuração do servidor de desenvolvimento e build
```

---

## Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js** versão **18 ou superior** (recomendado: Node 20 LTS)
- **npm** (já acompanha a instalação do Node.js)

### Passo a passo

1. **Acesse a pasta do repositório:**
   ```bash
   cd OrganizadorDeEstudos
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento (Vite):**
   ```bash
   npm run dev
   ```

4. **Abra no navegador:**
   - Acesse o endereço exibido no terminal (por padrão: **`http://localhost:5173`**).
   - **Conta demo (dados mockados já carregados):**
     - **E-mail:** `estudante.demo@studyhub.edu.br`
     - **Senha:** `studyhub123`
   - Você também pode criar uma nova conta pela aba **Criar conta** (`/cadastro`).

### Build de produção e pré-visualização

```bash
npm run build
npm run preview
```

---

## Tecnologias Utilizadas

- **HTML5** (marcação semântica e acessibilidade ARIA)
- **CSS3** (design tokens em `:root`, Grid, Flexbox e responsividade)
- **JavaScript (ES6+)** (ES Modules, validações, `localStorage` e evento `storage`)
- **React 18**, **React Router 6**, **Lucide React** e **Vite 6**

---

## Documentação (1ª e 2ª Entrega — Modelagem UML)

- `docs/relatorio/Relatorio_TDIG_FINAL.pdf` (e `.docx`): documentação técnica completa com o refinamento dos diagramas da 1ª entrega e o **Diagrama de Classes focado na GUI**.
- `docs/diagrams/figuras/`: imagens dos **20 diagramas** (`fig01.png` a `fig20.png` — Casos de Uso, Atividades com *merge nodes* e modais de confirmação, Sequência Conceitual e Diagrama de Classes).
- `docs/diagrams/Diagramas.drawio`: arquivo fonte editável no Draw.io.

---

## Equipe (UEPB — Campus I · Ciência da Computação)

- Arthur Ronald Soares Evaristo
- João Victor Guimarães Irineu
- Karlos Eduardo Saraiva da Silva
- Lucas Nóbrega de Araújo
