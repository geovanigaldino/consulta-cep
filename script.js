const formulario = document.getElementById("formulario");
const campoCep = document.getElementById("cep");
const botaoBuscar = document.getElementById("botaoBuscar");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    buscarCep();
});

async function buscarCep() {
    // Captura o CEP e remove pontos, hífens e outros caracteres.
    const cep = campoCep.value.trim().replace(/\D/g, "");

    resultado.hidden = true;
    mensagem.classList.remove("erro");

    // Verifica se o campo foi preenchido.
    if (cep === "") {
        mostrarMensagem("Digite um CEP para realizar a busca.", true);
        campoCep.focus();
        return;
    }

    // Verifica se o CEP possui exatamente oito números.
    if (cep.length !== 8) {
        mostrarMensagem("O CEP deve conter exatamente 8 números.", true);
        campoCep.focus();
        return;
    }

    const enderecoAPI = `https://viacep.com.br/ws/${cep}/json/`;

    try {
        botaoBuscar.disabled = true;
        mostrarMensagem("Buscando endereço...");

        // Consulta a API ViaCEP
        const resposta = await fetch(enderecoAPI);

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar o serviço.");
        }

        // Converte a resposta para um objeto JavaScript.
        const dados = await resposta.json();

        // Verifica se o CEP foi encontrado.
        if (dados.erro) {
            mostrarMensagem("CEP não encontrado. Verifique o número digitado.", true);
            return;
        }

        // Apresenta os dados na página sem recarregá-la.
        document.getElementById("resultadoCep").textContent = dados.cep || "Não informado";
        document.getElementById("logradouro").textContent = dados.logradouro || "Não informado";
        document.getElementById("bairro").textContent = dados.bairro || "Não informado";
        document.getElementById("cidade").textContent = dados.localidade || "Não informado";
        document.getElementById("estado").textContent = dados.uf || "Não informado";

        resultado.hidden = false;
        mostrarMensagem("Endereço encontrado com sucesso!");
    } catch (erro) {
        mostrarMensagem("Falha na comunicação com a API. Verifique sua internet e tente novamente.", true);
        console.error(erro);
    } finally {
        botaoBuscar.disabled = false;
    }
}

function mostrarMensagem(texto, erro = false) {
    mensagem.textContent = texto;
    mensagem.classList.toggle("erro", erro);
}
