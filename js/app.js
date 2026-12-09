// 1. Encontramos os elementos do HTML.
const formulario = document.querySelector("#form-nome");
const inputNome = document.querySelector("#input-nome");
const mensagem = document.querySelector("#mensagem1");

console.log(mensagem);

// 2. Criamos uma função para mostrar uma mensagem.
function mostrarMensagem() {
  // value pega o que foi digitado no input.
  const nome = inputNome.value;

  if (nome === "") {
    mensagem.textContent = "Digite seu nome primeiro.";
    return;
  }

  // textContent altera o texto do elemento HTML.
  mensagem.textContent = "Olá, " + nome + "! Você está aprendendo JavaScript.";
  inputNome.value = "";
  inputNome.focus();
}

// 3. Quando o formulário for enviado, a função será executada.
formulario.addEventListener("submit", function (evento) {
  // Evita que a página seja recarregada.
  evento.preventDefault();
  mostrarMensagem();
});
