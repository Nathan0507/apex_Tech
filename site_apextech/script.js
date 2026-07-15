// Aguarda o HTML inteiro carregar antes de rodar o script
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleciona o formulário
    const form = document.querySelector('.contato-form');

    if (form) {
        console.log("Formulário encontrado com sucesso!"); // Vai aparecer no seu console

        // Ouve o evento de envio
        form.addEventListener('submit', function(event) {
            // Impede a página de recarregar
            event.preventDefault();

            // Pega os inputs e a textarea
            const inputs = form.querySelectorAll('input');
            const nome = inputs[0].value.trim();
            const email = inputs[1].value.trim();
            const mensagem = form.querySelector('textarea').value.trim();

            // Validação
            if (nome === "" || email === "" || mensagem === "") {
                alert("Por favor, preencha todos os campos antes de enviar!");
                return;
            }

            // Sucesso
            alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`);
            form.reset();
        });
    } else {
        console.log("Erro: O formulário com a classe '.contato-form' não foi encontrado.");
    }
});