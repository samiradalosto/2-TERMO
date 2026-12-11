const fs = require('node:fs');
const path = require('node:path');

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarmaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    //gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.");

    //Dados para iniciar a gravação
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: "Usinagem", status:"operacional"},
    {id: 2, nome: "Fresadora Ferramenteira", setor: "Usinagem", status:"manutencao"},
    {id: 3, nome: "prensa 50T", setor: "Estamparia", status:"operacional"}
]
}

// const fs = require('node:fs');
// const path = require('node:path');

// const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// function salvarMaquinas(maquinas) {
//     // O JSON.stringify transforma a lista em texto organizado (o 2 serve pra dar espaco e deixar legivel)
//     const jsonTexto = JSON.stringify(maquinas, null, 2);

//     // O writefilesync grava o texto no arquivo e apaga o que tinha antes
//     fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8')
//     console.log("Base de dados atualizada no disco com sucesso.")
// }

// const dadosIniciais = [
//     {id: 1, nome: "Torno CNC", setor: "Usinagem", status: "Operacional"},
//     {id: 2, nome: "Fresadora", setor: "Usinagem", status: "Em Manutenção"},
//     {id: 3, nome: "Prensa 50T", setor: "Estamparia", status: "Operacional"}
// ]

// salvarMaquinas(dadosIniciais);

// module.exports = {
//     salvarMaquinas
// };

// //   Obs: Se bater aquela duvida do que algum comando faz nos proximos arquivos, e so voltar aqui no aula01 pra relembrar!