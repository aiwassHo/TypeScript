// Exemplo 01 - Tipo Any

const a: any = 34;
const b: any = ['Keury'];

const result = a + b;
console.log(result)

// Exemplo 02 - Quando o tipo 'Any' é inferido implicidamente

/* 
let frase;
frase = 'Hello Word!';

console.log(frase)
*/

// Exemplo 03 - Quando devemos usar o tipo Any?

const formulario: { [campoFormulario: string]: any } = {
    nome: 'Keury',
    sobrenome: 'Arcanjo',
    idade: 20,
};

console.log(formulario);
