// Seleciona os elementos do HTML
const contadorElemento = document.getElementById('contador');
const botaoElemento = document.getElementById('botao');

// Inicializa o valor do contador
let contador = 0;

// Adiciona um "ouvinte" de evento de clique ao botão
botaoElemento.addEventListener('click', function() {
    // Incrementa o contador
    contador++;
    // Atualiza o texto do elemento contador com o novo valor
    contadorElemento.textContent = contador;
});