// Dimensoes e dista
const section = document.querySelector(".animais-lista")

section.clientHeight
section.scrollHeight
section.offsetTop

// e uma função que guarda diversos valores de distancia e dimensao de um determinado elemnto html
const rect = section.getBoundingClientRect();

// console.log("Numero: ",rect)
// console.log(window.innerHeight, window.innerWidth, window.pageYOffset)

// usado para responsividade
const small = window.matchMedia('(max-width: 600px)')

if(small.matches){
    // console.log("600px ou menos")
}

// Verifique a distância da primeira imagem
// em relação ao topo da página

const img = document.querySelector('img')

console.log(img.offsetTop)

// Retorne a soma da largura de todas as imagens



// Verifique se os links da página possuem
// o mínimo recomendado para telas utilizadas
// com o dedo. (48px/48px de acordo com o google)

const links = document.querySelectorAll('a')

links.forEach((link) => {
    if(link.offsetHeight === 48 && link.offsetWidth === 48){
        console.log("o tamanho é o recomendado")
    } else {
        console.log(`O tamanho não é recomendado ${link.offsetHeight } | ${link.offsetWidth }`)
    }
})

// Se o browser for menor que 720px,
// adicione a classe menu-mobile ao menu

const mobile = window.matchMedia('(max-width: 720px)')
const menu = document.querySelector('.menu')

if(small.matches){
   menu.className += " menu-mobile"
   console.log(menu)
}
