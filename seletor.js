// SELECIONAR ELEMENTOS COM DOM, se selecionar algo que não existe retorna null
const animais = document.getElementById('animais')
//console.log(animais);

//SELECIONA PELA CLASSE, retorna uma HTMLCollection (ArrayLike)
const gridSection = document.getElementsByClassName('grid-section')

//SELECIONA TODAS AS UL'S, retorna uma HTMLCollection (ArrayLike)
const ul = document.getElementsByTagName('ul')
//console.log(ul[1])

// Seleciona o primeiro elemento que combina com o seu seletor css, retorna um htmlCollection 
const animais2 = document.querySelector(".animais")

const linksInternos = document.querySelector('[href^="#"]')

// Retorna uma nodelist
const animaisImg = document.querySelectorAll('.animais img');
//console.log(animaisImg)

animaisImg.forEach(function(item){
    //console.log(item)
})

// Retorne no console todas as imagens do site

const img = document.querySelectorAll('img');
img.forEach(function(item){
    console.log("img 1",item)
})

// Retorne no console apenas as imagens que começaram com a palavra imagem

const img2 = document.querySelectorAll('[src^="img/imagem"]');
img2.forEach(function(item){
    console.log("img 2",item)
})

// Selecione todos os links internos (onde o href começa com #)

const links = document.querySelectorAll('[href^="#"]')
console.log(links)


// Selecione o primeiro h2 dentro de .animais-descricao

const h2_animais = document.querySelector('.animais-descricao h2')
console.log(h2_animais)

// Selecione o último p do site

const p = document.querySelector(".copy p")
console.log(p)

