const prompt = require('prompt-sync')()

console.log("Bem vindo a nossa página de login")
console.log("")

let senha

do {
  senha = prompt("Insira sua senha: ")
} while (senha != "1234")

console.log('Acesso liberado meu faixa')