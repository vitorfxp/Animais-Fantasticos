// Transversing e Manipulação
const h1 = document.querySelector("h1");

// h1.innerHTML = "<p>Aborgue<p>";

// const animais = document.querySelector(".animais-lista");

// console.log(
//   animais.parentElement,
//   "pai",
//   animais.parentElement.parentElement,
//   "pai do pai",
//   animais.previousSibling,
//   animais.nextElementSibling,
//   animais.children,
//   animais.children[0],
// );

// Aula parte 2

const lista = document.querySelector(".animais-lista");
const contato = document.querySelector(".contato");
const titulo = contato.querySelector(".titulo");

// contato.appendChild(lista); // move lista para o final de contato
// contato.insertBefore(lista, titulo); // insere a lista antes de titulo
// contato.removeChild(titulo); // remove titulo de contato
// contato.replaceChild(lista, titulo); // substitui titulo por lista

// Exercícios

// Duplique o menu e adicione ele em copy

const menu = document.querySelector(".menu");

const menu_clonado = menu.cloneNode(true);

const copy = document.querySelector(".copy");
const p = copy.querySelector("p");

copy.insertBefore(menu_clonado, p);

// Selecione o primeiro DT da dl de Faq

const dl = document.querySelector("dl");

dl.firstChild;

console.log(dl.children[0]);

// Selecione o DD referente ao primeiro DT

console.log(dl.children[0].nextElementSibling);

// Substitua o conteúdo html de .faq pelo de .animais

const animais = document.querySelector(".animais");

dl.innerHTML = animais.innerHTML;
