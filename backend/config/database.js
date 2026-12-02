require("dotenv").config();

const mysql = require("mysql2");

const conexao = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

conexao.getConnection((erro, connection) => {
    if (erro) {
        console.error("Erro ao conectar ao MySQL:", erro.message);
        return;
    }

    console.log("Conectado ao banco de dados nassau_tickets!");
    connection.release();
});

module.exports = conexao;