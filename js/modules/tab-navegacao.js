export default function tabNav() {
  const tab_menu = document.querySelectorAll('[data-tab="menu"] li');
  const tab_content = document.querySelectorAll('[data-tab="content"] section');
  tab_content[0].classList.add("ativo");

  if (tab_menu.length > 0 && tab_content.length > 0) {
    function tabAtiva(index) {
      tab_content.forEach((item) => {
        item.classList.remove("ativo");
      });
      const direcao = tab_content[index].dataset.anime;
      tab_content[index].classList.add("ativo", direcao);
    }

    tab_menu.forEach((i, index) => {
      i.addEventListener("click", function () {
        tabAtiva(index);
      });
    });
  }
}
