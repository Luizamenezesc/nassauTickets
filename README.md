# nassauTickets

Sistema web para gerenciamento de atendimento e controle de tickets em um laboratório de análises clínicas.

## 1. Objetivo

O nassauTickets tem como objetivo organizar o fluxo de atendimento de clientes, permitindo a emissão de tickets, o gerenciamento de filas, a chamada pelos atendentes e a visualização das chamadas em um painel público.

## 2. Funcionalidades

- Emissão de tickets para três tipos de atendimento:
  - SP: Senha Prioritária.
  - SE: Senha para retirada de exames.
  - SG: Senha Geral.
- Organização da fila conforme as regras de prioridade.
- Login de funcionários.
- Seleção de guichê pelo atendente.
- Chamada e segunda chamada de tickets.
- Registro de início e finalização do atendimento.
- Registro de não comparecimento.
- Painel público com as últimas cinco chamadas.
- Aviso sonoro de novas chamadas.
- Cadastro e consulta de funcionários pelo gerente.
- Relatórios diários e mensais para gerentes.

## 3. Tecnologias utilizadas

- React 19
- Vite
- Node.js
- Express
- MySQL 8.0
- HTML
- CSS
- JavaScript
- Git e GitHub

## 4. Estrutura do projeto

```text
nassauTickets/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   └── services/
├── docs/
│   ├── branding/
│   ├── mer/
│   ├── mockups/
│   ├── models/
│   │   └── uml/
│   └── requirements/
├── frontend/
│   └── src/
├── .gitignore
├── LICENSE
└── README.md
```

## 5. Requisitos para execução

- Node.js instalado.
- MySQL Server 8.0 instalado e em execução.
- MySQL Workbench (recomendado).
- Git instalado.

## 6. Configuração do banco de dados

1. Inicie o MySQL Server.
2. Abra o MySQL Workbench e conecte-se ao servidor.
3. Crie o banco de dados:

```sql
CREATE DATABASE nassau_tickets;
```

4. Selecione o banco de dados `nassau_tickets`.
5. Abra o arquivo `backend/database.sql` e execute seu conteúdo no MySQL Workbench para criar as tabelas necessárias.

O sistema utiliza as tabelas `tickets`, `atendentes`, `guiches` e `historico_atendimentos`.

## 7. Configuração do backend

Abra um terminal na pasta raiz do projeto e execute:

```bash
cd backend
npm install
```

Crie um arquivo chamado `.env` dentro da pasta `backend`, com as seguintes variáveis:

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=nassau_tickets
DB_PORT=3306
JWT_SECRET=sua_chave_secreta
MODO_DEMONSTRACAO=false
```

Substitua os valores de exemplo pelas configurações do seu ambiente.

**Modo de funcionamento:**

- `MODO_DEMONSTRACAO=true`: permite demonstrar o sistema fora do horário comercial e impede o encerramento automático da fila.
- `MODO_DEMONSTRACAO=false`: aplica o horário de funcionamento das 07h às 17h e habilita o encerramento diário da fila.

**Importante:** não compartilhe o arquivo `.env` nem envie credenciais para o GitHub.

Para iniciar o backend:

```bash
npm run dev
```

O servidor será executado em:

`http://localhost:3001`

## 8. Configuração do frontend

Abra outro terminal na pasta raiz do projeto e execute:

```bash
cd frontend
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local para acessar a aplicação, geralmente:

`http://localhost:5173`

Caso essa porta esteja ocupada, poderá ser utilizada outra porta indicada pelo Vite.

## 9. Execução do sistema

Para utilizar o sistema, mantenha os seguintes serviços em execução:

1. MySQL Server.
2. Backend Node.js.
3. Frontend React.

A aplicação disponibiliza interfaces para clientes, atendentes e gerentes, conforme as permissões de cada perfil.

## 10. Documentação

A documentação complementar está disponível na pasta `docs/`, incluindo:

- Requisitos funcionais e não funcionais.
- Regras de negócio.
- Modelo Entidade-Relacionamento.
- Diagramas UML.
- Descrição das telas.
- Identidade visual.

## Membros

| Nome | Matrícula | Papel |
|---|---|---|
| Maria Luiza Menezes Cordeiro | 01899275 | Desenvolvedor |
| Matheus Henrique Braga Carvalho | 01901320 | Testador |
| Igor Vitório Ribeiro Coutinho | 01907958 | Scrum Master |
| Simone Cordeiro | 01880148 | Documentador |
| Raul Miguel Souza Brederode | 01624548 | Testador |
| Lucas Henrique Souza da Silva | 01793356 | Desenvolvedor |

## 11. Branches

O projeto utiliza duas branches principais:

- `main`: versão principal e estável.
- `dev`: branch de desenvolvimento.

As alterações são realizadas na branch `dev` e posteriormente integradas à `main` por meio de merge.

## 12. Licença

Este projeto está sob a licença MIT. Consulte o arquivo `LICENSE` para mais informações.
