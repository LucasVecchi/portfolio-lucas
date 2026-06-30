// ==========================================
// ALTERAR TEMA CLARO / ESCURO
// ==========================================

// Seleciona o botão
const botaoTema = document.getElementById("tema");

// Evento de clique
botaoTema.addEventListener("click", function () {

    // Adiciona ou remove a classe "dark"
    document.body.classList.toggle("dark");

    // Altera o texto do botão
    if (document.body.classList.contains("dark")) {
        botaoTema.textContent = "☀️ Tema Claro";
    } else {
        botaoTema.textContent = "🌙 Tema Escuro";
    }

});

// ==========================================
// FORMULÁRIO DE CONTATO
// ==========================================

// Seleciona o formulário
const formulario = document.getElementById("formContato");

// Evento de envio
formulario.addEventListener("submit", function (event) {

    // Impede o envio da página
    event.preventDefault();

    // Captura os valores
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Verifica se os campos estão vazios
    if (nome === "" || email === "" || mensagem === "") {

        alert("Preencha todos os campos.");

        return;
    }

    // Expressão para validar e-mail
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Verifica se o e-mail é válido
    if (!regexEmail.test(email)) {

        alert("Digite um e-mail válido.");

        return;
    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso!");

    // Limpa os campos
    formulario.reset();

});