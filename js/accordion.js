export default function accordionNav() {
  const accordion_list = document.querySelectorAll(
    '[data-anime="accordion"] dt',
  );

  if (accordion_list.length > 0) {
    function accordionAtivo() {
      this.classList.toggle("ativo");
      this.nextElementSibling.classList.toggle("ativo");
    }

    accordion_list.forEach((i) => {
      i.addEventListener("click", accordionAtivo);
    });
  }
}
