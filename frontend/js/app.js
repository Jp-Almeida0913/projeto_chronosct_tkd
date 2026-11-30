
const telaInicial = document.getElementById("telaInicial");
const telaConfiguracao = document.getElementById("telaConfiguracao");
const telaPlacar = document.getElementById("telaPlacar");

const botaoCriarLuta = document.getElementById("btnCriarLuta");
const botaoVoltar = document.getElementById("btnVoltar");

const formulario = document.getElementById("formLuta");
const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");

const mensagemErro = document.getElementById("mensagemErro");
const status = document.getElementById("status");

const pontosAzul = document.getElementById("pontosAzul");
const pontosVermelho = document.getElementById("pontosVermelho");

const tempoRestante = document.getElementById("tempoRestante");
const elementoCronometro = document.querySelector(".cronometro");

const botaoIniciar = document.getElementById("btnIniciarTempo");
const botaoPausar = document.getElementById("btnPausarTempo");
const botaoReiniciar = document.getElementById("btnReiniciarTempo");

const PONTOS = {
    colete: 2,
    capacete: 3,
    soco: 1,
    giroColete: 4,
    giroCapacete: 5
};

let pontuacao = {
    azul: 0,
    vermelho: 0
};

let modoGiro = {
    azul: false,
    vermelho: false
};

let faltas = {
    azul: { kyongGo: 0, gamJeom: 0, penalidade: 0 },
    vermelho: { kyongGo: 0, gamJeom: 0, penalidade: 0 }
};
let lutaEncerradaPorFalta = false;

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

    const minutos = campoMinutos.value;
    const segundos = campoSegundos.value;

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

        pontuacao.azul = 0;
        pontuacao.vermelho = 0;
        faltas.azul = { kyongGo: 0, gamJeom: 0, penalidade: 0 };
        faltas.vermelho = { kyongGo: 0, gamJeom: 0, penalidade: 0 };
        lutaEncerradaPorFalta = false;
        document.getElementById("estadoFaltas").textContent = "";
        atualizarContadoresFalta();
        document.querySelectorAll("[data-falta-menu]").forEach(botao => {
            botao.setAttribute("aria-expanded", "false");
            document.getElementById(botao.dataset.faltaMenu === "azul" ? "menuFaltasAzul" : "menuFaltasVermelho").classList.add("hidden");
        });

        modoGiro.azul = false;
        modoGiro.vermelho = false;

        clearInterval(intervaloCronometro);
        cronometroAtivo = false;
        intervaloCronometro = null;

        atualizarPlacar();
        atualizarCronometro();

        atualizarIndicadorGiro("azul");
        atualizarIndicadorGiro("vermelho");

        atualizarVisualCronometro("neutro");

        telaConfiguracao.classList.add("hidden");
        telaPlacar.classList.remove("hidden");

        document.body.classList.add("modo-placar");

    } catch (erro) {
        mensagemErro.textContent = "Não foi possível configurar a luta.";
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
        lado === "azul" ? "modoGiroAzul" : "modoGiroVermelho"
    );

    if (!botaoGiro) return;

    botaoGiro.classList.toggle("giro-ativo", modoGiro[lado]);

    if (indicador) {
        indicador.textContent = `${lado.toUpperCase()}: GIRO ${modoGiro[lado] ? "ATIVADO" : "DESATIVADO"}`;
        indicador.classList.toggle("ativo", modoGiro[lado]);
    }
}

function registrarPonto(lado, acao) {
    if (!cronometroAtivo || lutaEncerradaPorFalta) return;

    if (acao === "giro") {
        modoGiro[lado] = !modoGiro[lado];
        atualizarIndicadorGiro(lado);
        return;
    }

    const pontos = modoGiro[lado]
        ? acao === "colete"
            ? PONTOS.giroColete
            : acao === "capacete"
                ? PONTOS.giroCapacete
                : PONTOS[acao] ?? 0
        : PONTOS[acao] ?? 0;

    if (modoGiro[lado]) {
        modoGiro[lado] = false;
        atualizarIndicadorGiro(lado);
    }

    pontuacao[lado] += pontos;
    atualizarPlacar();

    console.log(`${lado}: ${acao} (+${pontos} pontos)`);
}

