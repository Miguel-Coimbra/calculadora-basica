let numeroAtual = '';
let primeiroNumero = '';
let operacao = '';
let resultadoExibido = false;

const display = document.getElementById('display');
const botoesNumeros = document.querySelectorAll('.btn-numero');
const botoesOperacao = document.querySelectorAll('.btn-operator');
const botaoIgual = document.getElementById('btn-equal');
const botaoLimpar = document.getElementById('btn-clear');

function calcular(primeiro, segundo, operacao) {
    if (operacao === '+') {
        return primeiro + segundo;
    } else if (operacao === '-') {
        return primeiro - segundo;
    } else if (operacao === '*') {
        return primeiro * segundo;
    } else if (operacao === '/') {
        return primeiro / segundo;
    }
}

function limparCalculadora() {
    numeroAtual = '';
    primeiroNumero = '';
    operacao = '';
    resultadoExibido = false;

    display.textContent = '';
}

botoesNumeros.forEach(botao => {
    botao.addEventListener('click', (event) => {

        if (resultadoExibido) {
            numeroAtual = '';
            resultadoExibido = false;
        }

        numeroAtual += event.target.textContent;
        display.textContent = numeroAtual;
    });
});

botoesOperacao.forEach(botao => {
    botao.addEventListener('click', (event) => {

        if (primeiroNumero !== '' && numeroAtual !== '') {

            const resultado = calcular(
                Number(primeiroNumero),
                Number(numeroAtual),
                operacao
            );

            display.textContent = resultado;

            primeiroNumero = resultado.toString();
            numeroAtual = '';

        } else {

            primeiroNumero = numeroAtual;
            numeroAtual = '';

        }

        operacao = event.target.textContent;
    });
});

botaoIgual.addEventListener('click', () => {

    if (
        primeiroNumero === '' ||
        numeroAtual === '' ||
        operacao === ''
    ) {
        return;
    }

    const resultado = calcular(
        Number(primeiroNumero),
        Number(numeroAtual),
        operacao
    );

    display.textContent = resultado;

    numeroAtual = resultado.toString();
    resultadoExibido = true;
});

botaoLimpar.addEventListener('click', limparCalculadora);