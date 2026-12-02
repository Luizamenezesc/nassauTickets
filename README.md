

\# nassauTickets



Sistema web para gerenciamento de atendimento e controle de tickets em um laboratório de análises clínicas.



\## 1. Objetivo



O nassauTickets tem como objetivo organizar o fluxo de atendimento de clientes, permitindo a emissão de tickets, o gerenciamento de filas, a chamada pelos atendentes e a visualização das chamadas em um painel público.



\## 2. Funcionalidades



\- Emissão de tickets para três tipos de atendimento:

&#x20; - SP: Serviço Prioritário.

&#x20; - SE: Retirada de Exames.

&#x20; - SG: Serviço Geral.

\- Organização da fila conforme as regras de prioridade.

\- Login de funcionários.

\- Seleção de guichê pelo atendente.

\- Chamada e segunda chamada de tickets.

\- Registro de início e finalização do atendimento.

\- Registro de não comparecimento.

\- Painel público com as últimas chamadas.

\- Aviso sonoro de novas chamadas.

\- Cadastro e consulta de funcionários pelo gerente.

\- Relatórios diários e mensais para gerentes.



\## 3. Tecnologias utilizadas



\- React

\- Vite

\- Node.js

\- Express

\- MySQL

\- HTML

\- CSS

\- JavaScript

\- Git e GitHub



\## 4. Estrutura do projeto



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



\## 5. Requisitos para execução



\- Node.js instalado.

\- MySQL Server instalado e em execução.

\- Git instalado.



\## 6. Configuração do banco de dados



1\. Abra o MySQL Workbench.

2\. Crie o banco de dados chamado `nassau\_tickets`.

3\. Execute os comandos SQL de criação das tabelas disponibilizados na documentação do projeto.



\## 7. Configuração do backend



Abra um terminal na pasta `backend`:



```bash

cd backend

npm install

```



Configure o arquivo `.env` dentro da pasta `backend`, utilizando as variáveis:



```env

DB\_HOST=localhost

DB\_USER=seu\_usuario

DB\_PASSWORD=sua\_senha

DB\_NAME=nassau\_tickets

DB\_PORT=3306

JWT\_SECRET=sua\_chave\_secreta

```



Substitua os valores de exemplo pelas configurações do seu ambiente. Não compartilhe nem envie o arquivo `.env` ao GitHub.



Para iniciar o backend:



```bash

npm run dev

```



O servidor será executado em:



`http://localhost:3001`



\## 8. Configuração do frontend



Abra outro terminal na pasta `frontend`:



```bash

cd frontend

npm install

npm run dev

```



O Vite exibirá no terminal o endereço local para acessar a aplicação, geralmente:



`http://localhost:5173`



Caso essa porta esteja ocupada, poderá ser utilizada outra porta indicada pelo Vite.



\## 9. Execução do sistema



Para utilizar o sistema, mantenha o MySQL e o backend em execução e inicie o frontend em outro terminal.



O sistema disponibiliza interfaces para clientes, atendentes e gerentes, conforme as permissões de cada perfil.



\## 10. Documentação



A documentação complementar está disponível na pasta `docs/`, incluindo:



\- Requisitos funcionais e não funcionais.

\- Regras de negócio.

\- Modelo Entidade-Relacionamento.

\- Diagramas UML.

\- Descrição das telas.

\- Identidade visual.



\## 11. Integrantes da equipe



| Nome | Matrícula | Função |

|---|---|---|

| Maria Luiza Menezes Cordeiro | 01899275 | Desenvolvedor |

| Matheus Henrique Braga Carvalho | 01901320 | Testador |

| Igor Vitório Ribeiro Coutinho | 01907958 | Scrum Master |

| Simone Cordeiro | 01880148 | Documentador |

| Raul Miguel Souza Brederode | 01624548 | Testador |

| Lucas Henrique Souza da Silva | 01793356 | Desenvolvedor |



\## 12. Branches



O projeto utiliza duas branches principais:



\- `main`: versão principal e estável.

\- `dev`: branch de desenvolvimento.



As alterações são realizadas na branch `dev` e posteriormente integradas à `main`.



\## 13. Licença



Este projeto está sob a licença MIT. Consulte o arquivo `LICENSE` para mais informações.