document.querySelectorAll("[data-acao]").forEach(botao => {
    botao.addEventListener("click", () => {
        registrarPonto(botao.dataset.lado, botao.dataset.acao);
    });
});

function atualizarContadoresFalta() {
    document.getElementById("faltasAzul").textContent = `Kyong-go: ${faltas.azul.kyongGo} | Gam-jeom: ${faltas.azul.gamJeom}`;
    document.getElementById("faltasVermelho").textContent = `Kyong-go: ${faltas.vermelho.kyongGo} | Gam-jeom: ${faltas.vermelho.gamJeom}`;
}

function registrarFalta(lado, tipo) {
    if (!cronometroAtivo || lutaEncerradaPorFalta) return;
    const adversario = lado === "azul" ? "vermelho" : "azul";
    const registro = faltas[lado];

    if (tipo === "kyong-go") {
        registro.kyongGo++;
        registro.penalidade += 0.5;
        if (registro.kyongGo % 2 === 0) pontuacao[adversario] += 1;
    } else if (tipo === "gam-jeom") {
        registro.gamJeom++;
        registro.penalidade += 1;
        pontuacao[lado] -= 1;
        pontuacao[adversario] += 1;
    }

    atualizarPlacar();
    atualizarContadoresFalta();

    if (registro.kyongGo >= 10 || registro.gamJeom >= 5 || registro.penalidade >= 5) {
        lutaEncerradaPorFalta = true;
        pausarCronometro();
        desativarGiros();
        document.getElementById("estadoFaltas").textContent = `${lado.toUpperCase()} desclassificado por acumular faltas!`;
    }
}

document.querySelectorAll("[data-falta-menu]").forEach(botao => {
    botao.addEventListener("click", () => {
        const lado = botao.dataset.faltaMenu;
        const menu = document.getElementById(lado === "azul" ? "menuFaltasAzul" : "menuFaltasVermelho");
        const abrir = menu.classList.contains("hidden");
        document.querySelectorAll(".opcoes-falta").forEach(item => item.classList.add("hidden"));
        document.querySelectorAll("[data-falta-menu]").forEach(item => item.setAttribute("aria-expanded", "false"));
        menu.classList.toggle("hidden", !abrir);
        botao.setAttribute("aria-expanded", String(abrir));
    });
});

document.querySelectorAll("[data-falta][data-lado]").forEach(botao => {
    botao.addEventListener("click", () => {
        registrarFalta(botao.dataset.lado, botao.dataset.falta);
        document.getElementById(botao.dataset.lado === "azul" ? "menuFaltasAzul" : "menuFaltasVermelho").classList.add("hidden");
        document.querySelector(`[data-falta-menu="${botao.dataset.lado}"]`).setAttribute("aria-expanded", "false");
    });
});

function atualizarVisualCronometro(estado) {
    elementoCronometro.classList.toggle("em-andamento", estado === "andamento");
    elementoCronometro.classList.toggle("pausado", estado === "pausado");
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
    if (cronometroAtivo || tempoAtual <= 0 || lutaEncerradaPorFalta) return;

    cronometroAtivo = true;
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
}

function reiniciarCronometro() {
    clearInterval(intervaloCronometro);

    cronometroAtivo = false;
    intervaloCronometro = null;

    tempoAtual = duracaoInicial;

    atualizarCronometro();
    atualizarVisualCronometro("neutro");
    desativarGiros();
}

botaoIniciar.addEventListener("click", iniciarCronometro);
botaoPausar.addEventListener("click", pausarCronometro);
botaoReiniciar.addEventListener("click", reiniciarCronometro);
