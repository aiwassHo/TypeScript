// Exemplo 01 - Uso simples de Tuplas em TypeScript

let pessoa: [string, string, number];
pessoa = ['Keury Arcanjo', 'Auxiliar de produção', 20];

console.log(pessoa);

// Exemplo 02 - Acessando o valor da Tupla


let pessoa1: [string, string, number];
pessoa1 = ['Keury Arcanjo', 'Auxiliar de produção', 20];

console.log(pessoa1[1]);

// Exemplo 03 - Outras formas de usar Tupla em TypeScript (com labels)

let pessoa2: [nome: string, posicao: string, idade: number] = ['Keury Arcanjo', 'Auxiliar de produção', 20];

console.log(pessoa2);

// Exemplo 04 - Usando Tuplas com Spread Operator

let listFrutas: [string, ...string[]] = ['Abacaxi', 'Laranja', 'Maçã', 'Melancia', 'Manga'];
console.log(...listFrutas);

// Exemplo 05 - Lista Heteroênea de Tupla:

let listaFrutas2: [number, boolean, ...string[]] = [5, true, ...listFrutas];
console.log(listaFrutas2);

// Exemplo 06 - Uso de função com Tuplas 

function listarPessoas(nomes: string[], idades: number[]) {
    return [...nomes, ...idades];
}
 let resultado = listarPessoas(['Keury', 'Nicoly'], [20, 17])
 console.log(resultado)

 // Exemplo 07 - Labeled Tuples com Spread Operator numa função

 type Nome =
 | [primeiroNome: string, sobrenome: string]
 | [primeiroNome: string, nomeMeio: string, sobrenome: string]

 function criarPessoa(...nome: Nome) {
    return [...nome];
 }

 console.log(criarPessoa('Keury', 'Arcanjo', 'Da Silva'))