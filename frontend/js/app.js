
const botaoCriarLuta = document.getElementById("btnCriarLuta");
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

    alert("Em breve: configuração de uma nova luta!");

});
