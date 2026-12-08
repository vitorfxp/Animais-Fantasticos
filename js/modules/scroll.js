class Scroll {
  smoothScroll() {
    const links_internos = document.querySelectorAll(
      '[data-menu="suave"] a[href^="#"]',
    );

    function scrollSection(event) {
      event.preventDefault();
      const href = event.currentTarget.getAttribute("href");
      const section = document.querySelector(href);

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    links_internos.forEach((i) => {
      i.addEventListener("click", scrollSection);
    });
  }
  scrollAnimation() {
    const sections = document.querySelectorAll('[data-anime="scroll"]');

    function animaScroll() {
      sections.forEach((i) => {
        const topo = i.getBoundingClientRect().top;
        const isSectionVisible = topo - window.innerHeight * 0.6 < 0;
        if (isSectionVisible) {
          i.classList.add("ativo");
        } else if (i.classList.contains("ativo")) {
          i.classList.remove("ativo");
        }
      });
    }

    animaScroll();

    window.addEventListener("scroll", animaScroll);
  }
}

export const scroll = new Scroll();
