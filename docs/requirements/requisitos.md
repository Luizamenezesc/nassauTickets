# Requisitos do Sistema - nassauTickets

## 1. Descrição do Sistema

O nassauTickets é um Sistema de Controle de Atendimento para um Laboratório de Análises Clínicas.

O sistema tem como objetivo controlar a emissão, organização, chamada e atendimento de tickets dos clientes, além de disponibilizar informações sobre o atendimento e permitir a geração de relatórios.

O sistema possui três agentes principais:

- **AS - Agente Sistema:** responsável pelo funcionamento do sistema, banco de dados, emissão de tickets, atualização do painel e comunicação com atendentes e clientes.
- **AA - Agente Atendente:** responsável por chamar o próximo cliente e realizar o atendimento no guichê.
- **AC - Agente Cliente:** cliente que utiliza o sistema de forma anônima por meio de um quiosque ou totem para retirar seu ticket.

## 2. Tipos de Tickets

O sistema trabalha com três tipos de tickets:

- **SP - Serviço Prioritário**
- **SG - Serviço Geral**
- **SE - Retirada de Exames**

Os tickets possuem uma identificação única seguindo o formato:

`YYMMDD-PPSQ`

Onde:

- `YYMMDD` representa a data da emissão;
- `PP` representa o tipo do ticket;
- `SQ` representa uma sequência numérica de três dígitos do dia, por tipo de atendimento.

## 3. Regras de Atendimento

A ordem de prioridade dos tickets segue as regras definidas na especificação:

1. SP - Serviço Prioritário
2. SE - Retirada de Exames
3. SG - Serviço Geral

A sequência geral de atendimento considera a seguinte lógica:

**SP → SE/SG → SP → SE/SG**

O sistema controla as filas e seleciona o próximo ticket conforme as regras de prioridade. Quando uma fila estiver vazia, o sistema deverá selecionar tickets das demais filas disponíveis.

## 4. Chamada dos Tickets

O atendente utiliza o sistema para chamar o próximo cliente.

O sistema registra as chamadas realizadas. Caso um ticket não seja atendido após duas chamadas, poderá ser marcado como não compareceu (`NAO_COMPARECEU`).

O sistema também registra as informações necessárias para auditoria do atendimento.

## 5. Horário de Funcionamento

O sistema considera o horário de funcionamento do laboratório das **07:00 às 17:00**.

Os atendimentos que estiverem em andamento deverão ser concluídos.

Os tickets que permanecerem aguardando ao final do horário de funcionamento deverão ser descartados, recebendo o status `DESCARTADA`.

O sistema possui um modo de demonstração configurável para permitir a realização de testes fora do horário de funcionamento.

## 6. Painel de Atendimento

O sistema possui um painel para apresentação das chamadas realizadas.

O painel apresenta os **cinco últimos tickets chamados**, exibindo o número do ticket, tipo, status e guichê.

O painel também utiliza recurso de áudio para anunciar as chamadas realizadas.

## 7. Usuários e Acesso

O sistema permite acesso autenticado para os atendentes.

O cliente utiliza o sistema de forma anônima por meio do quiosque ou totem para emissão do ticket.

Existe suporte a perfis de atendente e gerente, sendo o gerente responsável pelas funcionalidades administrativas e relatórios.

## 8. Relatórios

O sistema permite a geração de relatórios diários e mensais.

Os relatórios apresentam informações como:

- Quantidade de tickets emitidos;
- Quantidade de tickets atendidos;
- Informações por tipo de atendimento;
- Detalhes dos atendimentos;
- Tempo médio de atendimento;
- Informações para auditoria.

## 9. Auditoria

O sistema registra informações relacionadas aos atendimentos para possibilitar auditoria.

Os registros de auditoria consideram:

- Atendente;
- Guichê;
- Ticket;
- Primeira chamada;
- Segunda chamada;
- Início do atendimento;
- Término do atendimento.

## 10. Concorrência

O sistema considera situações em que mais de um atendente tente chamar o próximo ticket simultaneamente.

A implementação utiliza transações e bloqueio de registros no banco de dados para reduzir o risco de que o mesmo ticket seja atribuído a mais de um atendente.

## 11. Desempenho e Disponibilidade

O sistema utiliza conexão com banco de dados MySQL por