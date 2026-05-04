function iniciar() {
  document.querySelector(".tela1").style.display = "none";
  document.getElementById("conteudo").style.display = "block";

  // tocar música
  document.getElementById("musica").play();

  // animar fotos
  setTimeout(() => {
    document.querySelectorAll(".foto img").forEach(img => {
      img.classList.add("ativa");
    });
  }, 300);
}

function mostrarCarta() {
  document.getElementById("carta").style.display = "block";
}

// corações caindo
setInterval(() => {
  const coracao = document.createElement("div");
  coracao.innerHTML = "❤️";
  coracao.classList.add("coracao");
  coracao.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(coracao);

  setTimeout(() => coracao.remove(), 5000);
}, 300);