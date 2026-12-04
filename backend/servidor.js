//obrigatório ter essas primeiras linhas
//imports 
import express from "express";
import {fileURLToPath} from "node:url";
import {manipuladorLeads, manipuladorManutencao} from "./Manipulador/manipulador.js"

//Configurações do servidor
export const app = express();
app.use(express.json());

//coisa nova - fazer o back ver o front
//caminho absoluta da pasta front
const pastaFront = fileURLToPath( new URL ("../frontend/", import.meta.url));

//serve arquivos estáticos da pasta frontend, como HTML, CSS e JS 
app.use(express.static(pastaFront));

//Urlencoded é necessário paraprocessar dados de formulário enviados via PC
app.use(express.urlencoded({extended: true}));

//rotas
//1 - Bem vindo -LP
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

//2 - Post do leads
app.post("/inscrever", async (req, res)=>{
    try{
        const lead = await manipuladorLeads(req.body);
        res.status(201).json({mensagem: "Cadastro Realizado com sucesso!"})
    }
    catch(error){
        res.status(400).json ({error: error.message });
        //para o desenvolvedor
        console.log("erro"), error
    }
});

//post do formulário de manutenção
app.post("/manutencao", async (req,res) =>{
    try{
        const manutencao = await manipuladorManutencao(req.body)
        res.status(201).json({mensagem: "Entrada de manutenção realizada com sucesso!"})

    }
    catch(error){
        res.status(400).json ({error: error.message });
        //para o desenvolvedor
        console.log("erro"), error
    }
})

//funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

