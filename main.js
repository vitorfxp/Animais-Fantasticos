// Transversing e Manipulação
const h1 = document.querySelector("h1");

// h1.innerHTML = "<p>Aborgue<p>";

const animais = document.querySelector(".animais-lista");

console.log(
  animais.parentElement,
  "pai",
  animais.parentElement.parentElement,
  "pai do pai",
  animais.previousSibling,
  animais.nextElementSibling,
  animais.children,
  animais.children[0],
);
