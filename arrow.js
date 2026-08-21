// ARROW function(tira o function e adiciona o =>) e exercicios

// Mostre no console cada parágrado do site

const p = document.querySelectorAll("p");

p.forEach((i) => {
  console.log("e um paragrafo", i);
});

// Mostre o texto dos parágrafos no console

p.forEach((i) => {
  console.log(i.innerText);
});

// Como corrigir os erros abaixo:
const imgs = document.querySelectorAll("img");

imgs.forEach((item, index) => {
  console.log(item, index);
});

let i = 0;
imgs.forEach(() => {
  console.log(i++);
});

imgs.forEach(() => console.log(i++));
