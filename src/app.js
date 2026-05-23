const express = require("express");
const app = express();


//Permite receber JSON no corpo das requisições
app.use(express.json());


// Rotas
const signosRoutes = require("./routes/signos.routes");
app.use("/signos", signosRoutes);


// Rota raiz
app.get("/", (req, res) => {
    res.json({mensage: "API de Horóscopo funcionando!"});
});

module.exports = app;