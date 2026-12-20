# CafeLab — Guia Interativo de Métodos de Café

Este projeto é o **MVP** desenvolvido para a disciplina **Desenvolvimento Front-end Avançado**, utilizando **React**, **Vite** e **React Router**.

O objetivo é aplicar na prática os conceitos de componentização, gerenciamento de estados e roteamento de páginas em uma aplicação interativa. O **CafeLab** auxilia na escolha e no preparo de 7 métodos clássicos de café (Hario V60, Prensa Francesa, Espresso, Cafeteira Moka, Coador Melitta, Coador de Pano e Café Turco), oferecendo busca filtrável, calculadora reativa de proporção (café × água) e passo a passo guiado com cronômetro.

## Funcionalidades e Estrutura

- **Catálogo e filtros:** busca por texto e filtro por dificuldade com leitura simulada a partir do arquivo local `src/dadosCafe.json`.
- **Calculadora de extração:** recalcula automaticamente o volume total de água e cada etapa conforme o peso e a proporção escolhidas.
- **Preparo guiado:** cronômetro controlado que acompanha cada etapa da extração e exibe o progresso visual.
- **Minhas Receitas:** salvamento de métodos favoritos com persistência.
- **Navegação e usabilidade:** rotas dinâmicas com React Router (`useParams`, `useNavigate` e `useLocation`), página de erro `404`, indicadores de carregamento, alertas contextuais, tooltips, modal de confirmação e layout responsivo em CSS puro.

### Organização dos arquivos (`src/`)

- `components/`: componentes reutilizáveis (`Header`, `Button`, `MethodCard`, `SearchBar`, `InfoTooltip`, `FeedbackAlert`, `Loader`, `ConfirmModal`).
- `pages/`: páginas da aplicação (`Home`, `MethodDetail`, `GuidedBrew`, `Favorites`, `NotFound`).
- `dadosCafe.json`: base de dados local que simula as respostas de um servidor.
- `App.jsx`: configuração das rotas e estado compartilhado de favoritos.
- `index.css`: estilização global e responsividade em CSS puro.

## Como executar

Será necessário ter o [Node.js (versão 20 ou superior, com npm)](https://nodejs.org/en/download/) instalado.

Após clonar o repositório, acesse o diretório raiz do projeto pelo terminal para executar os comandos abaixo.

```bash
npm install
```
Verifique se sma pasta chamada node_modules foi criada.

Para executar:

```bash
npm run dev
```

Abra o endereço http://localhost:3042/ no navegador.
