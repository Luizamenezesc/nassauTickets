

\# Modelo Entidade-Relacionamento (MER) - nassauTickets



\## 1. Descrição



O banco de dados do sistema nassauTickets utiliza quatro tabelas principais: atendentes, guiches, tickets e historico\_atendimentos.



O modelo permite registrar os tickets emitidos, controlar os atendimentos, identificar os funcionários responsáveis e armazenar os dados de cada chamada.



\## 2. Entidades e atributos



\### ATENDENTES

\- id (PK): identificador do atendente.

\- nome: nome do funcionário.

\- usuario: nome de usuário único.

\- senha: senha armazenada em formato protegido.

\- perfil: ATENDENTE ou GERENTE.

\- ativo: indica se o funcionário está ativo.



\### GUICHES

\- id (PK): identificador do guichê.

\- numero: número único do guichê.

\- descricao: descrição do guichê.

\- ativo: indica se o guichê está ativo.



\### TICKETS

\- id (PK): identificador do ticket.

\- numero: identificação única do ticket.

\- tipo: SP, SE ou SG.

\- status: situação atual do ticket.

\- data\_emissao: data e hora de emissão.

\- data\_primeira\_chamada: data e hora da primeira chamada.

\- data\_segunda\_chamada: data e hora da segunda chamada.

\- data\_inicio\_atendimento: início do atendimento.

\- data\_fim\_atendimento: término do atendimento.



\### HISTORICO\_ATENDIMENTOS

\- id (PK): identificador do histórico.

\- ticket\_id (FK, UNIQUE): ticket relacionado.

\- atendente\_id (FK): atendente responsável.

\- guiche\_id (FK): guichê utilizado.

\- data\_primeira\_chamada: registro da primeira chamada.

\- data\_segunda\_chamada: registro da segunda chamada.

\- data\_inicio: início do atendimento.

\- data\_fim: término do atendimento.

\- status: situação registrada no histórico.



\## 3. Relacionamentos



\- TICKETS e HISTORICO\_ATENDIMENTOS: um ticket pode possuir zero ou um registro de histórico. Cada registro de histórico pertence a um único ticket.

\- ATENDENTES e HISTORICO\_ATENDIMENTOS: um atendente pode estar associado a vários registros de histórico. Cada registro pode estar associado a um atendente.

\- GUICHES e HISTORICO\_ATENDIMENTOS: um guichê pode estar associado a vários registros de histórico. Cada registro pode estar associado a um guichê.



\## 4. Diagrama Entidade-Relacionamento



```mermaid

erDiagram

&#x20;   ATENDENTES ||--o{ HISTORICO\_ATENDIMENTOS : realiza

&#x20;   GUICHES ||--o{ HISTORICO\_ATENDIMENTOS : utiliza

&#x20;   TICKETS ||--o| HISTORICO\_ATENDIMENTOS : possui



&#x20;   ATENDENTES {

&#x20;       int id PK

&#x20;       varchar nome

&#x20;       varchar usuario

&#x20;       varchar senha

&#x20;       enum perfil

&#x20;       boolean ativo

&#x20;   }



&#x20;   GUICHES {

&#x20;       int id PK

&#x20;       int numero

&#x20;       varchar descricao

&#x20;       boolean ativo

&#x20;   }



&#x20;   TICKETS {

&#x20;       int id PK

&#x20;       varchar numero

&#x20;       enum tipo

&#x20;       enum status

&#x20;       datetime data\_emissao

&#x20;       datetime data\_primeira\_chamada

&#x20;       datetime data\_segunda\_chamada

&#x20;       datetime data\_inicio\_atendimento

&#x20;       datetime data\_fim\_atendimento

&#x20;   }



&#x20;   HISTORICO\_ATENDIMENTOS {

&#x20;       int id PK

&#x20;       int ticket\_id FK

&#x20;       int atendente\_id FK

&#x20;       int guiche\_id FK

&#x20;       datetime data\_primeira\_chamada

&#x20;       datetime data\_segunda\_chamada

&#x20;       datetime data\_inicio

&#x20;       datetime data\_fim

&#x20;       varchar status

&#x20;   }

```



\## 5. Considerações finais



O modelo permite relacionar os tickets aos seus históricos de atendimento, identificando os atendentes e guichês envolvidos.



A tabela historico\_atendimentos centraliza os registros necessários para acompanhar as chamadas, o início e o término dos atendimentos, além de auxiliar na geração de relatórios e auditorias.



