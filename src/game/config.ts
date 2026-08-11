export const GAME_CONFIG = {
  width: 416,
  height: 208,
  tileSize: 8,
  columns: 52,
  rows: 26,
  homeUrl: "/",
  colors: {
    background: "#000410",
    backgroundDeep: "#000108",
  },
} as const;

export type GameConfig = typeof GAME_CONFIG;
