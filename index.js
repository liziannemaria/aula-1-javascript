function mudarMensagem(){ // Função que muda a mensagem quando o botão é clicado
const mensagem=document.getElementById("mensagem");
mensagem.innerHTML= "Você foi contemplado com 5% de desconto. <br> Aproveite";
const mudarBot=document.getElementById("botao");
mudarBot.innerHTML="Eu quero";
const mudarTitulo=document.getElementById("titulo");
mudarTitulo.innerHTML="Surpresa!!!";
}