const funcoes = require('./funcoes')

test('verificando a função obterNome', function() {

    const resultado = funcoes.obterNome()

    expect(resultado).toBe('Ana')

})

test('verificando a função somar', function() {

    const resultado = funcoes.somar()

    expect(resultado).toBe(8)

})

test('verificando a função multiplicar', function() {

    const resultado = funcoes.multiplicar()

    expect(resultado).toBe(8)

})


test('verificando a função dividir', function() {

    const resultado = funcoes.dividir()

    expect(resultado).toBe(5)

})


test('verificando a função obterIdade', function() {

    const resultado = funcoes.obterIdade()

    expect(resultado).toBe(20)

})
