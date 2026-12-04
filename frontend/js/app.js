const telaInicial = document.getElementById("telaInicial");
const telaAtalhos = document.getElementById("telaAtalhos");
const telaConfiguracao = document.getElementById("telaConfiguracao");
const telaPlacar = document.getElementById("telaPlacar");

const botaoConfigurarAtalhos = document.getElementById("btnConfigurarAtalhos");
const botaoVoltarAtalhos = document.getElementById("btnVoltarAtalhos");
const botaoRestaurarAtalhos = document.getElementById("btnRestaurarAtalhos");
const listaAtalhos = document.getElementById("listaAtalhos");
const mensagemAtalhos = document.getElementById("mensagemAtalhos");

const botaoCriarLuta = document.getElementById("btnCriarLuta");
const botaoVoltar = document.getElementById("btnVoltar");

const formulario = document.getElementById("formLuta");

const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");
const campoLimiteGap = document.getElementById("limiteGap");
const campoFormatoRounds = document.getElementById("formatoRounds");
const checkboxExibicaoSecundaria = document.getElementById("habilitarExibicaoSecundaria");
const statusMonitorSecundario = document.getElementById("statusMonitorSecundario");
let exibicaoSecundariaAtiva = false;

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

        const monitores = await window.pywebview.api.verificar_segunda_tela();
        checkboxExibicaoSecundaria.disabled = !monitores.disponivel;
        statusMonitorSecundario.textContent = monitores.mensagem;
        statusMonitorSecundario.classList.toggle("monitor-disponivel", monitores.disponivel);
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

botaoConfigurarAtalhos.addEventListener("click", () => {
    telaInicial.classList.add("hidden");
    telaAtalhos.classList.remove("hidden");
    mensagemAtalhos.textContent = "As configurações são salvas automaticamente neste dispositivo.";
    renderizarListaAtalhos();
});

