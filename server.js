// Importa o módulo Express
const express = require("express");

// Criar uma instância do Express, que representa o aplicativo web
const app = express();

// Definir o número da porta onde o servidor vai escutar requisições
const PORT = 8081;

// Inicia o servidor, que fica "escutando" na porta definida
// APP.LISTEN É SEMPRE A ÚLTIMA LINHA DO CÓDIGO
app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
});