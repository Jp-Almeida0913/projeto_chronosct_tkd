const telaInicial = document.getElementById("telaInicial");
const telaConfiguracao = document.getElementById("telaConfiguracao");
const telaPlacar = document.getElementById("telaPlacar");

const botaoCriarLuta = document.getElementById("btnCriarLuta");
const botaoVoltar = document.getElementById("btnVoltar");

const formulario = document.getElementById("formLuta");

const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");
const campoLimiteGap = document.getElementById("limiteGap");
const campoFormatoRounds = document.getElementById("formatoRounds");

const mensagemErro = document.getElementById("mensagemErro");
const status = document.getElementById("status");

const pontosAzul = document.getElementById("pontosAzul");
const pontosVermelho = document.getElementById("pontosVermelho");

const tempoRestante = document.getElementById("tempoRestante");
const elementoCronometro = document.querySelector(".cronometro");

const botaoIniciar = document.getElementById("btnIniciarTempo");
const botaoPausar = document.getElementById("btnPausarTempo");
const botaoReiniciarLuta = document.getElementById("btnReiniciarLuta");
const botaoFecharLuta = document.getElementById("btnFecharLuta");

const estadoCronometro = document.getElementById("estadoCronometro");
const estadoFaltas = document.getElementById("estadoFaltas");

const roundsAzul = document.getElementById("roundsAzul");
const roundsVermelho = document.getElementById("roundsVermelho");
const numeroRound = document.getElementById("numeroRound");

const painelResultadoRound = document.getElementById("painelResultadoRound");
const tituloResultadoRound = document.getElementById("tituloResultadoRound");
const mensagemResultadoRound = document.getElementById("mensagemResultadoRound");

const decisaoEmpate = document.getElementById("decisaoEmpate");
const botaoVencedorAzul = document.getElementById("btnVencedorAzul");
const botaoVencedorVermelho = document.getElementById("btnVencedorVermelho");

const botaoProximoRound = document.getElementById("btnProximoRound");

const painelVencedorLuta = document.getElementById("painelVencedorLuta");
const mensagemVencedorLuta = document.getElementById("mensagemVencedorLuta");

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
let roundEncerrado = false;

let formatoRounds = 3;
let roundAtual = 1;

let vitoriasRounds = {
    azul: 0,
    vermelho: 0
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
    const novoFormatoRounds = Number(campoFormatoRounds.value);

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

    if (![1, 3, 5].includes(novoFormatoRounds)) {
        mensagemErro.textContent = "Selecione um formato válido de rounds.";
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
        formatoRounds = novoFormatoRounds;

        roundAtual = 1;

        vitoriasRounds = {
            azul: 0,
            vermelho: 0
        };

        lutaEncerrada = false;
        roundEncerrado = false;

        zerarPontuacaoRound();

        cronometroAtivo = false;

        clearInterval(intervaloCronometro);
        intervaloCronometro = null;

        estadoFaltas.textContent = "";
        estadoCronometro.textContent = "Aguardando início";

        esconderPainelResultado();

        atualizarPlacar();
        atualizarPlacarRounds();
        atualizarNumeroRound();
        atualizarContadoresFalta();
        atualizarCronometro();

        atualizarIndicadorGiro("azul");
        atualizarIndicadorGiro("vermelho");

        atualizarVisualCronometro("neutro");

        document.querySelectorAll("[data-falta-menu]").forEach(botao => {
            botao.setAttribute("aria-expanded", "false");
        });

        document.querySelectorAll(".opcoes-falta").forEach(menu => {
            menu.classList.add("hidden");
        });

        telaConfiguracao.classList.add("hidden");
        telaPlacar.classList.remove("hidden");

        document.body.classList.add("modo-placar");

    } catch (erro) {
        mensagemErro.textContent = "Não foi possível configurar a luta.";
        console.error(erro);
    }
});

