// const img = document.querySelector('img')


// function teste(event){
//     console.log(this)
//     console.log(event.currentTarget)
// }

// img.addEventListener('click', teste)

// img.addEventListener('click', (event) => {
//     console.log(event.preventDefault())
//     console.log(event.currentTarget)
// })

// Quando o usuário clicar nos links internos do site,
// adicione a classe ativo ao item clicado e remova dos
// demais itens caso eles possuam a mesma. Previna
// o comportamento padrão desses links

const linksInternos = document.querySelectorAll("[href^='#']")

function linkAtivo (event){
   event.preventDefault()
   linksInternos.forEach((i) => {
    i.classList.remove("ativo")
   })
   event.currentTarget.classList.add("ativo")
}


linksInternos.forEach((link) => {
    link.addEventListener('click', linkAtivo)
})


// Selecione todos os elementos do site começando a partir do body,
// ao clique mostre exatamente quais elementos estão sendo clicados

// const tudo = document.querySelectorAll('body')


// tudo.forEach((i) => {
//     i.addEventListener('click', (event) => {
//         console.log(event.target)
//     })
// })


// Utilizando o código anterior, ao invés de mostrar no console,
// remova o elemento que está sendo clicado, o método remove() remove um elemento


// tudo.forEach((i) => {
//     i.addEventListener('click', (event) => {
//         console.log(event.target.remove())
//     })
// })



// Se o usuário clicar na tecla (t), aumente todo o texto do site. 

function cliclouT(event){
    console.log(event.key)
    if(event.key === 't'){
        document.documentElement.classList.toggle('textomaior')
    }
}

window.addEventListener('keydown',cliclouT)
