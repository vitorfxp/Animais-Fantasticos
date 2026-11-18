import numeros from "./numeros.js";

export default function animaisFetch() {
  async function fetchApi(url) {
    try {
      const animaisResponse = await fetch(url);
      const animaisJson = await animaisResponse.json();
      const numeroGrid = document.querySelector(".numeros-grid");

      animaisJson.forEach((e) => {
        const div = createAnimais(e);
        numeroGrid.appendChild(div);
      });
      numeros();
    } catch (error) {
      console.log(error);
    }
  }

  function createAnimais(animal) {
    const div = document.createElement("div");
    div.classList.add("numero-animal");

    div.innerHTML = `<h3>${animal.especie}</h3> <span data-numero>${animal.total}</span>`;

    return div;
  }

  fetchApi("./animais.json");
}
