/*Objetivo: valida os dados da interface
Autor: Estephano Borovicz Bisneto
data: 24/02/2026
versão: 1.3.24.2.26
*/

function substituirVirgulaPorPontoDosNumeros() {
    let primeiroNumero = require("./interface")
    let segundoNumero = require("./interface")

    let primeiroNumeroFormatado = primeiroNumero.replaceAll(",", ".")
    let segundoNumeroFormatado = segundoNumero.replaceAll(",", ".")

    return primeiroNumeroFormatado, segundoNumeroFormatado, validarConteudoDasStrings
}

function validarConteudoDasStrings(primeiroNumeroFormatado, segundoNumeroFormatado) {


    if (primeiroNumeroFormatado == "" || segundoNumeroFormatado == "") {

        return false

    } else {

        if (isNaN(primeiroNumeroFormatado, segundoNumeroFormatado)) {

            return false

        } else {

            let primeiroNumeroFormatadoEValidado = primeiroNumeroFormatado
            let segundoNumeroFormatadoEValidado = segundoNumeroFormatado

            return primeiroNumeroFormatadoEValidado, segundoNumeroFormatadoEValidado, transformarStringsEmNumeros
        }
    }
}

function transformarStringsEmNumeros(primeiroNumeroFormatadoEValidado,segundoNumeroFormatadoEValidado) {

    let primeiroNumeroNumber = Number(primeiroNumeroFormatadoEValidado)
    let segundoNumeroNumber = Number(segundoNumeroFormatadoEValidado)

    validarOperacao

    return primeiroNumeroNumber, segundoNumeroNumber, validarOperacao
}

function validarOperacao() {

    let operacao = require("./interface")

    if (operacao != "adicao" && operacao != "subtracao" && operacao != "multiplicacao" && operacao != "divisao") {

        return false

    } else {

        let operacaoValidada = operacao

        return operacaoValidada
    }
}

let calculadora = require("./calculadora")




