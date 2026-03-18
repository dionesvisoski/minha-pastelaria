// Aguarda o carregamento completo do DOM (HTML) para garantir que todos os elementos existam antes de executar o JavaScript
document.addEventListener("DOMContentLoaded", function() {
    
    // Obtém referências aos elementos do Modal da galeria
    const modal = document.getElementById("modal-imagem"); // Elemento container do modal
    const modalImg = document.getElementById("img-ampliada"); // Elemento img que exibe a imagem ampliada
    const legenda = document.getElementById("legenda"); // Elemento que exibe a legenda da imagem
    const botaoFechar = document.querySelector(".fechar"); // Botão 'X' para fechar o modal

    // Seleciona todas as imagens que possuem a classe 'img-galeria'
    const imagens = document.querySelectorAll(".img-galeria");

    // Percorre cada imagem e adiciona evento de clique
    imagens.forEach(img => {
        img.addEventListener("click", function() {
            // Verifica se o modal e a imagem existem
            if (modal && modalImg) {
                modal.style.display = "block"; // Exibe o modal
                modalImg.src = this.src; // Define a fonte da imagem ampliada como a imagem clicada
                legenda.textContent = this.alt; // Define a legenda como o atributo 'alt' da imagem
            }
        });
    });

    // Fechar o modal ao clicar no botão 'X'
    if (botaoFechar) {
        botaoFechar.onclick = function() {
            modal.style.display = "none"; // Oculta o modal
        }
    }

    // Fechar o modal clicando fora da imagem (no fundo escuro/preto)
    window.onclick = function(e) {
        // Se o clique foi no modal e não no conteúdo dentro dele
        if (e.target === modal) {
            modal.style.display = "none"; // Oculta o modal
        }
    }
});