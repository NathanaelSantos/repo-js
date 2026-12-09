

// ==================================================
// 1. VARIÁVEIS, TIPOS E OPERADORES
// ==================================================

// Variáveis guardam informações.
const nome = "Nathan"; // string: texto
let idade = 19; // number: número
const estudante = false; // boolean: verdadeiro ou falso
const endereco = null; // null: nenhum valor

console.log(nome);
console.log(idade);
console.log(estudante);
console.log(endereco);

// typeof mostra o tipo de um valor.
console.log(typeof nome); // string
console.log(typeof idade); // number
console.log(typeof estudante); // boolean


// Operadores matemáticos.
const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10 * 5;
const divisao = 10 / 5;

console.log(soma, subtracao, multiplicacao, divisao);

// Operadores de comparação retornam true ou false.
console.log(idade <= 18); // maior ou igual
console.log(idade === 18); // exatamente igual
console.log(idade !== 20); // diferente


// ==================================================
// 2. CONDICIONAIS E REPETIÇÃO
// ==================================================

const nota = 7;

if (nota >= 7) {
  console.log("Aluno aprovado");
} else {
  console.log("Aluno em recuperação");
} 


// O for repete um trecho de código.
for (let numero = 1; numero < 11; numero++) {
  console.log("Nathan", numero);
}

/* const num1 = 3;
const num2 = 4;

if (num1 % 2 === 0 && num2 % 2 === 0) {
  console.log("Os números impar");
} else {
  console.log("O número é par");
} *

 


// ==================================================
// 3. FUNÇÕES
// ==================================================

// Funções agrupam instruções que podem ser reutilizadas.
function cumprimentar(pessoa) {
  const saudacao = "Olá, " + pessoa + "!";
  return saudacao;
}

const saudacao = cumprimentar("Carlos");
console.log(saudacao);


function somar(numero1, numero2) {
  return numero1 + numero2;
}
const resultado = somar(3,"A");

console.log(typeof resultado); // string

*/
const num1 = 5;
const num2 = 10;
const condicao = 1;

/** 1 - soma
 *  2 - subtração
 *  3 - multiplicação
 *  4 - divisão
 */

function calculadora(num1, num2, condicao) {
  if (condicao === 1) {
    return num1 + num2;
  }
  if (condicao === 2) {
    return num1 - num2;
  }
  if (condicao === 3) {
    return num1 * num2;
  }
  if (condicao === 4) {
    if(num2 === 0) {
      return "Não é possível dividir por zero.";
    }
    
    return num1 / num2;
  }
}

/**
 * se valor <= 1000 -> 15%
 * se valor > 1000 e <= 20000 -> 20%
 * se valor > 20000 -> 25%
 */




// ==================================================
// 4. ARRAYS E OBJETOS
// ==================================================

// Array é uma lista de valores.
const frutas = ["maçã", "banana", "laranja"];

console.log(frutas[0]); // maçã
console.log(frutas.length); // quantidade de itens


frutas.push("uva"); // adiciona um item
console.log(frutas);


// Percorrendo um array.
frutas.forEach(function (fruta) {
  if(fruta === "uva"){
    console.log(frutas.indexOf("uva"));
  }
 
});

const estoque = ["caderno", "lápis", "borracha", "caderno", "caneta"];
let produtoBuscado = "cadern";

console.log("Primeiro produto:", estoque[0]);
console.log("Quantidade inicial de itens:", estoque.length);

estoque.push("caderno");
estoque.push("régua");

console.log("Quantidade atualizada de itens:", estoque.length);

let quantidade = 0;
let cont = 0;
const posicoes = [];

estoque.forEach(function (produto) {
  
  const posicao = estoque.indexOf(produto, cont);

  if (produto === produtoBuscado) {
    quantidade++;
    posicoes.push(posicao);
  }
  cont = posicao + 1;
});

if(posicoes.length === 0){
  console.log("Produto não encontrado.");
}

console.log("Posições encontradas:", posicoes);
console.log("Quantidade encontrada:", quantidade);


// Objeto reúne informações sobre uma coisa ou pessoa.
const aluno = {
  nome: "João",
  idade: 17,
  curso: "Informática"
};


console.log(aluno.nome);
console.log(aluno.idade);
console.log(aluno.curso);

// ==================================================
// 5. EVENTOS E DOM
// ==================================================


// DOM é a forma de acessar e alterar o HTML pelo JavaScript.
const titulo = document.querySelector("h1");

if (titulo) {
  titulo.textContent = "Título alterado pelo JavaScript";
}

// Evento: uma ação feita pelo usuário, como clicar em um botão.
const botao = document.querySelector("button");

if (botao) {
  botao.addEventListener("click", function () {
    console.log("O botão foi clicado!");
  });
}

/*

// ==================================================
// 6. FETCH E JSON
// ==================================================

// JSON é um formato usado para trocar dados.
const alunoEmJson = '{"nome":"Marina","idade":19}';
const alunoConvertido = JSON.parse(alunoEmJson);

console.log(alunoConvertido.nome);

// JSON.stringify transforma um objeto em texto JSON.
const produto = {
  nome: "Caderno",
  preco: 20
};

const produtoEmJson = JSON.stringify(produto);
console.log(produtoEmJson);

// fetch busca dados de uma API.
// Este exemplo consulta uma API pública de teste.
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(function (resposta) {
    return resposta.json();
  })
  .then(function (usuario) {
    console.log("Usuário recebido da API:", usuario.name);
  })
  .catch(function (erro) {
    console.log("Não foi possível buscar os dados:", erro);
  });

/*
  DESAFIOS

  1. Crie uma variável com o nome da sua cidade.
  2. Faça um if verificando se uma pessoa é maior de idade.
  3. Crie uma função que multiplica dois números.
  4. Crie um array com três filmes.
  5. Crie um objeto representando um produto.
  6. Altere o texto de um elemento HTML usando textContent.
  7. Busque outro usuário na API e mostre o nome no console.
*/

