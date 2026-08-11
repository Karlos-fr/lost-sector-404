import { describe, expect, it } from "vitest";

import { GAME_CONFIG } from "./config";

describe("GAME_CONFIG", () => {
  it("fait correspondre la grille à la résolution logique", () => {
    expect(GAME_CONFIG.columns * GAME_CONFIG.tileSize).toBe(GAME_CONFIG.width);
    expect(GAME_CONFIG.rows * GAME_CONFIG.tileSize).toBe(GAME_CONFIG.height);
  });

  it("utilise le ratio 2:1 défini pendant le cadrage", () => {
    expect(GAME_CONFIG.width / GAME_CONFIG.height).toBe(2);
  });
});
