export default function btc() {
  async function fetchBtc() {
    const response = await fetch("https:/blockchain.info/ticker");
    const responseJson = await response.json();
    const preco = document.querySelector(".btc-preco");
    preco.innerText = (1000 / responseJson.BRL.sell).toFixed(4);
  }
  try {
    fetchBtc();
  } catch (error) {
    console.log(error);
  }
}
