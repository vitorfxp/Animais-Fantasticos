export default function accordionNav() {
  const accordion_list = document.querySelectorAll(
    '[data-anime="accordion"] dt',
  );

  function accordionAtivo() {
    this.classList.toggle("ativo");
    this.nextElementSibling.classList.toggle("ativo");
  }

  if (accordion_list.length > 0) {
    accordion_list.forEach((i) => {
      i.addEventListener("click", accordionAtivo);
    });
  }
}
