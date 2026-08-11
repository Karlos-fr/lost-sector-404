import "./styles/global.css";

import { GAME_CONFIG } from "./game/config";

const app = document.querySelector<HTMLElement>("#app");

if (!app) {
  throw new Error("Le point de montage #app est introuvable.");
}

app.innerHTML = `
  <section class="foundation" aria-labelledby="foundation-title">
    <p class="foundation__eyebrow">SYSTEM READY</p>
    <h1 id="foundation-title">Lost Sector 404</h1>
    <p>Fondation technique initialisée.</p>
    <canvas
      id="game"
      width="${GAME_CONFIG.width}"
      height="${GAME_CONFIG.height}"
      aria-label="Zone du mini-jeu Lost Sector 404"
    ></canvas>
    <noscript>JavaScript est nécessaire pour lancer le mini-jeu.</noscript>
  </section>
`;

const canvas = document.querySelector<HTMLCanvasElement>("#game");
const context = canvas?.getContext("2d");

if (context) {
  context.imageSmoothingEnabled = false;
  context.fillStyle = GAME_CONFIG.colors.background;
  context.fillRect(0, 0, GAME_CONFIG.width, GAME_CONFIG.height);
}
