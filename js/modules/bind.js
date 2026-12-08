export default function bindEvents(objeto, ...metodos) {
  metodos.forEach((nome) => {
    objeto[nome] = objeto[nome].bind(objeto);
  });
  return objeto;
}
