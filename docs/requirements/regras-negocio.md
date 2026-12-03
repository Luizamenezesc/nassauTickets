# Regras de Negócio - nassauTickets

## RN01 - Tipos de Atendimento

O sistema trabalha com três tipos de atendimento:

- **SP - Serviço Prioritário:** atendimento prioritário.
- **SG - Serviço Geral:** atendimento geral.
- **SE - Retirada de Exames:** atendimento para retirada de resultados de exames.

## RN02 - Identificação do Ticket

Cada ticket possui uma identificação única no formato:

`YYMMDD-PPSQ`

Onde:

- `YYMMDD` representa a data da emissão;
- `PP` representa o tipo de atendimento;
- `SQ` representa uma sequência numérica de três dígitos, controlada por tipo de atendimento e por dia.

A sequência deverá ser reiniciada diariamente.

## RN03 - Prioridade de Atendimento

Os tickets deverão ser atendidos respeitando a prioridade definida pelo sistema.

A ordem de prioridade é:

1. SP - Serviço Prioritário;
2. SE - Retirada de Exames;
3. SG - Serviço Geral.

## RN04 - Alternância das Filas

A sequência geral de atendimento deverá seguir a lógica:

`SP → SE/SG → SP → SE/SG`

Quando uma fila estiver vazia, o sistema deverá considerar as demais filas que ainda possuem tickets disponíveis.

## RN05 - Chamada do Cliente

O atendente deverá chamar o próximo cliente por meio do sistema.

O sistema deverá registrar a primeira chamada, incluindo a data e o horário.

## RN06 - Segunda Chamada

Caso o cliente não compareça após a primeira chamada, o sistema deverá permitir uma segunda chamada.

A segunda chamada deverá ser registrada com data e horário.

## RN07 - Ticket Não Compareceu

Caso o cliente não compareça após as duas chamadas, o atendente poderá registrar o ticket com o status `NAO_COMPARECEU`.

O registro deverá ser mantido para consulta e auditoria.

## RN08 - Horário de Funcionamento

O horário de funcionamento do laboratório será das **07:00 às 17:00**.

Os atendimentos que estiverem em andamento deverão ser concluídos.

Os tickets que permanecerem aguardando ao final do horário deverão ser descartados, recebendo o status `DESCARTADA`.

O modo de demonstração poderá ser ativado por configuração para permitir testes fora do horário de funcionamento.

## RN09 - Painel de Atendimento

O painel deverá apresentar os cinco últimos tickets chamados.

O painel deverá mostrar o número do ticket, tipo de atendimento, status e guichê.

As chamadas deverão ser atualizadas periodicamente e anunciadas por áudio.

## RN10 - Atendimento no Guichê

Cada atendimento deverá estar associado a um atendente e a um guichê.

O sistema deverá registrar o início e o término do atendimento.

## RN11 - Acesso dos Atendentes

O acesso dos atendentes deverá ser realizado por meio de autenticação.

O sistema deverá possuir perfis de atendente e gerente.

O gerente deverá ter acesso às funcionalidades administrativas e aos relatórios.

## RN12 - Atendimento do Cliente

O cliente deverá utilizar o sistema de forma anônima por meio de um quiosque ou totem para solicitar seu ticket.

Não deverá ser necessário realizar login para emissão do ticket.

## RN13 - Relatórios

O sistema deverá permitir a geração de relatórios diários e mensais.

Os relatórios deverão apresentar informações relacionadas aos tickets emitidos, atendidos e não comparecidos, além de informações por tipo de atendimento e tempo médio de serviço.

## RN14 - Auditoria

O sistema deverá registrar informações dos atendimentos para fins de auditoria.

Deverão ser registrados:

- Atendente;
- Guichê;
- Ticket;
- Primeira chamada;
- Segunda chamada;
- Início do atendimento;
- Término do atendimento;
- Status final do ticket.

## RN15 - Concorrência

O sistema deverá considerar situações em que dois ou mais atendentes tentem chamar o próximo ticket simultaneamente.

Um mesmo ticket não deverá ser atribuído a mais de um atendente.

A implementação utiliza transações e bloqueios de registros no banco de dados para reduzir o risco de chamadas duplicadas.

## RN16 - Tickets Não Atendidos

Tickets que não forem atendidos após as duas chamadas previstas poderão ser registrados com o status `NAO_COMPARECEU`.

## RN17 - Encerramento do Expediente

Ao final do horário de funcionamento, os atendimentos que estiverem em andamento deverão ser concluídos.

Os tickets que permanecerem aguardando deverão ser descartados, recebendo o status `DESCARTADA`.

## RN18 - Controle de Atendimento

O sistema deverá manter os registros necessários para acompanhar o fluxo dos tickets desde sua emissão até o atendimento, não comparecimento ou descarte.

## RN19 - Dados para Métricas

O sistema deverá armazenar informações que permitam calcular métricas de atendimento, incluindo:

- Quantidade de tickets emitidos;
- Quantidade de tickets atendidos;
- Quantidade de tickets não comparecidos;
- Quantidade de tickets descartados;
- Tempo médio de atendimento.

## RN20 - Segurança e Privacidade

O sistema deverá considerar mecanismos de segurança, controle de acesso e proteção das informações, incluindo os requisitos relacionados à Lei Geral de Proteção de Dados (LGPD).

As senhas dos atendentes deverão ser armazenadas de forma protegida, e as configurações sensíveis deverão ser mantidas em variáveis de ambiente.