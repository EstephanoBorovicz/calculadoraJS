/*Objetivo: Criar a estrutura lógica da calculadora
Autor: Estephano Borovicz Bisneto
data: 24/02/2026
versão: 1.3.24.2.26
*/ 



function calcular(num1,num2,operacao) {

let operacao = require("./validacaoDeDados")
let primeiroNumeroNumber = require("./validacaoDeDados")
let segundoNumeroNumber = require("./validacaoDeDados")

let num1 = primeiroNumeroNumber
let num2 = segundoNumeroNumber
let operacao = operacao
let resultado = false

    switch (operacao) {
        case 'adicao':
            return resultado = num1 + num2
        case 'subtracao':
            return resultado = num1 - num2;
        case 'multiplicacao':
            return resultado = num1 * num2;
        case 'divisao':
            return resultado = num1 / num2;
        default:
            resultado = null;
    }
}

module.exports = {calcular}
