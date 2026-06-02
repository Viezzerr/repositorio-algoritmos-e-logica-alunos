const prompt =require ('prompt-sync') ()

let nota = number(prompt("Digite a nota do aluno (-1 para encerrar)"))

let soma = 0;
let contador = 0;

while (nota !== -1) {
    soma += nota;
    contador++;

    nota = number(prompt("Digite outra nota (-1 para encerrar )"))
}

