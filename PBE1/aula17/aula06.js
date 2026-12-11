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