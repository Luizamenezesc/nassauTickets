
CREATE DATABASE IF NOT EXISTS nassau_tickets;

USE nassau_tickets;

-- Tabela de atendentes
CREATE TABLE IF NOT EXISTS atendentes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    perfil ENUM('ATENDENTE', 'GERENTE') NOT NULL DEFAULT 'ATENDENTE',
    ativo BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- Tabela de guichês
CREATE TABLE IF NOT EXISTS guiches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero INT NOT NULL UNIQUE,
    descricao VARCHAR(100),
    ativo TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB;

-- Tabela de tickets
CREATE TABLE IF NOT EXISTS tickets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero VARCHAR(20) NOT NULL UNIQUE,
    tipo ENUM('SP', 'SE', 'SG') NOT NULL,
    status ENUM(
        'AGUARDANDO',
        'CHAMADA',
        'CHAMADA_NOVAMENTE',
        'EM_ATENDIMENTO',
        'ATENDIDA',
        'NAO_COMPARECEU',
        'DESCARTADA'
    ) NOT NULL DEFAULT 'AGUARDANDO',
    data_emissao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_primeira_chamada DATETIME,
    data_segunda_chamada DATETIME,
    data_inicio_atendimento DATETIME,
    data_fim_atendimento DATETIME
) ENGINE=InnoDB;

-- Histórico de atendimentos
CREATE TABLE IF NOT EXISTS historico_atendimentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ticket_id INT NOT NULL,
    atendente_id INT,
    guiche_id INT,
    data_primeira_chamada DATETIME,
    data_segunda_chamada DATETIME,
    data_inicio DATETIME,
    data_fim DATETIME,
    status VARCHAR(30) NOT NULL,

    CONSTRAINT unique_ticket_historico UNIQUE (ticket_id),

    FOREIGN KEY (ticket_id) REFERENCES tickets(id),
    FOREIGN KEY (atendente_id) REFERENCES atendentes(id),
    FOREIGN KEY (guiche_id) REFERENCES guiches(id)
) ENGINE=InnoDB;

-- Cadastro inicial dos guichês
INSERT IGNORE INTO guiches (numero, descricao, ativo)
VALUES
    (1, 'Guichê 1', TRUE),
    (2, 'Guichê 2', TRUE),
    (3, 'Guichê 3', TRUE);
