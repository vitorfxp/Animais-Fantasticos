export default function btc() {
  try {
    async function fetchBtc() {
      const response = await fetch("https:/blockchain.info/ticker");
      const responseJson = await response.json();
      const preco = document.querySelector(".btc-preco");
      preco.innerText = (1000 / responseJson.BRL.sell).toFixed(4);
    }
    fetchBtc();
  } catch (error) {
    console.log(error);
  }
}
