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