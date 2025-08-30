function somarDoisNumeros(valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado;
}

function calcularMediaDeDoisNumeros(valor1, valor2) {
    //1 somar todos os valores
    const resultadoSomatoriaDeDoisValores = somarDoisNumeros(valor1, valor2);
    //2 Dividir pela quantidade de numeros passados
    const resultadoDaMediaDeDoisValores = reultadoSomaDeDoisValores / 2; 
    //3 Retornar o resultado
    return resultadoDaMediaDeDoisValores;
}

module.exports = {
    somarDoisNumeros
}