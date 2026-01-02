//Exemplo 01 - funções

function logError(errorMenssage: string) {
    console.log(errorMenssage);
}

logError('Required field - Name!');

//Exemplo 02 - funções:

const logErrorExample2 = (errorMessage: string): void => {
    console.log(errorMessage);
};

logErrorExample2('Required field - surname');


//Exemplo 03 - Void: variáveis

let variavelExemploVoid: void;
// variavelExemplevoid - 1;
//variavelExemploVoid = null;
variavelExemploVoid = undefined;

console.log(variavelExemploVoid);