const txtSenha = document.getElementById('txt-senha');
const numTamanho = document.getElementById('num-tamanho');
const btnReduzir = document.getElementById('btn-reduzir');
const btnAmpliar = document.getElementById('btn-ampliar');

const chkAlta = document.getElementById('usar-caixa-alta');
const chkBaixa = document.getElementById('usar-caixa-baixa');
const chkNum = document.getElementById('usar-numeros');
const chkSimb = document.getElementById('usar-simbolos');

const ledSeguranca = document.getElementById('led-seguranca');
const msgTempo = document.getElementById('msg-tempo');

// Matrizes de dados alfanuméricos
const matrizes = {
    alta: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    baixa: 'abcdefghijklmnopqrstuvwxyz',
    num: '0123456789',
    simb: '!@#$%¨&*()_+-=[]{}?/;'
};

let tamanhoConfig = 12;

// Captura de ações nos botões de passo
btnReduzir.addEventListener('click', () => {
    if (tamanhoConfig > 4) {
        tamanhoConfig--;
        executarProcedimentos();
    }
});

btnAmpliar.addEventListener('click', () => {
    if (tamanhoConfig < 26) {
        tamanhoConfig++;
        executarProcedimentos();
    }
});

// Vincula alteração nos inputs para recálculo em tempo real
[chkAlta, chkBaixa, chkNum, chkSimb].forEach(elemento => {
    elemento.addEventListener('change', executarProcedimentos);
});

// Central de processamento da aplicação
function executarProcedimentos() {
    numTamanho.textContent = tamanhoConfig;
   
    let stringMestra = '';
    let filtrosAtivos = 0;

    if (chkAlta.checked) { stringMestra += matrizes.alta; filtrosAtivos++; }
    if (chkBaixa.checked) { stringMestra += matrizes.baixa; filtrosAtivos++; }
    if (chkNum.checked) { stringMestra += matrizes.num; filtrosAtivos++; }
    if (chkSimb.checked) { stringMestra += matrizes.simb; filtrosAtivos++; }

    if (!stringMestra) {
        txtSenha.textContent = "ERR_NO_DATA";
        ledSeguranca.parentElement.className = "medidor-progresso";
        msgTempo.textContent = "Selecione pelo menos um grupo de caracteres para a compilação.";
        return;
    }

    // Loop de sorteio de caracteres
    let senhaMontada = '';
    for (let i = 0; i < tamanhoConfig; i++) {
        const aleatorio = Math.floor(Math.random() * stringMestra.length);
        senhaMontada += stringMestra.charAt(aleatorio);
    }

    txtSenha.textContent = senhaMontada;
    calcularDiagnostico(tamanhoConfig, filtrosAtivos);
}

// Lógica de cálculo de segurança e peso de descriptografia
function calcularDiagnostico(comprimento, complexidade) {
    const wrapperMedidor = ledSeguranca.parentElement;
    wrapperMedidor.className = "medidor-progresso"; // Limpa estados anteriores

    let score = comprimento * complexidade;

    // Classificação de força
    if (score < 18 || comprimento < 8) {
        wrapperMedidor.classList.add('f-fraco');
    } else if (score >= 18 && score < 35) {
        wrapperMedidor.classList.add('f-medio');
    } else {
        wrapperMedidor.classList.add('f-forte');
    }

    // Cálculo matemático de tempo baseado em iterações de hardware antigo
    let combinacoes = Math.pow(complexidade * 12, comprimento);
    let diasProcessamento = Math.floor(combinacoes / 8640000000);

    if (diasProcessamento <= 0) {
        msgTempo.textContent = "ALERTA: Quebra instantânea detectada via ataque de dicionário.";
    } else {
        msgTempo.textContent = `ESTIMATIVA: Sistema de força bruta levaria cerca de ${diasProcessamento.toLocaleString('pt-BR')} dias para decodificar.`;
    }
}

// Inicia o script em modo ativo
executarProcedimentos();
