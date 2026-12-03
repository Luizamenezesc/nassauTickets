# Modelo Entidade-Relacionamento (MER) - nassauTickets

## 1. Descrição

O banco de dados do sistema nassauTickets utiliza quatro tabelas principais: `atendentes`, `guiches`, `tickets` e `historico_atendimentos`.

O modelo permite registrar os tickets emitidos, controlar os atendimentos, identificar os funcionários responsáveis e armazenar os dados de cada chamada.

## 2. Entidades e atributos

### ATENDENTES

- `id` (PK): identificador do atendente.
- `nome`: nome do funcionário.
- `usuario`: nome de usuário único.
- `senha`: senha armazenada em formato protegido por hash.
- `perfil`: ATENDENTE ou GERENTE.
- `ativo`: indica se o funcionário está ativo.

### GUICHES

- `id` (PK): identificador do guichê.
- `numero`: número único do guichê.
- `descricao`: descrição do guichê.
- `ativo`: indica se o guichê está ativo.

### TICKETS

- `id` (PK): identificador do ticket.
- `numero`: identificação única do ticket.
- `tipo`: SP, SE ou SG.
- `status`: situação atual do ticket.
- `data_emissao`: data e hora de emissão.
- `data_primeira_chamada`: data e hora da primeira chamada.
- `data_segunda_chamada`: data e hora da segunda chamada.
- `data_inicio_atendimento`: início do atendimento.
- `data_fim_atendimento`: término do atendimento.

Os possíveis status são:

- `AGUARDANDO`
- `CHAMADA`
- `CHAMADA_NOVAMENTE`
- `EM_ATENDIMENTO`
- `ATENDIDA`
- `NAO_COMPARECEU`
- `DESCARTADA`

### HISTORICO_ATENDIMENTOS

- `id` (PK): identificador do histórico.
- `ticket_id` (FK, UNIQUE): ticket relacionado.
- `atendente_id` (FK): atendente responsável, podendo ser nulo.
- `guiche_id` (FK): guichê utilizado, podendo ser nulo.
- `data_primeira_chamada`: registro da primeira chamada.
- `data_segunda_chamada`: registro da segunda chamada.
- `data_inicio`: início do atendimento.
- `data_fim`: término do atendimento.
- `status`: situação registrada no histórico.

## 3. Relacionamentos

- **TICKETS e HISTORICO_ATENDIMENTOS:** um ticket pode possuir zero ou um registro de histórico. Cada registro de histórico pertence a um único ticket.
- **ATENDENTES e HISTORICO_ATENDIMENTOS:** um atendente pode estar associado a vários registros de histórico. Cada registro pode estar associado a um atendente.
- **GUICHES e HISTORICO_ATENDIMENTOS:** um guichê pode estar associado a vários registros de histórico. Cada registro pode estar associado a um guichê.

## 4. Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    ATENDENTES ||--o{ HISTORICO_ATENDIMENTOS : realiza
    GUICHES ||--o{ HISTORICO_ATENDIMENTOS : utiliza
    TICKETS ||--o| HISTORICO_ATENDIMENTOS : possui

    ATENDENTES {
        int id PK
        varchar nome
        varchar usuario
        varchar senha
        enum perfil
        boolean ativo
    }

    GUICHES {
        int id PK
        int numero
        varchar descricao
        boolean ativo
    }

    TICKETS {
        int id PK
        varchar numero
        enum tipo
        enum status
        datetime data_emissao
        datetime data_primeira_chamada
        datetime data_segunda_chamada
        datetime data_inicio_atendimento
        datetime data_fim_atendimento
    }

    HISTORICO_ATENDIMENTOS {
        int id PK
        int ticket_id FK
        int atendente_id FK
        int guiche_id FK
        datetime data_primeira_chamada
        datetime data_segunda_chamada
        datetime data_inicio
        datetime data_fim
        varchar status
    }
```

## 5. Considerações Finais

O modelo permite relacionar os tickets aos seus históricos de atendimento, identificando os atendentes e guichês envolvidos.

A tabela `historico_atendimentos` centraliza os registros necessários para acompanhar as chamadas, o início e o término dos atendimentos, além de auxiliar na geração de relatórios e auditorias.

As chaves primárias e estrangeiras garantem a identificação e o relacionamento entre os registros das tabelas.