botaoVoltarAtalhos.addEventListener("click", () => {
    telaAtalhos.classList.add("hidden");
    telaInicial.classList.remove("hidden");
    capturaAtalhoId = null;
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
        if (checkboxExibicaoSecundaria.checked) {
            const resultadoExibicao = await window.pywebview.api.abrir_exibicao();
            if (!resultadoExibicao.sucesso) {
                mensagemErro.textContent = resultadoExibicao.mensagem;
                return;
            }
            exibicaoSecundariaAtiva = true;
        } else {
            exibicaoSecundariaAtiva = false;
            await window.pywebview.api.fechar_exibicao();
        }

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
        sincronizarExibicaoSecundaria();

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

function sincronizarExibicaoSecundaria() {
    if (!exibicaoSecundariaAtiva || !window.pywebview?.api) return;

    const estado = {
        tempo: tempoRestante.textContent,
        round: roundAtual,
        roundsAzul: vitoriasRounds.azul,
        roundsVermelho: vitoriasRounds.vermelho,
        pontosAzul: pontuacao.azul,
        pontosVermelho: pontuacao.vermelho,
        faltasAzul: document.getElementById("faltasAzul").textContent,
        faltasVermelho: document.getElementById("faltasVermelho").textContent,
        cronometroEstado: cronometroAtivo ? "andamento" : (roundEncerrado || lutaEncerrada ? "pausado" : "neutro")
    };

    window.pywebview.api.atualizar_estado_exibicao(estado).catch(erro => {
        console.error("Falha ao sincronizar a segunda tela:", erro);
    });
}

function atualizarPlacar() {
    pontosAzul.textContent = pontuacao.azul;
    pontosVermelho.textContent = pontuacao.vermelho;
    sincronizarExibicaoSecundaria();
}

function atualizarPlacarRounds() {
    roundsAzul.textContent = vitoriasRounds.azul;
    roundsVermelho.textContent = vitoriasRounds.vermelho;
    sincronizarExibicaoSecundaria();
}

function atualizarNumeroRound() {
    numeroRound.textContent = `ROUND ${roundAtual}`;
    sincronizarExibicaoSecundaria();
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

    sincronizarExibicaoSecundaria();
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

async function fecharLuta() {
    reiniciarLutaCompleta();

    if (exibicaoSecundariaAtiva && window.pywebview?.api) {
        await window.pywebview.api.fechar_exibicao();
        exibicaoSecundariaAtiva = false;
    }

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
    sincronizarExibicaoSecundaria();
}

function atualizarCronometro() {
    const minutos = Math.floor(tempoAtual / 60);
    const segundos = tempoAtual % 60;

    tempoRestante.textContent =
        `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
    sincronizarExibicaoSecundaria();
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




// ============================================================
// CONFIGURAÇÃO E EXECUÇÃO DOS ATALHOS DE TECLADO
// ============================================================

const CHAVE_ATALHOS_STORAGE = "chronosct.atalhos.v1";

const ATALHOS_PADRAO = {
    alternarCronometro: "Space",
    coleteAzul: "Digit1",
    capaceteAzul: "Digit2",
    socoAzul: "Digit3",
    giroAzul: "ShiftLeft",
    coleteVermelho: "Digit7",
    capaceteVermelho: "Digit8",
    socoVermelho: "Digit9",
    giroVermelho: "ShiftRight",
    reiniciarLuta: "KeyR",
    fecharLuta: "Escape",
    vencedorAzul: "F1",
    vencedorVermelho: "F2",
    proximoRound: "Enter"
};

const DEFINICOES_ATALHOS = [
    { id: "alternarCronometro", nome: "Iniciar / pausar cronômetro", descricao: "Inicia a luta ou alterna entre pausar e continuar." },
    { id: "coleteAzul", nome: "Colete azul", descricao: "Adiciona 2 pontos ao competidor azul." },
    { id: "capaceteAzul", nome: "Capacete azul", descricao: "Adiciona 3 pontos ao competidor azul." },
    { id: "socoAzul", nome: "Soco azul", descricao: "Adiciona 1 ponto ao competidor azul." },
    { id: "giroAzul", nome: "Ativar giro azul", descricao: "Ativa ou desativa o próximo golpe giratório azul." },
    { id: "coleteVermelho", nome: "Colete vermelho", descricao: "Adiciona 2 pontos ao competidor vermelho." },
    { id: "capaceteVermelho", nome: "Capacete vermelho", descricao: "Adiciona 3 pontos ao competidor vermelho." },
    { id: "socoVermelho", nome: "Soco vermelho", descricao: "Adiciona 1 ponto ao competidor vermelho." },
    { id: "giroVermelho", nome: "Ativar giro vermelho", descricao: "Ativa ou desativa o próximo golpe giratório vermelho." },
    { id: "reiniciarLuta", nome: "Reiniciar luta", descricao: "Zera pontos, faltas, rounds e cronômetro da luta atual." },
    { id: "fecharLuta", nome: "Fechar luta", descricao: "Fecha a luta e retorna à tela inicial." },
    { id: "vencedorAzul", nome: "Declarar azul vencedor", descricao: "Disponível quando o round termina empatado." },
    { id: "vencedorVermelho", nome: "Declarar vermelho vencedor", descricao: "Disponível quando o round termina empatado." },
    { id: "proximoRound", nome: "Iniciar próximo round", descricao: "Avança para o próximo round quando liberado." }
];

let atalhos = carregarAtalhos();
let capturaAtalhoId = null;

function carregarAtalhos() {
    try {
        const salvo = localStorage.getItem(CHAVE_ATALHOS_STORAGE);
        if (!salvo) return { ...ATALHOS_PADRAO };

        const dados = JSON.parse(salvo);
        const combinados = { ...ATALHOS_PADRAO };

        for (const definicao of DEFINICOES_ATALHOS) {
            if (typeof dados[definicao.id] === "string" && dados[definicao.id].trim()) {
                combinados[definicao.id] = dados[definicao.id];
            }
        }

        const valores = Object.values(combinados);
        if (new Set(valores).size !== valores.length) {
            return { ...ATALHOS_PADRAO };
        }

        return combinados;
    } catch (erro) {
        console.warn("Não foi possível carregar os atalhos salvos.", erro);
        return { ...ATALHOS_PADRAO };
    }
}

function salvarAtalhos() {
    try {
        localStorage.setItem(CHAVE_ATALHOS_STORAGE, JSON.stringify(atalhos));
        return true;
    } catch (erro) {
        console.error("Não foi possível salvar os atalhos.", erro);
        mensagemAtalhos.textContent = "Não foi possível salvar as alterações neste dispositivo.";
        return false;
    }
}

function nomeAmigavelTecla(codigo) {
    const nomes = {
        Space: "Espaço",
        ShiftLeft: "Shift esquerdo",
        ShiftRight: "Shift direito",
        Escape: "Esc",
        Enter: "Enter",
        Backspace: "Backspace",
        Tab: "Tab",
        CapsLock: "Caps Lock",
        ArrowUp: "Seta para cima",
        ArrowDown: "Seta para baixo",
        ArrowLeft: "Seta para esquerda",
        ArrowRight: "Seta para direita",
        Delete: "Delete"
    };

    if (nomes[codigo]) return nomes[codigo];
    if (/^Digit[0-9]$/.test(codigo)) return codigo.replace("Digit", "");
    if (/^Numpad[0-9]$/.test(codigo)) return `Num ${codigo.replace("Numpad", "")}`;
    if (/^Key[A-Z]$/.test(codigo)) return codigo.replace("Key", "");
    return codigo;
}

function renderizarListaAtalhos() {
    if (!listaAtalhos) return;

    listaAtalhos.innerHTML = DEFINICOES_ATALHOS.map(definicao => {
        const capturando = capturaAtalhoId === definicao.id;
        const tecla = capturando ? "Pressione uma tecla..." : nomeAmigavelTecla(atalhos[definicao.id]);

        return `
            <div class="atalho-item ${capturando ? "capturando" : ""}">
                <div class="atalho-info">
                    <strong>${definicao.nome}</strong>
                    <small>${definicao.descricao}</small>
                </div>
                <div class="atalho-controle">
                    <span class="atalho-tecla">${tecla}</span>
                    <button type="button" class="botao-alterar-atalho" data-capturar-atalho="${definicao.id}">
                        ${capturando ? "Aguardando tecla" : "Alterar"}
                    </button>
                    ${capturando ? `<button type="button" class="botao-cancelar-atalho" data-cancelar-captura="${definicao.id}">Cancelar</button>` : ""}
                </div>
            </div>
        `;
    }).join("");
}

listaAtalhos.addEventListener("click", evento => {
    const botaoCapturar = evento.target.closest("[data-capturar-atalho]");
    const botaoCancelar = evento.target.closest("[data-cancelar-captura]");

    if (botaoCancelar) {
        capturaAtalhoId = null;
        mensagemAtalhos.textContent = "Alteração cancelada.";
        renderizarListaAtalhos();
        return;
    }

    if (botaoCapturar) {
        capturaAtalhoId = botaoCapturar.dataset.capturarAtalho;
        mensagemAtalhos.textContent = "Pressione a tecla que deseja atribuir. Para usar Shift, pressione o lado esquerdo ou direito separadamente.";
        renderizarListaAtalhos();
    }
});

botaoRestaurarAtalhos.addEventListener("click", () => {
    atalhos = { ...ATALHOS_PADRAO };
    capturaAtalhoId = null;
    salvarAtalhos();
    renderizarListaAtalhos();
    mensagemAtalhos.textContent = "Comandos originais restaurados.";
});

function teclaPodeSerAtalho(codigo) {
    return Boolean(codigo) && ![
        "Unidentified",
        "ControlLeft", "ControlRight",
        "AltLeft", "AltRight",
        "MetaLeft", "MetaRight"
    ].includes(codigo);
}

function capturarTecla(evento) {
    if (!capturaAtalhoId || evento.repeat) return false;

    const codigo = evento.code;
    if (!teclaPodeSerAtalho(codigo)) {
        mensagemAtalhos.textContent = "Essa tecla não pode ser usada sozinha. Escolha outra.";
        evento.preventDefault();
        return true;
    }

    const conflito = DEFINICOES_ATALHOS.find(definicao =>
        definicao.id !== capturaAtalhoId && atalhos[definicao.id] === codigo
    );

    if (conflito) {
        mensagemAtalhos.textContent = `A tecla ${nomeAmigavelTecla(codigo)} já está atribuída a “${conflito.nome}”. Escolha outra tecla.`;
        evento.preventDefault();
        return true;
    }

    const definicao = DEFINICOES_ATALHOS.find(item => item.id === capturaAtalhoId);
    atalhos[capturaAtalhoId] = codigo;
    capturaAtalhoId = null;

    salvarAtalhos();
    renderizarListaAtalhos();
    mensagemAtalhos.textContent = `Comando “${definicao.nome}” atualizado para ${nomeAmigavelTecla(codigo)}.`;

    evento.preventDefault();
    return true;
}

function executarAtalho(id) {
    // Atalhos de combate só funcionam enquanto o placar estiver aberto.
    if (telaPlacar.classList.contains("hidden")) return false;

    switch (id) {
        case "alternarCronometro":
            if (cronometroAtivo) pausarCronometro();
            else iniciarCronometro();
            return true;

        case "coleteAzul": registrarPonto("azul", "colete"); return true;
        case "capaceteAzul": registrarPonto("azul", "capacete"); return true;
        case "socoAzul": registrarPonto("azul", "soco"); return true;
        case "giroAzul": registrarPonto("azul", "giro"); return true;
        case "coleteVermelho": registrarPonto("vermelho", "colete"); return true;
        case "capaceteVermelho": registrarPonto("vermelho", "capacete"); return true;
        case "socoVermelho": registrarPonto("vermelho", "soco"); return true;
        case "giroVermelho": registrarPonto("vermelho", "giro"); return true;

        case "reiniciarLuta":
            botaoReiniciarLuta.click();
            return true;

        case "fecharLuta":
            botaoFecharLuta.click();
            return true;

        case "vencedorAzul":
            if (!decisaoEmpate.classList.contains("hidden")) {
                botaoVencedorAzul.click();
            }
            return true;

        case "vencedorVermelho":
            if (!decisaoEmpate.classList.contains("hidden")) {
                botaoVencedorVermelho.click();
            }
            return true;

        case "proximoRound":
            if (!botaoProximoRound.classList.contains("hidden")) {
                botaoProximoRound.click();
            }
            return true;

        default:
            return false;
    }
}

window.addEventListener("keydown", evento => {
    if (capturaAtalhoId) {
        capturarTecla(evento);
        return;
    }

    const alvo = evento.target;
    const campoEditavel = alvo && (
        alvo.matches?.("input, textarea, select") ||
        alvo.isContentEditable
    );

    if (campoEditavel || evento.ctrlKey || evento.altKey || evento.metaKey || evento.repeat) {
        return;
    }

    if (telaPlacar.classList.contains("hidden")) return;

    const comando = DEFINICOES_ATALHOS.find(definicao => atalhos[definicao.id] === evento.code);
    if (!comando) return;

    const executado = executarAtalho(comando.id);
    if (executado) {
        evento.preventDefault();
        evento.stopPropagation();
    }
});

renderizarListaAtalhos();


botaoIniciar.addEventListener("click", iniciarCronometro);
botaoPausar.addEventListener("click", pausarCronometro);
