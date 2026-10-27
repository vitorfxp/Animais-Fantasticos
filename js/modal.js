export default function modal() {
  const botaoAbrir = document.querySelector('[data-modal="abrir"]');
  const botaoFechar = document.querySelector('[data-modal="fechar"]');
  const modal = document.querySelector(".modal-container");

  if (botaoAbrir && botaoFechar && modal) {
    function abrir(event) {
      event.preventDefault();
      modal.classList.add("ativo");
    }

    function fechar(event) {
      event.preventDefault();
      modal.classList.remove("ativo");
    }

    function cliqueFora(event) {
      if (event.target === this) {
        fechar(event);
      }
    }

    botaoAbrir.addEventListener("click", abrir);
    botaoFechar.addEventListener("click", fechar);
    modal.addEventListener("click", cliqueFora);
  }
}
