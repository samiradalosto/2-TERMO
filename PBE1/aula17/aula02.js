const busca = require('./aula1')

function buscarPorId(maquinas, id){
    const encontrada = maquinas.find((m) => m.id === id);
    return encontrada ?? null;
}

const lista = carregarDados();

const busca1 = buscarPorId(lista, 2);
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontarda")

const busca2 = buscarporId(lista, 2);
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquinas nao encontrada.");
