// CLASSES
const menu = document.querySelector(".menu")

menu.className = menu.className + " vermelho"


menu.classList.add("ativo")
menu.classList.remove("azul")
menu.classList.toggle("azul")

if(menu.classList.contains("azul")){
    console.log("possui azul")
}

// ATRIBUTOS => retorna primeiro a classe do objeto html selecionado e depois retorna o id, e se colocado outro atributo, retorna ele conforme for adicionando no arrray.

const animais = document.querySelector('.animais')

//console.log(animais.attributes)


const img = document.querySelector("img")

console.log(img.getAttribute('src'))

// Adicione a classe ativo a todos os itens do menu

let menu_items = document.querySelectorAll(".menu ul li")

menu_items.forEach((i) => {
    i.className += " ativo"
    console.log(i)
})

// Remove a classe ativo de todos os itens do menu e mantenha apenas no primeiro

menu_items.forEach((i, array) => {
     if(array !== 0){
        i.classList.toggle("ativo")
     }
})


// Verifique se as imagens possuem o atributo alt

document.querySelectorAll('img').forEach((i) => {
   const tem = i.hasAttribute("alt")

    if(!tem){
        console.log(`a imagem não tem atributo alt: ${i.getAttribute("src")}`)
    }
})


// Modifique o href do link externo no menu

let menu_links = document.querySelector('a[href^="http"')
menu_links.setAttribute("href", "ABORGUE")

console.log(menu_links)



