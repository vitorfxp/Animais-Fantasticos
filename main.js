const img = document.querySelector('img')


function teste(event){
    console.log(this)
    console.log(event.currentTarget)
}

img.addEventListener('click', teste)

img.addEventListener('click', (event) => {
    console.log(event.preventDefault())
    console.log(event.currentTarget)
})

