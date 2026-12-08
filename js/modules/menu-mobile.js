import outsideClick from "./outside.js";

export default function menuMobile() {
  const button = document.querySelector('[data-menu="button"]');
  const list = document.querySelector('[data-menu="list"]');
  const eventos = ["touchstart", "click"];

  function openMenu(event) {
    event.preventDefault();
    list.classList.add("ativo");
    button.classList.add("ativo");
    outsideClick(list, eventos, () => {
      list.classList.remove("ativo");
      button.classList.remove("ativo");
    });
  }

  eventos.forEach((i) => {
    button.addEventListener(i, openMenu);
  });
}
