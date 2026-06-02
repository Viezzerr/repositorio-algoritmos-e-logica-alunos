//importação do módulo 
//npm install prompt-sync

//chamar módulo para uso
const prompt = require("prompt-sync") ()

//coletar as informações e criar variáveis
let nota = parseFloat(prompt("Qual a nota (0 a 10): "))
let frequencia = parseFloat(prompt("Qual a frequencia (0 a 100%): "))

//Lógica para decidir se esta aprovado ou não
if (nota >= 7 && frequencia >= 75) {
    console.log("Aluno aprovado ")
}