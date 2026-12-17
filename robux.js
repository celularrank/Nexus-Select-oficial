// Tabela de Robux: [quantidade, preço em reais]. Para mudar um preço, troque o número.
const tabelaRobux = [
  [10, 0.75], [20, 1.5], [30, 2.25], [40, 3], [50, 3.23],
  [100, 6.06], [150, 9.29], [200, 12.11], [251, 15], [300, 17.88],
  [400, 23.94], [415, 25], [500, 28.84], [600, 34.9], [800, 46.73],
  [1000, 57.69], [1200, 69.8], [1300, 75.57], [1500, 86.53], [1700, 98.65],
  [2000, 115.38], [2500, 144.22], [2800, 162.1], [3000, 173.06], [3500, 201.91],
  [3627, 200], [4000, 230.75], [4500, 259.6], [5000, 288.44], [5250, 294.9],
  [7500, 432.66]
];

// Links de pagamento (opcional). Exemplo: 400: "https://link-do-pagamento",
const linksRobux = {};

// Remove os cartões de exemplo antigos que ainda estiverem no produtos.js
for (let i = produtos.length - 1; i >= 0; i--) {
  if (produtos[i].categoria === "Robux") produtos.splice(i, 1);
}

tabelaRobux.forEach(function (r) {
  produtos.push({
    jogo: "Roblox",
    categoria: "Robux",
    robux: r[0],
    nome: r[0] + " Robux",
    descricao: "Código para resgatar no Roblox.",
    preco: r[1],
    link: linksRobux[r[0]] || ""
  });
});
