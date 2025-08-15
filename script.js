// Crie variáveis para armazenar: seu nome, idade, se você gosta de programar, sua altura,
// uma lista de 3 cores favoritas e um objeto com nome e idade.

//1

let pessoa = "guilherme"
let idade = 16
let gostaDeProgramar = true
let altura = 1.70

let cores = ["azul", "verde", "preto"]

let eu = {
    pessoa: "guilherme",
    idade: 16
}

console.log("Nome:", pessoa)
console.log("Idade:", idade)
console.log("Gosta de programar?", gostaDeProgramar)
console.log("Altura:", altura)
console.log("Cores favoritas:", cores)
console.log("Pessoa:", eu)



//Receba uma string "42" e converta para número. Depois, some com mais 10 e exiba o
// resultado.
//2 

let numero = "42"
let converter = Number(numero)
let soma = converter + 10

console.log("Resultado", soma)

//Peça ao usuário (prompt) dois números e exiba: soma, subtração, multiplicação e divisão
// deles no console.

//3


//NÃO CONSEGUI ARRUMAR O PROMPT
// let numero1 = Number(prompt("Digite um número"));
// let numero2 = Number(prompt("Digite outro número"));

// let adicao = numero1 + numero2;
// let divisao = numero1 / numero2;
// let multiplicacao = numero1 * numero2;
// let subtracao = numero1 - numero2;

// console.log("Soma: " + adicao);
// console.log("Divisão: " + divisao);
// console.log("Multiplicação: " + multiplicacao);
// console.log("Subtração: " + subtracao);

//4
// Peça a idade do usuário. Se for maior ou igual a 18, mostre “Maior de idade”, caso
// contrário “Menor de idade” — faça com if e depois com operador ternário.]

let idd = 17

if (idd >= 18) {
    console.log("maior de idade")
} else{
    console.log("menor de idade")
} 

//5

// Crie um programa que receba um número de 1 a 7 e retorne o dia da semana
// correspondente.
const diaDasemana = [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sabado"
]

let dia = 3; // exemplo, pode mudar para testar

if (dia >= 1 && dia <= 7) {
    console.log(diaDasemana[dia - 1]);
} else {
    console.log("Número inválido, digite de 1 a 7");
}