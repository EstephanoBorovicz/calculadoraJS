/*Objetivo: Criar uma interface para a calculadora
Autor: Estephano Borovicz Bisneto
data: 24/02/2026
versão: 1.3.24.2.26
*/

const readline = require("readline")
const getData = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

getData.question("Informe o primeiro número do cálculo: ", function (getPrimeiroNumero) {

    let primeiroNumero = getPrimeiroNumero

    getData.question("Informe o segundo número do cálculo: ", function (getSegundoNumero) {

        let segundoNumero = getSegundoNumero

        getData.question("Informe a operação desejada (adição, subtração, multiplicação ou divisão): ", function (getOperacao) {

            let operacao = getOperacao

            let validacaoDeDados = require("./validacaoDeDados")

            let resultado = require("./calculadora")

            console.log(`O resultado da ${operacao} entre ${primeiroNumero} e ${segundoNumero} é: ${resultado}`)
            getData.close()

        })
    })
})