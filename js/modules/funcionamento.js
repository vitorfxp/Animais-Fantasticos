export default function funcionamento() {
  const funcionamento = document.querySelector("[data-semana]");
  const dias_semana = funcionamento.dataset.semana.split(",").map(Number);
  const horario = funcionamento.dataset.horario.split(",").map(Number);

  const data_agora = new Date();
  const dia_agora = data_agora.getDay();
  const horario_agora = data_agora.getHours();

  const dia_aberto = dias_semana.includes(dia_agora);

  const horario_aberto =
    horario_agora >= horario[0] && horario_agora < horario[1];

  if (dia_aberto && horario_aberto) {
    funcionamento.classList.add("aberto");
  }
}
