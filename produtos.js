const DISCORD = "https://discord.gg/fTtDgnXFF";

// estoque: quantidade disponível. Se for 0, aparece "Esgotado".
// Produtos sem a palavra estoque (os serviços) não têm limite.
// link: cole aqui o link de pagamento do produto.
const produtos = [
  // ---------- Contas ----------
  { nome: "Conta Aleatória", categoria: "Contas", descricao: "Level aleatório. Pode vir espada (não das perfeitas) e fruta Dragon, Yeti, Hellfire ou Dough.", preco: 5, estoque: 6, link: "" },
  { nome: "Conta Sea 2", categoria: "Contas", descricao: "Level de 700 a 1500. Pode vir com fruta e com Electric Claw ou Sharkman Karate.", preco: 3.4, estoque: 5, link: "" },
  { nome: "Conta Sea 3", categoria: "Contas", descricao: "Level de 1500 a 2600. Pode vir com SuperHuman. Espada, fruta e raça: 50% de chance de vir.", preco: 6, estoque: 5, link: "" },
  { nome: "Conta Max 2800", categoria: "Contas", descricao: "Godhuman 100%. Sanguine Art 50%. Espada, fruta, raça, fragmentos e Beli: 90% de chance de vir.", preco: 7.2, estoque: 0, link: "" },

  // ---------- Frutas ----------
  { nome: "Fruta Mítica e Lendária", categoria: "Frutas", descricao: "Fruta sorteada: pode ser qualquer fruta mítica ou lendária. Não dá para escolher.", preco: 6.3, estoque: 5, link: "" },

  // ---------- Estilos de luta ----------
  { nome: "SuperHuman", categoria: "Estilos de luta", descricao: "Estilo de luta SuperHuman.", preco: 8, link: "" },
  { nome: "Death Step", categoria: "Estilos de luta", descricao: "Estilo de luta Death Step.", preco: 5, link: "" },
  { nome: "Sharkman Karate", categoria: "Estilos de luta", descricao: "Estilo de luta Sharkman Karate.", preco: 5, link: "" },
  { nome: "Electric Claw", categoria: "Estilos de luta", descricao: "Estilo de luta Electric Claw.", preco: 5, link: "" },
  { nome: "Dragon Talon", categoria: "Estilos de luta", descricao: "Estilo de luta Dragon Talon.", preco: 10, link: "" },
  { nome: "God Human", categoria: "Estilos de luta", descricao: "Estilo de luta God Human.", preco: 20, link: "" },
  { nome: "Sanguine Art", categoria: "Estilos de luta", descricao: "Coração + material.", preco: 30, link: "" },
  { nome: "Somente material Sanguine", categoria: "Estilos de luta", descricao: "Só o material do Sanguine Art.", preco: 10, link: "" },

  // ---------- Espadas ----------
  { nome: "CDK", categoria: "Espadas", descricao: "Precisa ter Yama e Tushita.", preco: 25, link: "" },
  { nome: "Tushita", categoria: "Espadas", descricao: "Espada Tushita.", preco: 15, link: "" },
  { nome: "Yama", categoria: "Espadas", descricao: "Espada Yama.", preco: 10, link: "" },
  { nome: "TTK", categoria: "Espadas", descricao: "Trio de espadas TTK.", preco: 30, link: "" },
  { nome: "TTK com 2x Maestria", categoria: "Espadas", descricao: "Valor do TTK com 2x Maestria.", preco: 10, link: "" },
  { nome: "Cada espada TTK", categoria: "Espadas", descricao: "Preço de cada espada do TTK.", preco: 9, link: "" },
  { nome: "Mini Yoru", categoria: "Espadas", descricao: "Obrigatório ter os Haki.", preco: 50, link: "" },
  { nome: "Mini Yoru com 2x Drop", categoria: "Espadas", descricao: "Valor do Mini Yoru com 2x Drop.", preco: 40, link: "" },
  { nome: "Foice Sagrada", categoria: "Espadas", descricao: "Foice Sagrada.", preco: 10, link: "" },
  { nome: "Spikey Trident", categoria: "Espadas", descricao: "Spikey Trident.", preco: 8, link: "" },
  { nome: "Pole V1 e V2", categoria: "Espadas", descricao: "Pole V1 e V2.", preco: 10, link: "" },
  { nome: "Shark Anchor", categoria: "Espadas", descricao: "Shark Anchor.", preco: 20, link: "" },
  { nome: "Fox Lamp", categoria: "Espadas", descricao: "Fox Lamp.", preco: 30, link: "" },
  { nome: "Dragon Heart", categoria: "Espadas", descricao: "Obrigatório ter Draco.", preco: 20, link: "" },
  { nome: "Yoru V2", categoria: "Espadas", descricao: "Yoru V2.", preco: 15, link: "" },
  { nome: "Yoru V3", categoria: "Espadas", descricao: "Yoru V3.", preco: 50, link: "" },
  { nome: "Soul Guitar", categoria: "Espadas", descricao: "Soul Guitar.", preco: 20, link: "" },

  // ---------- Raças V4 ----------
  { nome: "1 Engrenagem V4", categoria: "Raças V4", descricao: "Não vale para a raça Draco. Precisa ter a raça no V3 e os fragmentos.", preco: 15, link: "" },
  { nome: "1 Raça V4 Full", categoria: "Raças V4", descricao: "Não vale para a raça Draco. Precisa ter a raça no V3 e os fragmentos.", preco: 40, link: "" },
  { nome: "2 Raças V4 Full", categoria: "Raças V4", descricao: "Não vale para a raça Draco. Precisa ter as raças no V3 e os fragmentos.", preco: 75, link: "" },
  { nome: "3 Raças V4 Full", categoria: "Raças V4", descricao: "Não vale para a raça Draco. Precisa ter as raças no V3 e os fragmentos.", preco: 110, link: "" },

  // ---------- Evolução (no carrinho, use + para escolher a quantidade) ----------
  { nome: "Fragmentos (a cada 1K)", categoria: "Evolução", descricao: "Preço de cada 1K. No carrinho, a quantidade é o número de milhares.", preco: 1, link: "" },
  { nome: "Beli (a cada 1M)", categoria: "Evolução", descricao: "Preço de cada 1M. No carrinho, a quantidade é o número de milhões.", preco: 1, link: "" },
  { nome: "Maestria (a cada 100)", categoria: "Evolução", descricao: "Preço de cada 100 de maestria. No carrinho, a quantidade é o número de centenas.", preco: 5, link: "" }
];
