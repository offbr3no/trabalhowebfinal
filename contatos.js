/* ================= FORMULÁRIO ================= */

// Seleciona o formulário pelo ID
const formulario = document.getElementById("formulario");



/* ================= EVENTO SUBMIT ================= */

// Executa quando o formulário for enviado
formulario.addEventListener("submit", function(event){

    // Impede o recarregamento da página
    event.preventDefault();



    /* ================= NOME USUÁRIO ================= */

    // Pega o valor digitado no input nome
    const nome = document.getElementById("nome").value;



    /* ================= ALERTA ================= */

    // Exibe mensagem personalizada
    alert(
        "Obrigado pelo contato, " + nome + "!"
    );

});