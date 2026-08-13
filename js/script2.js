function event_click() {
    alert("Pabens, agora você um virus comedor de popos vai te pegar");
}

const botao = document.getElementById('meuBotao');
const imagem = document.getElementById('minhaImagem');

botao.addEventListener('click', function() {
  imagem.classList.remove('hidden');
});