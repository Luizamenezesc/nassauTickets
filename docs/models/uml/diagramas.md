# Diagramas UML - nassauTickets

## 1. Diagrama de sequência - Emissão de ticket

Este diagrama representa a interação entre o cliente, a interface do quiosque, a API e o banco de dados durante a emissão de um ticket.

```mermaid
sequenceDiagram
    actor Cliente
    participant Interface as Quiosque (React)
    participant API as Backend (Express)
    participant Banco as MySQL

    Cliente->>Interface: Seleciona tipo de atendimento
    Interface->>API: Solicita emissão do ticket
    API->>Banco: Registra novo ticket
    Banco-->>API: Retorna ticket criado
    API-->>Interface: Retorna número do ticket
    Interface-->>Cliente: Exibe senha emitida
```

## 2. Diagrama de sequência - Atendimento

Este diagrama representa o fluxo de atendimento realizado pelo funcionário.

```mermaid
sequenceDiagram
    actor Atendente
    participant Interface as Painel do Atendente
    participant API as Backend
    participant Banco as MySQL
    participant Painel as Painel Público

    Atendente->>Interface: Realiza login
    Interface->>API: Envia usuário e senha
    API->>Banco: Valida funcionário
    Banco-->>API: Retorna dados do funcionário
    API-->>Interface: Autoriza acesso

    Atendente->>Interface: Seleciona guichê e chama próximo
    Interface->>API: Solicita próximo ticket
    API->>Banco: Consulta fila e registra chamada
    Banco-->>API: Retorna ticket chamado
    API-->>Interface: Exibe ticket

    Interface->>API: Consulta últimas chamadas
    API->>Banco: Busca últimos tickets chamados
    Banco-->>API: Retorna chamadas
    API-->>Painel: Disponibiliza dados para exibição

    Atendente->>Interface: Solicita segunda chamada
    Interface->>API: Envia solicitação
    API->>Banco: Registra segunda chamada
    Banco-->>API: Confirma atualização

    Atendente->>Interface: Inicia atendimento
    Interface->>API: Solicita início
    API->>Banco: Atualiza status e horário
    Banco-->>API: Confirma atualização

    Atendente->>Interface: Finaliza atendimento
    Interface->>API: Solicita finalização
    API->>Banco: Registra término
    Banco-->>API: Confirma atualização
    API-->>Interface: Exibe confirmação
```

## 3. Diagrama de atividades - Fluxo de atendimento

Este diagrama representa as principais etapas do atendimento, incluindo a segunda chamada e o registro de não comparecimento.

```mermaid
flowchart TD
    A([Início]) --> B[Cliente seleciona tipo de atendimento]
    B --> C[Sistema emite ticket]
    C --> D[Cliente aguarda na fila]
    D --> E[Atendente realiza login]
    E --> F[Atendente chama próximo ticket]
    F --> G[Cliente é chamado]
    G --> H{Cliente compareceu?}

    H -- Sim --> I[Atendente inicia atendimento]
    I --> J[Atendente finaliza atendimento]
    J --> K[Sistema registra conclusão]
    K --> L([Fim])

    H -- Não --> M[Atendente realiza segunda chamada]
    M --> N{Cliente compareceu?}
    N -- Sim --> I
    N -- Não --> O[Sistema registra NAO_COMPARECEU]
    O --> L
```

## 4. Diagrama de atividades - Encerramento do expediente

Este diagrama representa o encerramento diário da fila, considerando os atendimentos em andamento e os tickets que permanecem aguardando.

```mermaid
flowchart TD
    A([Início do encerramento]) --> B{Existe atendimento em andamento?}
    B -- Sim --> C[Permite concluir o atendimento]
    C --> B
    B -- Não --> D[Busca tickets aguardando]
    D --> E[Atualiza status para DESCARTADA]
    E --> F([Fim])
```

## 5. Considerações

Os diagramas representam os principais fluxos funcionais do sistema nassauTickets, desde a emissão do ticket até a conclusão do atendimento, o registro de não comparecimento e o encerramento diário da fila.

Eles complementam os requisitos funcionais, as regras de negócio e o modelo entidade-relacionamento do projeto.