const telaInicial = document.getElementById("telaInicial");
const telaConfiguracao = document.getElementById("telaConfiguracao");
const telaPlacar = document.getElementById("telaPlacar");

const botaoCriarLuta = document.getElementById("btnCriarLuta");
const botaoVoltar = document.getElementById("btnVoltar");

const formulario = document.getElementById("formLuta");

const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");
const campoLimiteGap = document.getElementById("limiteGap");

const mensagemErro = document.getElementById("mensagemErro");
const status = document.getElementById("status");

const pontosAzul = document.getElementById("pontosAzul");
const pontosVermelho = document.getElementById("pontosVermelho");

const tempoRestante = document.getElementById("tempoRestante");
const elementoCronometro = document.querySelector(".cronometro");

const botaoIniciar = document.getElementById("btnIniciarTempo");
const botaoPausar = document.getElementById("btnPausarTempo");
const botaoReiniciar = document.getElementById("btnReiniciarTempo");

const estadoCronometro = document.getElementById("estadoCronometro");
const estadoFaltas = document.getElementById("estadoFaltas");


const PONTOS = {
    colete: 2,
    capacete: 3,
    soco: 1,
    giroColete: 4,
    giroCapacete: 5
};

const LIMITE_GAP_MINIMO = 12;
const LIMITE_GAP_MAXIMO = 30;

let limiteGap = 15;
let lutaEncerrada = false;


let pontuacao = {
    azul: 0,
    vermelho: 0
};

let modoGiro = {
    azul: false,
    vermelho: false
};

let faltas = {
    azul: {
        kyongGo: 0,
        gamJeom: 0,
        penalidade: 0
    },

    vermelho: {
        kyongGo: 0,
        gamJeom: 0,
        penalidade: 0
    }
};

let duracaoInicial = 90;
let tempoAtual = 90;

let cronometroAtivo = false;
let intervaloCronometro = null;

window.addEventListener("pywebviewready", async () => {

    try {

        const resposta = await window.pywebview.api.verificar_conexao();

        status.textContent = resposta.mensagem;

    } catch (erro) {

        status.textContent = "Erro ao conectar com Python.";

        console.error(erro);
    }

});

botaoCriarLuta.addEventListener("click", () => {

    telaInicial.classList.add("hidden");
    telaConfiguracao.classList.remove("hidden");

    mensagemErro.textContent = "";

});


botaoVoltar.addEventListener("click", () => {

    telaConfiguracao.classList.add("hidden");
    telaInicial.classList.remove("hidden");

    mensagemErro.textContent = "";

});

formulario.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    mensagemErro.textContent = "";

    const minutos = Number(campoMinutos.value);
    const segundos = Number(campoSegundos.value);

    const novoLimiteGap = Number(campoLimiteGap.value);

    if (
        !Number.isInteger(minutos) ||
        !Number.isInteger(segundos) ||
        minutos < 0 ||
        minutos > 59 ||
        segundos < 0 ||
        segundos > 59 ||
        minutos + segundos === 0
    ) {

        mensagemErro.textContent = "Informe um tempo válido para a luta.";

        return;
    }

    if (
        !Number.isInteger(novoLimiteGap) ||
        novoLimiteGap < LIMITE_GAP_MINIMO ||
        novoLimiteGap > LIMITE_GAP_MAXIMO
    ) {

        mensagemErro.textContent =
            "O limite de Point Gap deve estar entre 12 e 30 pontos.";

        return;
    }

    try {

        const resposta = await window.pywebview.api.criar_luta(
            minutos,
            segundos
        );

        if (!resposta.sucesso) {

            mensagemErro.textContent = resposta.mensagem;

            return;
        }

        duracaoInicial = resposta.tempo_total;
        tempoAtual = duracaoInicial;

        limiteGap = novoLimiteGap;

        pontuacao.azul = 0;
        pontuacao.vermelho = 0;

        faltas.azul = {
            kyongGo: 0,
            gamJeom: 0,
            penalidade: 0
        };

        faltas.vermelho = {
            kyongGo: 0,
            gamJeom: 0,
            penalidade: 0
        };

        lutaEncerrada = false;

        modoGiro.azul = false;
        modoGiro.vermelho = false;

        cronometroAtivo = false;

        clearInterval(intervaloCronometro);

        intervaloCronometro = null;

        estadoFaltas.textContent = "";
        estadoCronometro.textContent = "Aguardando início";

        document.querySelectorAll("[data-falta-menu]").forEach(botao => {

            botao.setAttribute("aria-expanded", "false");

        });

        document.querySelectorAll(".opcoes-falta").forEach(menu => {

            menu.classList.add("hidden");

        });

        atualizarPlacar();
        atualizarContadoresFalta();
        atualizarCronometro();

        atualizarIndicadorGiro("azul");
        atualizarIndicadorGiro("vermelho");

        atualizarVisualCronometro("neutro");

        telaConfiguracao.classList.add("hidden");
        telaPlacar.classList.remove("hidden");

        document.body.classList.add("modo-placar");

    } catch (erro) {

        mensagemErro.textContent =
            "Não foi possível configurar a luta.";

        console.error(erro);

    }

});

