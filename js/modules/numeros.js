export default function numeros() {
  const numeros = document.querySelectorAll("[data-numero]");
  function animacao() {
    numeros.forEach((i) => {
      const total = +i.innerText;
      const incremento = Math.floor(total / 50);

      let start = 0;
      const timer = setInterval(() => {
        start = incremento + start;

        i.innerText = start;

        if (start > total) {
          i.innerText = total;
          clearInterval(timer);
        }
      }, 25 * Math.random());
    });
  }

  function handleMutation(mutation) {
    if (mutation[0].target.classList.contains("ativo")) {
      observer.disconnect();
      animacao();
    }
  }

  const observeTarget = document.querySelector(".numeros");
  const observer = new MutationObserver(handleMutation);

  observer.observe(observeTarget, {
    attributes: true,
  });
}
