const prompt =require("prompt-sync") ()

//perguntar qual número
console.log('Programa que soma todos os números de 1 até o número digitado')
console.log("") //linha em branco
let number = prompt("Insira um número inteiro positivo: ")

//lógica para fazer a soma
let i= 1 //contador
let soma = 0 // variável para fazer a soma

while (i <= number) {
    soma += i;
    i++;
}
// exibir o resultado
console.log('O resultado da soma: ', soma)
