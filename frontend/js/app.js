const telaInicial = document.getElementById("telaInicial");
const telaConfiguracao = document.getElementById("telaConfiguracao");

const botaoCriarLuta = document.getElementById("btnCriarLuta");
const botaoVoltar = document.getElementById("btnVoltar");

const formulario = document.getElementById("formLuta");

const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");

const mensagemErro = document.getElementById("mensagemErro");
const status = document.getElementById("status");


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

        alert(
            `${resposta.mensagem}\n` +
            `Duração: ${resposta.minutos}:${String(resposta.segundos).padStart(2, "0")}\n` +
            `Tempo total: ${resposta.tempo_total} segundos`
        );

        console.log("Configuração recebida:", resposta);

    } catch (erro) {
        mensagemErro.textContent = "Não foi possível configurar a luta.";
        console.error(erro);
    }
});