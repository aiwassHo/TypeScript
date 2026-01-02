// Exemplo 01 - Exemplo básico do uso do Type Object

const pessoa = {
    nome: 'Keury',
    sobrenome: 'Arcanjo',
    idade: 20,
    funcao: 'Auxiliar'
};

console.log(pessoa);

// Exemplo 02 - object como parâmetros de função (eles podem ser anônimos)

function onboarding01(funcionario: {nome: string }) {
    return 'Seja bem-vinda ' + funcionario.nome;
}

console.log(onboarding01({nome: 'Keury Arcanjo'}));

//Exemplo 03 - object nomeados

  interface Pessoa {
    nome: string;
    funcao: string;
  }

  function onboarding02(Pessoa: Pessoa) {
    return(
        'Seja bem-vinda ' +
        Pessoa.nome +
        '!' +
        ' Sua função aqui na empresa será ' +
        Pessoa.funcao +
        '.'
    );
  }

  console.log(onboarding02({ nome: 'Keury Arcanjo', funcao: 'Auxiliar'}));

// Exemplo 04 - object como Type alias 

type Pessoa03 = {
    nome: string;
    funcao: string;
    linguagem: string;
}

function onboarding03(Pessoa: Pessoa03) {
    return(
        'Seja bem-vinda ' +
        Pessoa.nome +
        '!' +
        ' Sua função aqui na empresa será ' +
        Pessoa.funcao +
        '.' +
        ' Você trabalhará com a linguagem ' +
        Pessoa.linguagem +
        '.'
    );
  }

   console.log(onboarding03({ nome: 'Keury Arcanjo', funcao: 'Auxiliar', linguagem: 'Javascript/TypeScript'}));

// Exemplo 05 - usando optional no object

interface Pessoa04 {
    nome: string;
    funcao: string;
    linguagem: string;
    email?: string; // simbolo '?' significa que esta opção é opcional 
}

function onboarding04(Pessoa: Pessoa04) {
    return(
        'Seja bem-vinda ' +
        Pessoa.nome +
        '!' +
        ' Sua função aqui na empresa será ' +
        Pessoa.funcao +
        '.' +
        ' Você trabalhará com a linguagem ' +
        Pessoa.linguagem +
        '.' 
    );
  }

   console.log(onboarding03({ nome: 'Keury Arcanjo', funcao: 'Auxiliar', linguagem: 'Javascript/TypeScript'}));

// Exemplo 06 - propriedade 'readonly' (se deseja proibir que os devs não modifiquem um determinado objeto use o '//readonly)

interface Pessoa05 {
    nome: string;
    funcao: string;
    linguagem: string;
    readonly email: string; //readonly → não pode ser modificada
}

function onboarding05(Pessoa: Pessoa05) {
    return(
        'Seja bem-vinda ' +
        Pessoa.nome +
        '!' +
        ' Sua função aqui na empresa será ' +
        Pessoa.funcao +
        '.' +
        ' Você trabalhará com a linguagem ' +
        Pessoa.linguagem +
        '.' +
        ' Seu e-mail será ' +
        Pessoa.email
    );
  }

   console.log(onboarding05(
    { nome: 'Keury Arcanjo', 
      funcao: 'Auxiliar', 
      linguagem: 'Javascript/TypeScript',
      email: 'keury07@gmail.com'
    }
  ));


//Exemplo 07 - tipos de extensões (heranças)

interface mae {
  nome: string;
}

interface pai {
  sobrenome: string;
}

interface Filha extends mae, pai { // extends é uma palavra-chave que significa “herdar”
  idade: number;
}

const filha: Filha = {
 nome: 'Keury',
 sobrenome: 'Arcanjo',
 idade: 20
}

console.log(filha)

//Exemplo 08 - tipos de interseções

interface cachorro {
  tipo: string;
}

interface gato {
  tipo: string;
}

type Animal = cachorro & gato;

//Exemplo 09 - generic objects

type Usuario = {
  nome: string;
  email: string;
}

type Admin = {
  nome: string;
  email: string;
  admin: true;
}

const usuario: Usuario = {
  nome: 'Keury Arcanjo',
  email: 'algumacoisa@gmail.com'
}

const admin: Admin = {
  nome: 'Keury Arcanjo',
  email:  'algumacoisa@gmail.com',
  admin: true
}

function acessarSistemas<T>(usuario: T): T { //A função recebe um parâmetro usuario. O tipo dele é T. A função retorna o mesmo tipo T 👉 Se entrar um tipo, sai o mesmo tipo.
  return usuario;
}

console.log(acessarSistemas<Usuario>(usuario));
console.log(acessarSistemas<Admin>(admin));

/* function acessarSistemas(usuario: Usuario): Usuario {
  return usuario;
};

console.log(acessarSistema(usuario)); */