function atualizarPlacar() {

    pontosAzul.textContent = pontuacao.azul;
    pontosVermelho.textContent = pontuacao.vermelho;

}

function atualizarIndicadorGiro(lado) {

    const botaoGiro = document.querySelector(
        `[data-lado="${lado}"][data-acao="giro"]`
    );

    const indicador = document.getElementById(
        lado === "azul"
            ? "modoGiroAzul"
            : "modoGiroVermelho"
    );

    if (!botaoGiro) return;

    botaoGiro.classList.toggle(
        "giro-ativo",
        modoGiro[lado]
    );

    if (indicador) {

        indicador.textContent =
            `${lado.toUpperCase()}: GIRO ${modoGiro[lado] ? "ATIVADO" : "DESATIVADO"}`;

        indicador.classList.toggle("ativo", modoGiro[lado]);

    }

}

function registrarPonto(lado, acao) {

    if (!cronometroAtivo || lutaEncerrada) return;

    if (acao === "giro") {

        modoGiro[lado] = !modoGiro[lado];

        atualizarIndicadorGiro(lado);

        return;
    }

    let pontos = 0;

    if (modoGiro[lado]) {

        if (acao === "colete") {

            pontos = PONTOS.giroColete;

        } else if (acao === "capacete") {

            pontos = PONTOS.giroCapacete;

        } else {

            pontos = PONTOS[acao] ?? 0;

        }

    } else {

        pontos = PONTOS[acao] ?? 0;

    }

    if (modoGiro[lado]) {

        modoGiro[lado] = false;

        atualizarIndicadorGiro(lado);

    }

    pontuacao[lado] += pontos;

    atualizarPlacar();

    console.log(`${lado}: ${acao} (+${pontos} pontos)`);

    verificarVitoriaPorGap();

}

document.querySelectorAll("[data-acao]").forEach(botao => {

    botao.addEventListener("click", () => {

        registrarPonto(
            botao.dataset.lado,
            botao.dataset.acao
        );

    });

});

function atualizarContadoresFalta() {

    document.getElementById("faltasAzul").textContent =
        `Kyong-go: ${faltas.azul.kyongGo} | Gam-jeom: ${faltas.azul.gamJeom}`;

    document.getElementById("faltasVermelho").textContent =
        `Kyong-go: ${faltas.vermelho.kyongGo} | Gam-jeom: ${faltas.vermelho.gamJeom}`;

}

function registrarFalta(lado, tipo) {

    if (!cronometroAtivo || lutaEncerrada) return;

    const adversario = lado === "azul"
        ? "vermelho"
        : "azul";

    const registro = faltas[lado];

    if (tipo === "kyong-go") {

        registro.kyongGo++;

        registro.penalidade += 0.5;

        if (registro.kyongGo % 2 === 0) {

            pontuacao[adversario] += 1;

        }

    }

    else if (tipo === "gam-jeom") {

        registro.gamJeom++;

        registro.penalidade += 1;

        pontuacao[lado] -= 1;

        pontuacao[adversario] += 1;

    } else {

        return;

    }

    atualizarPlacar();

    atualizarContadoresFalta();

    console.log(
        `${lado}: ${tipo} | Penalidade: ${registro.penalidade}`
    );

    if (
        registro.kyongGo >= 10 ||
        registro.gamJeom >= 5 ||
        registro.penalidade >= 5
    ) {

        finalizarLuta(
            `${lado.toUpperCase()} FOI DESCLASSIFICADO POR ACUMULAR FALTAS!`,
            "desclassificacao"
        );

        return;
    }

    verificarVitoriaPorGap();

}

