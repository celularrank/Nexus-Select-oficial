# Nexus-Select-oficial
Nexus-Select-oficial
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nexus Select | Loja de Blox Fruits</title>
<link href="https://fonts.googleapis.com/css2?family=Russo+One&family=Rubik:wght@400;600&display=swap" rel="stylesheet">
<style>
  /* Mude as cores aqui */
  :root {
    color-scheme: dark;
    --fundo: #140a2e;
    --bloco: #22124a;
    --roxo: #9d4dff;
    --ciano: #2ee6ff;
    --texto: #f3efff;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--fundo);
    color: var(--texto);
    font-family: Rubik, system-ui, sans-serif;
    line-height: 1.5;
  }
  header {
    min-height: 70vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 32px 20px;
    background: radial-gradient(circle at 50% 35%, #4b1d9e 0%, var(--fundo) 70%);
    border-bottom: 3px solid var(--ciano);
  }
  h1 {
    font-family: "Russo One", Impact, sans-serif;
    font-size: clamp(3rem, 14vw, 7rem);
    line-height: 1;
    text-transform: uppercase;
    text-shadow: 4px 4px 0 var(--roxo), 0 0 28px var(--ciano);
  }
  header p { margin: 20px 0 28px; font-size: 1.15rem; }
  .botao {
    background: var(--ciano);
    color: #140a2e;
    font-weight: 600;
    text-decoration: none;
    padding: 14px 28px;
    border-radius: 8px;
    box-shadow: 0 5px 0 var(--roxo);
  }
  .botao:hover, .botao:focus-visible { background: #fff; }
  main { max-width: 800px; margin: 0 auto; padding: 40px 20px; }
  h2 { font-family: "Russo One", Impact, sans-serif; margin-bottom: 20px; }
  ul {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
  }
  li { background: var(--bloco); border-left: 5px solid var(--roxo); padding: 18px; }
  li strong { display: block; font-size: 1.15rem; }
  footer { text-align: center; padding: 24px 20px; font-size: .85rem; opacity: .75; }
</style>
</head>
<body>
  <header>
    <h1>Nexus<br>Select</h1>
    <p>Sua loja de Blox Fruits</p>
    <!-- Troque SEU-CONVITE pelo convite do seu Discord -->
    <a class="botao" href="https://discord.gg/SEU-CONVITE">Entrar no Discord</a>
  </header>

  <main>
    <h2>O que temos</h2>
    <ul>
      <li><strong>Contas</strong>Level máximo, Sea 2 e Sea 3</li>
      <li><strong>Frutas</strong>Míticas e aleatórias</li>
      <li><strong>Serviço de farm</strong>Fale com a gente no Discord</li>
    </ul>
  </main>

  <footer>Nexus Select não é afiliada à Roblox nem ao Blox Fruits.</footer>
</body>
</html>
