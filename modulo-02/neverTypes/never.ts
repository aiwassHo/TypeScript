//Exemplo 01 - Never: throw Exception

function error(mensagem: string): never {
    throw new Error(mensagem);
}

console.log(error('Erro de Mensagem - 01'));

// Exemplo 02 - Never inferido automaticamente
function rejectMessage() {
    return error('Erro de Mensagem - 02');
}

console.log(rejectMessage());

//Exemplo 03 - Função que contém loop infinito retorna o tipo 'never'

const loopinfinito = function loop() {
    //eslint-disable-next-line no-constant-condition
    while(true) {
        console.log('01, Developers!')
    }
};

//console.log(loopinfinito());

//Exemplo 04 - Diferença entre os tipos: 'Never' x 'Void'

/*const algumaCoisaVoid: void = null;
const algumaCoisaNever: never = null;

console.log(algumaCoisaVoid);
console.log(algumaCoisaNever);*/