function verificarVitoriaPorGap() {

    if (lutaEncerrada) return;

    const diferenca = Math.abs(
        pontuacao.azul - pontuacao.vermelho
    );

    if (diferenca < limiteGap) return;

    const vencedor = pontuacao.azul > pontuacao.vermelho
        ? "AZUL"
        : "VERMELHO";

    finalizarLuta(
        `${vencedor} VENCEU POR POINT GAP! Diferença de ${diferenca} pontos.`,
        "point-gap"
    );

}

function finalizarLuta(mensagem, motivo) {

    if (lutaEncerrada) return;

    lutaEncerrada = true;

    clearInterval(intervaloCronometro);

    cronometroAtivo = false;

    intervaloCronometro = null;

    desativarGiros();

    atualizarVisualCronometro("pausado");


    if (motivo === "desclassificacao") {

        estadoFaltas.textContent = mensagem;

        estadoCronometro.textContent = "LUTA ENCERRADA";

    } else if (motivo === "point-gap") {

        estadoFaltas.textContent = "";

        estadoCronometro.textContent = mensagem;

    }

    console.log("Luta encerrada:", mensagem);

}

document.querySelectorAll("[data-falta-menu]").forEach(botao => {

    botao.addEventListener("click", () => {

        if (!cronometroAtivo || lutaEncerrada) return;

        const lado = botao.dataset.faltaMenu;

        const menu = document.getElementById(
            lado === "azul"
                ? "menuFaltasAzul"
                : "menuFaltasVermelho"
        );

        const abrir = menu.classList.contains("hidden");

        document.querySelectorAll(".opcoes-falta").forEach(item => {

            item.classList.add("hidden");

        });

        document.querySelectorAll("[data-falta-menu]").forEach(item => {

            item.setAttribute("aria-expanded", "false");

        });

        menu.classList.toggle("hidden", !abrir);

        botao.setAttribute(
            "aria-expanded",
            String(abrir)
        );

    });

});

document.querySelectorAll("[data-falta][data-lado]").forEach(botao => {

    botao.addEventListener("click", () => {

        const lado = botao.dataset.lado;
        const tipo = botao.dataset.falta;

        registrarFalta(lado, tipo);

        const menu = document.getElementById(
            lado === "azul"
                ? "menuFaltasAzul"
                : "menuFaltasVermelho"
        );

        menu.classList.add("hidden");

        document.querySelector(
            `[data-falta-menu="${lado}"]`
        ).setAttribute("aria-expanded", "false");

    });

});


function atualizarVisualCronometro(estado) {

    elementoCronometro.classList.toggle(
        "em-andamento",
        estado === "andamento"
    );

    elementoCronometro.classList.toggle(
        "pausado",
        estado === "pausado"
    );

}

function atualizarCronometro() {

    const minutos = Math.floor(tempoAtual / 60);

    const segundos = tempoAtual % 60;

    tempoRestante.textContent =
        `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;

}

function desativarGiros() {

    modoGiro.azul = false;

    modoGiro.vermelho = false;

    atualizarIndicadorGiro("azul");

    atualizarIndicadorGiro("vermelho");

}


function iniciarCronometro() {

    if (
        cronometroAtivo ||
        tempoAtual <= 0 ||
        lutaEncerrada
    ) return;

    cronometroAtivo = true;

    estadoCronometro.textContent = "Combate em andamento";

    atualizarVisualCronometro("andamento");

    intervaloCronometro = setInterval(() => {

        tempoAtual--;

        atualizarCronometro();

        if (tempoAtual <= 0) {

            clearInterval(intervaloCronometro);

            cronometroAtivo = false;

            intervaloCronometro = null;

            atualizarVisualCronometro("neutro");

            desativarGiros();

            estadoCronometro.textContent = "Tempo encerrado";

        }

    }, 1000);

}

function pausarCronometro() {

    if (!cronometroAtivo) return;

    clearInterval(intervaloCronometro);

    cronometroAtivo = false;

    intervaloCronometro = null;

    atualizarVisualCronometro("pausado");

    desativarGiros();

    estadoCronometro.textContent = "Combate pausado";

}

function reiniciarCronometro() {

    if (lutaEncerrada) return;

    clearInterval(intervaloCronometro);

    cronometroAtivo = false;

    intervaloCronometro = null;

    tempoAtual = duracaoInicial;

    atualizarCronometro();

    atualizarVisualCronometro("neutro");

    desativarGiros();

    estadoCronometro.textContent = "Cronômetro reiniciado";

}

botaoIniciar.addEventListener("click", iniciarCronometro);

botaoPausar.addEventListener("click", pausarCronometro);

botaoReiniciar.addEventListener("click", reiniciarCronometro);