function zerarPontuacaoRound() {
    pontuacao = {
        azul: 0,
        vermelho: 0
    };

    faltas = {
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

    modoGiro = {
        azul: false,
        vermelho: false
    };
}

function atualizarPlacar() {
    pontosAzul.textContent = pontuacao.azul;
    pontosVermelho.textContent = pontuacao.vermelho;
}

function atualizarPlacarRounds() {
    roundsAzul.textContent = vitoriasRounds.azul;
    roundsVermelho.textContent = vitoriasRounds.vermelho;
}

function atualizarNumeroRound() {
    numeroRound.textContent = `ROUND ${roundAtual}`;
}

function atualizarIndicadorGiro(lado) {
    const botaoGiro = document.querySelector(
        `[data-lado="${lado}"][data-acao="giro"]`
    );

    const indicador = document.getElementById(
        lado === "azul" ? "modoGiroAzul" : "modoGiroVermelho"
    );

    if (botaoGiro) {
        botaoGiro.classList.toggle("giro-ativo", modoGiro[lado]);
    }

    if (indicador) {
        indicador.textContent = "";
        indicador.classList.toggle("ativo", modoGiro[lado]);
    }
}

function registrarPonto(lado, acao) {
    if (!cronometroAtivo || roundEncerrado || lutaEncerrada) return;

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

    if (pontos <= 0) return;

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
    if (!cronometroAtivo || roundEncerrado || lutaEncerrada) return;

    const adversario = lado === "azul" ? "vermelho" : "azul";
    const registro = faltas[lado];

    if (tipo === "kyong-go") {
        registro.kyongGo++;
        registro.penalidade += 0.5;

        if (registro.kyongGo % 2 === 0) {
            pontuacao[adversario] += 1;
        }

    } else if (tipo === "gam-jeom") {
        registro.gamJeom++;
        registro.penalidade += 1;

        // O atleta penalizado perde um ponto somente se já tiver pontuação.
        // O adversário sempre recebe um ponto pelo Gam-jeom.
        pontuacao[lado] = Math.max(0, pontuacao[lado] - 1);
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
        finalizarLutaPorDesclassificacao(lado, adversario);
        return;
    }

    verificarVitoriaPorGap();
}

function finalizarLutaPorDesclassificacao(infrator, vencedor) {
    if (lutaEncerrada) return;

    lutaEncerrada = true;
    roundEncerrado = true;

    clearInterval(intervaloCronometro);

    cronometroAtivo = false;
    intervaloCronometro = null;

    desativarGiros();
    atualizarVisualCronometro("pausado");

    document.querySelectorAll(".opcoes-falta").forEach(menu => {
        menu.classList.add("hidden");
    });

    document.querySelectorAll("[data-falta-menu]").forEach(botao => {
        botao.setAttribute("aria-expanded", "false");
    });

    decisaoEmpate.classList.add("hidden");
    botaoProximoRound.classList.add("hidden");

    painelResultadoRound.classList.remove("hidden");
    painelVencedorLuta.classList.remove("hidden");

    tituloResultadoRound.textContent = "LUTA ENCERRADA POR DESCLASSIFICAÇÃO";

    mensagemResultadoRound.textContent =
        `${infrator.toUpperCase()} foi desclassificado por acúmulo de faltas.`;

    mensagemVencedorLuta.textContent =
        `${vencedor.toUpperCase()} VENCEU A LUTA!`;

    estadoFaltas.textContent =
        `${infrator.toUpperCase()} FOI DESCLASSIFICADO POR ACUMULAR FALTAS!`;

    estadoCronometro.textContent = "LUTA ENCERRADA";

    atualizarVisualCronometro("pausado");

    console.log(
        `Luta encerrada: ${infrator} desclassificado. Vencedor: ${vencedor}.`
    );
}

function verificarVitoriaPorGap() {
    if (roundEncerrado || lutaEncerrada) return;

    const diferenca = Math.abs(
        pontuacao.azul - pontuacao.vermelho
    );

    if (diferenca < limiteGap) return;

    const vencedor = pontuacao.azul > pontuacao.vermelho
        ? "azul"
        : "vermelho";

    finalizarRound(vencedor, "point-gap");
}

function finalizarRound(vencedor, motivo) {
    if (roundEncerrado || lutaEncerrada) return;

    roundEncerrado = true;

    clearInterval(intervaloCronometro);

    cronometroAtivo = false;
    intervaloCronometro = null;

    desativarGiros();
    atualizarVisualCronometro("pausado");

    document.querySelectorAll(".opcoes-falta").forEach(menu => {
        menu.classList.add("hidden");
    });

    document.querySelectorAll("[data-falta-menu]").forEach(botao => {
        botao.setAttribute("aria-expanded", "false");
    });

    painelResultadoRound.classList.remove("hidden");

    if (motivo === "point-gap") {
        tituloResultadoRound.textContent = "Round encerrado!";

        mensagemResultadoRound.textContent =
            `Vitória por Point Gap! Diferença de ${Math.abs(pontuacao.azul - pontuacao.vermelho)} pontos.`;
    }

    if (motivo === "tempo") {
        tituloResultadoRound.textContent = "Tempo encerrado!";

        if (vencedor) {
            mensagemResultadoRound.textContent =
                `Vitória de ${vencedor.toUpperCase()} por pontuação.`;
        } else {
            mensagemResultadoRound.textContent =
                "O round terminou empatado.";
        }
    }

    estadoCronometro.textContent = "Round encerrado";

    if (!vencedor) {
        decisaoEmpate.classList.remove("hidden");
        botaoProximoRound.classList.add("hidden");
        return;
    }

    decisaoEmpate.classList.add("hidden");

    registrarVitoriaRound(vencedor);
}

function registrarVitoriaRound(vencedor) {
    if (lutaEncerrada) return;

    vitoriasRounds[vencedor]++;

    atualizarPlacarRounds();

    const maioriaNecessaria = Math.ceil(formatoRounds / 2);

    if (vitoriasRounds[vencedor] >= maioriaNecessaria) {
        encerrarLuta(vencedor);
        return;
    }

    botaoProximoRound.classList.remove("hidden");
}

function encerrarLuta(vencedor) {
    if (lutaEncerrada) return;

    lutaEncerrada = true;
    roundEncerrado = true;

    clearInterval(intervaloCronometro);

    cronometroAtivo = false;
    intervaloCronometro = null;

    desativarGiros();

    decisaoEmpate.classList.add("hidden");
    botaoProximoRound.classList.add("hidden");

    painelVencedorLuta.classList.remove("hidden");

    mensagemVencedorLuta.textContent =
        `${vencedor.toUpperCase()} VENCEU A LUTA!`;

    estadoCronometro.textContent = "LUTA ENCERRADA";

    atualizarVisualCronometro("pausado");

    console.log("Luta encerrada:", vencedor);
}

function iniciarProximoRound() {
    if (!roundEncerrado || lutaEncerrada) return;

    roundAtual++;

    roundEncerrado = false;

    zerarPontuacaoRound();

    tempoAtual = duracaoInicial;

    cronometroAtivo = false;

    clearInterval(intervaloCronometro);
    intervaloCronometro = null;

    esconderPainelResultado();

    atualizarPlacar();
    atualizarContadoresFalta();
    atualizarNumeroRound();
    atualizarCronometro();

    atualizarIndicadorGiro("azul");
    atualizarIndicadorGiro("vermelho");

    atualizarVisualCronometro("neutro");

    estadoFaltas.textContent = "";
    estadoCronometro.textContent = "Aguardando início do próximo round";
}


function esconderPainelResultado() {
    painelResultadoRound.classList.add("hidden");
    decisaoEmpate.classList.add("hidden");
    botaoProximoRound.classList.add("hidden");
    painelVencedorLuta.classList.add("hidden");
}

// Reinicia a luta inteira, sem alterar as configurações escolhidas no formulário.
function reiniciarLutaCompleta() {
    clearInterval(intervaloCronometro);
    intervaloCronometro = null;
    cronometroAtivo = false;

    lutaEncerrada = false;
    roundEncerrado = false;
    roundAtual = 1;

    vitoriasRounds = {
        azul: 0,
        vermelho: 0
    };

    zerarPontuacaoRound();
    tempoAtual = duracaoInicial;

    estadoFaltas.textContent = "";
    estadoCronometro.textContent = "Aguardando início";

    document.querySelectorAll(".opcoes-falta").forEach(menu => {
        menu.classList.add("hidden");
    });

    document.querySelectorAll("[data-falta-menu]").forEach(botao => {
        botao.setAttribute("aria-expanded", "false");
    });

    atualizarPlacar();
    atualizarPlacarRounds();
    atualizarNumeroRound();
    atualizarContadoresFalta();
    atualizarCronometro();

    atualizarIndicadorGiro("azul");
    atualizarIndicadorGiro("vermelho");
    atualizarVisualCronometro("neutro");
    esconderPainelResultado();
}

function fecharLuta() {
    reiniciarLutaCompleta();

    telaPlacar.classList.add("hidden");
    telaConfiguracao.classList.add("hidden");
    telaInicial.classList.remove("hidden");
    document.body.classList.remove("modo-placar");

    status.textContent = "Pronto para iniciar uma nova luta.";
}

botaoReiniciarLuta.addEventListener("click", reiniciarLutaCompleta);
botaoFecharLuta.addEventListener("click", fecharLuta);

botaoVencedorAzul.addEventListener("click", () => {
    if (!roundEncerrado || lutaEncerrada) return;

    decisaoEmpate.classList.add("hidden");

    mensagemResultadoRound.textContent =
        "O árbitro declarou AZUL vencedor.";

    registrarVitoriaRound("azul");
});

botaoVencedorVermelho.addEventListener("click", () => {
    if (!roundEncerrado || lutaEncerrada) return;

    decisaoEmpate.classList.add("hidden");

    mensagemResultadoRound.textContent =
        "O árbitro declarou VERMELHO vencedor.";

    registrarVitoriaRound("vermelho");
});

botaoProximoRound.addEventListener("click", iniciarProximoRound);

document.querySelectorAll("[data-falta-menu]").forEach(botao => {
    botao.addEventListener("click", () => {
        if (!cronometroAtivo || roundEncerrado || lutaEncerrada) return;

        const lado = botao.dataset.faltaMenu;

        const menu = document.getElementById(
            lado === "azul" ? "menuFaltasAzul" : "menuFaltasVermelho"
        );

        const abrir = menu.classList.contains("hidden");

        document.querySelectorAll(".opcoes-falta").forEach(item => {
            item.classList.add("hidden");
        });

        document.querySelectorAll("[data-falta-menu]").forEach(item => {
            item.setAttribute("aria-expanded", "false");
        });

        menu.classList.toggle("hidden", !abrir);

        botao.setAttribute("aria-expanded", String(abrir));
    });
});

document.querySelectorAll("[data-falta][data-lado]").forEach(botao => {
    botao.addEventListener("click", () => {
        const lado = botao.dataset.lado;
        const tipo = botao.dataset.falta;

        registrarFalta(lado, tipo);

        const menu = document.getElementById(
            lado === "azul" ? "menuFaltasAzul" : "menuFaltasVermelho"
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
        roundEncerrado ||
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

            desativarGiros();

            let vencedor = null;

            if (pontuacao.azul > pontuacao.vermelho) {
                vencedor = "azul";
            } else if (pontuacao.vermelho > pontuacao.azul) {
                vencedor = "vermelho";
            }

            finalizarRound(vencedor, "tempo");
        }
    }, 1000);
}

function pausarCronometro() {
    if (!cronometroAtivo || roundEncerrado || lutaEncerrada) return;

    clearInterval(intervaloCronometro);

    cronometroAtivo = false;
    intervaloCronometro = null;

    atualizarVisualCronometro("pausado");

    desativarGiros();

    estadoCronometro.textContent = "Combate pausado";
}

function reiniciarCronometro() {
    if (roundEncerrado || lutaEncerrada) return;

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
