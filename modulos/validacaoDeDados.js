/*Objetivo: valida os dados da interface
Autor: Estephano Borovicz Bisneto
data: 24/02/2026
versão: 1.3.24.2.26
*/

function substituirVirgulaPorPontoDosNumeros(primeiroNumero,segundoNumero) {

    let primeiroNumeroFormatado = primeiroNumero.replaceAll(",", ".")
    let segundoNumeroFormatado = segundoNumero.replaceAll(",", ".")

    validarConteudoDasStrings

    return primeiroNumeroFormatado, segundoNumeroFormatado
}

function validarConteudoDasStrings(primeiroNumeroFormatado, segundoNumeroFormatado) {


    if (primeiroNumeroFormatado == "" || segundoNumeroFormatado == "") {

        return false

    } else {

        if (isNaN(primeiroNumeroFormatado, segundoNumeroFormatado)) {

            return false

        } else {

            transformarStringsEmNumeros

            return true
        }
    }
}

function transformarStringsEmNumeros(primeiroNumeroFormatado,segundoNumeroFormatado) {

    let primeiroNumeroNumber = Number(primeiroNumeroFormatado)
    let segundoNumeroNumber = Number(segundoNumeroFormatado)

    validarOperacao

    return primeiroNumeroNumber, segundoNumeroNumber
}

function validarOperacao(operacao) {

    if (operacao != "adicao" && operacao != "subtracao" && operacao != "multiplicacao" && operacao != "divisao") {

        return false

    } else {

        return true
    }
}

let calculadora = require("./calculadora")




