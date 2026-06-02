const prompt =require ('prompt-sync') ()

let number

console.log('Bem vindo! Aqui você aprende tabuada no VScode')
console.log('')

let numero = prompt('Insira o número que deseja que apareça a tabuada: ')

for(let i = 1; i <=10; i++) {
    console.log(numero + "x" + i + "=" + (numero * i))
} 