
function pegarDadosFormulario(event) {

    // Impede o comportamento padrão do formulário
    event.preventDefault();

    // Pega o formulário enviado
    const formulario = event.target;

    // Transforma os dados do formulário em um objeto
    const dados = Object.fromEntries(new FormData(formulario));

    // Exibe o objeto no console
    console.log(dados);

    // Exibe os dados cadastrados na página
    const resultado = document.getElementById("resultado");

    resultado.textContent = JSON.stringify(dados, null, 4);
}

// Pega o formulário pelo ID
const formulario = document.getElementById("meuFormulario");

// Adiciona o evento de envio
formulario.addEventListener("submit", pegarDadosFormulario);
