// const body = document.querySelector("body");
// const cores = ["blue", "red"];
// let i = 0;

// setInterval(() => {
//   body.style.background = cores[i];
//   i = i + 1 % cores.length;
// }, 2000);
  

const iniciar = document.querySelector(".iniciar")
const pausar = document.querySelector(".pausar")
const tempo = document.querySelector(".tempo")

iniciar.addEventListener("click", inciarTempo)
pausar.addEventListener("click", pausarTempo)
pausar.addEventListener("dblclick", resetarTempo)


let i = 0;
let timer;

function inciarTempo() {

}

function pausarTempo() {

}

function resetarTempo () {

}