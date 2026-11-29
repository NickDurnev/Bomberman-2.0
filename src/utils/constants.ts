import arena_map from "../../public/assets/maps/arena_map.json";
import big_map from "../../public/assets/maps/big_map.json";
import default_map from "../../public/assets/maps/default_map.json";
import small_map from "../../public/assets/maps/small_map.json";

export const TILE_SIZE = 35;

export const SOCKET_ID_KEY = "socket_id";
export const GOOGLE_USER_STORAGE_KEY = "google_user";

// The Tiled JSON of each map, in menu order: the menu reads the max players
// and draws the live preview from it (Phaser loads its own copy by URL).
// The key is the map id on the wire: never give an id a new layout, a client
// one deploy behind would draw another grid. "Default map" in the menu is
// arena_map; default_map is the "Classic map".
export const MAPS: Record<string, typeof default_map> = {
  arena_map,
  default_map,
  small_map,
  big_map,
};
export const AVAILABLE_MAPS = Object.keys(MAPS);
// The name a player sees for each map id, in the map menu and the lobby
export const MAP_TITLES: Record<string, string> = {
  arena_map: "Default map",
  default_map: "Classic map",
  small_map: "Small map",
  big_map: "Big map",
};
export const TILESET = "tiles";
export const LAYER = "Blocks";

export const EXPLOSION_TIME = 2000;
export const PING = 100;

export const SPEED = 0;
export const POWER = 1;
export const BOMBS = 2;
export const DELAY = 3;

export const INITIAL_SPEED = 150;
export const STEP_SPEED = 25;
export const MAX_SPEED = 400;
export const INITIAL_DELAY = 2000;
export const STEP_DELAY = 200;
export const MIN_DELAY = 200;
export const INITIAL_POWER = 1;
export const STEP_POWER = 1;
export const INITIAL_BOMBS = 1;
export const STEP_BOMBS = 1;

// Tick netcode: keep equal to Bomberman-2.0-Backend src/constants.ts.
export const TICK_RATE = 30;
export const TICK_MS = 1000 / TICK_RATE;
export const DT = 1 / TICK_RATE;
export const msToTicks = (ms: number): number =>
  Math.ceil((ms * TICK_RATE) / 1000);
export const FIRE_TICKS = msToTicks(250);
export const INPUT_HOLD_TICKS = 10;
export const INPUT_QUEUE_CAP = 6;
export const PROTOCOL_VERSION = 2;

export const PORTAL_DELAY = 3000;
export const PORTAL_DELAY_STEP = 500;
export const GAME_DURATION = 180; // 3 minutes

export const LOBBY_ID = "lobby_room";

export const POINTS_PER_KILL = 1;
export const POINTS_PER_WIN = 3;
export const POINTS_PER_TOP3 = 1;

export const TUTORIAL = {
  actions:
    "Use the arrow keys to move your character across the map. Press the Spacebar to place a bomb. Bombs explode after a short delay, destroying nearby boxes and eliminating opponents caught in the blast.",
  earningPoints: {
    kills: "per enemy eliminated.",
    wins: "for winning the match.",
    top3: "for finishing in the top 3.",
  },
};

export const colors = [
  "#46A5CA",
  "#8C2F2F",
  "#4FAE4D",
  "#D6590C",
  "#811010",
  "#247AFB",
  "#A534A0",
  "#A8A438",
  "#D6590C",
  "#46A29C",
  "#670F6D",
  "#D7C200",
  "#59BBEB",
  "#504F1C",
  "#55BC54",
  "#4D3568",
  "#9F39A5",
  "#363636",
  "#860909",
  "#6A286F",
  "#604483",
];

export const BROWSERS = {
  chrome: "chrome",
  edge: "microsoftEdge",
  safari: "safari",
  other: "other",
};
