const fs = require('node:fs');
const path = require('node:path');
const { salvarMaquinas } = require('./aula4')

const lista = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    if (!fs.existsSync(lista)) {
        return []
    }
    const texto = fs.readFileSync(lista, 'utf-8');
    if (!texto.trim()) {
        return [];
    }
    return JSON.parse(texto);
}

    function adicionarMaquinaComValidacao(novaMaquina) {
        const maquinas = carregarDados;

        //Verificar se existe o mesmo ID:
        const idJaexiste = maquinas.some((m) => m.id === novaMaquina.id);

        if (idJaexiste) {
            console.error(`[Erro] operacao cancelada: Já existe um maquina com o ID ${novaMaquina.id}.`)
        }
        maquinas.push(novaMaquina);
        salvarMaquinas(maquinas);
        console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
        return true;
    }

    // Teste de gravação
    adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); //Deve falhar
    adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"}); //Deve salvar

// Chamar a função:
salvarMaquinas(dadosIniciais);