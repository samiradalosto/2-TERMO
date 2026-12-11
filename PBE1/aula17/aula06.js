const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

// Trecho base para carregamento do array json 
function carregandoDados(){
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim())return [];
    return JSON.parse(texto);
}
function salvarMaquinas(maquinas){
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}
// trecho de atualização (update) ↓
function atualizar(id, novoStatus) {
    const maquina = maquinas.find((m) => m.id === id);

    if (!maquina) {
        console.warn(`[AVISO] Maquina com id ${id} nao foi encontrada`);
        return false;
    }
    const statusAnterios = maquina.status;
    maquina.status = novoStatus ; //faz a alteração em memória
    

    salvarMaquinas(maquinas); //Grava no disco
    console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);
    return true;
}

// teste
console.log("=== Teste exercicio 6: atualizar Status ===");
atualizarStatus(2,  "operacional"); //Atualizar a máquina id 2
atualizarStatus(999, "operacional"); //testa um id não existente


// const fs = require('node:fs');
// const path = require('node:path');


// const lista = path.join(__dirname, 'maquinas.json');

// function carregarDados() {
//     if (!fs.existsSync(lista)) {
//         return[];
//     }
//     const texto = fs.readFileSync(lista, 'utf-8');
//     if (!texto.trim()) {
//         return[];
//     }
//     return JSON.parse(texto);

//     function salvarMaquinas(maquinas) {
//         // Transforma o array em texto JSON organizado e grava no arquivo
//         fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
//     }
// }

// const {carregarDados} = require("./aula01");

// function adicionarMaquinaComValidacao(novaMaquina) {
//     const maquinas = carregarDados();

//     // O some checa o array todo e devolve true se achar algum id igual
//     const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

//     if (idJaExiste) {
//         console.error(`[Erro] Operacao cancelada: Já existe uma maquina com o ID ${novaMaquina.id}.`)
//         return false
//     }
//     // O push joga a maquina nova pro final da lista antes de salvar
//     maquinas.push(novaMaquina);
//     salvarMaquinas(maquinas);
//     console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
//     return true;
// }

// adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "Operacional"}); // Deve Falhar
// adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "Operacional"}) // Deve salvar


// //   Obs: Se bater aquela duvida do que algum comando faz nos proximos arquivos, e so voltar aqui no aula01 pra relembrar!