

\# Diagramas UML - nassauTickets



\## 1. Diagrama de sequência - Emissão de ticket



Este diagrama representa a interação entre o cliente, a interface do quiosque, a API e o banco de dados durante a emissão de uma senha.



```mermaid

sequenceDiagram

&#x20;   actor Cliente

&#x20;   participant Interface as Quiosque (React)

&#x20;   participant API as Backend (Express)

&#x20;   participant Banco as MySQL



&#x20;   Cliente->>Interface: Seleciona tipo de atendimento

&#x20;   Interface->>API: Solicita emissão do ticket

&#x20;   API->>Banco: Registra novo ticket

&#x20;   Banco-->>API: Retorna ticket criado

&#x20;   API-->>Interface: Retorna número do ticket

&#x20;   Interface-->>Cliente: Exibe senha emitida

```



\## 2. Diagrama de sequência - Atendimento



Este diagrama representa o fluxo de atendimento realizado pelo funcionário.



```mermaid

sequenceDiagram

&#x20;   actor Atendente

&#x20;   participant Interface as Painel do Atendente

&#x20;   participant API as Backend

&#x20;   participant Banco as MySQL

&#x20;   participant Painel as Painel Público



&#x20;   Atendente->>Interface: Realiza login

&#x20;   Interface->>API: Envia usuário e senha

&#x20;   API->>Banco: Valida funcionário

&#x20;   Banco-->>API: Retorna dados do funcionário

&#x20;   API-->>Interface: Autoriza acesso



&#x20;   Atendente->>Interface: Seleciona guichê e chama próximo

&#x20;   Interface->>API: Solicita próximo ticket

&#x20;   API->>Banco: Consulta fila e registra chamada

&#x20;   Banco-->>API: Retorna ticket chamado

&#x20;   API-->>Interface: Exibe ticket

&#x20;   API-->>Painel: Disponibiliza chamada para exibição



&#x20;   Atendente->>Interface: Inicia atendimento

&#x20;   Interface->>API: Solicita início

&#x20;   API->>Banco: Atualiza status e horário

&#x20;   Banco-->>API: Confirma atualização



&#x20;   Atendente->>Interface: Finaliza atendimento

&#x20;   Interface->>API: Solicita finalização

&#x20;   API->>Banco: Registra término

&#x20;   Banco-->>API: Confirma atualização

&#x20;   API-->>Interface: Exibe confirmação

```



\## 3. Diagrama de atividades - Fluxo de atendimento



Este diagrama representa as principais etapas do atendimento, incluindo a possibilidade de segunda chamada e registro de não comparecimento.



```mermaid

flowchart TD

&#x20;   A(\[Início]) --> B\[Cliente seleciona tipo de atendimento]

&#x20;   B --> C\[Sistema emite ticket]

&#x20;   C --> D\[Cliente aguarda na fila]

&#x20;   D --> E\[Atendente realiza login]

&#x20;   E --> F\[Atendente chama próximo ticket]

&#x20;   F --> G\[Cliente é chamado]

&#x20;   G --> H{Cliente compareceu?}

&#x20;   H -- Sim --> I\[Atendente inicia atendimento]

&#x20;   I --> J\[Atendente finaliza atendimento]

&#x20;   J --> K\[Sistema registra conclusão]

&#x20;   K --> L(\[Fim])

&#x20;   H -- Não --> M\[Atendente realiza segunda chamada]

&#x20;   M --> N{Cliente compareceu?}

&#x20;   N -- Sim --> I

&#x20;   N -- Não --> O\[Sistema registra não comparecimento]

&#x20;   O --> L

```



\## 4. Considerações



Os diagramas representam os principais fluxos funcionais do sistema nassauTickets, desde a emissão do ticket até a conclusão ou o registro de não comparecimento.



Eles complementam os requisitos e o modelo entidade-relacionamento do projeto.



