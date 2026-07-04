const DDRAGON_VERSION = "16.13.1";
const DDRAGON_BASE = "https://ddragon.leagueoflegends.com/cdn";

const CHAMPION_KEYS: Record<string, string> = {
  ahri: "Ahri",
  yasuo: "Yasuo",
  jinx: "Jinx",
  lux: "Lux",
  thresh: "Thresh",
  zed: "Zed",
  garen: "Garen",
  ashe: "Ashe",
  ekko: "Ekko",
  kaisa: "Kaisa",
  sett: "Sett",
  viego: "Viego",
  darius: "Darius",
  irelia: "Irelia",
  missfortune: "MissFortune",
  caitlyn: "Caitlyn",
  leesin: "LeeSin",
  aatrox: "Aatrox",
  azir: "Azir",
  ryze: "Ryze",
  kayle: "Kayle",
  aurelionsol: "AurelionSol",
  leona: "Leona",
  lulu: "Lulu",
  qiyana: "Qiyana",
};

export function championKey(slugOrName: string): string {
  const key = slugOrName.toLowerCase().replace(/['\s-]/g, "");
  return CHAMPION_KEYS[key] ?? slugOrName.replace(/['\s]/g, "");
}

export function championSplash(key: string, skin = 0): string {
  return `${DDRAGON_BASE}/img/champion/splash/${championKey(key)}_${skin}.jpg`;
}

export function championLoading(key: string, skin = 0): string {
  return `${DDRAGON_BASE}/img/champion/loading/${championKey(key)}_${skin}.jpg`;
}

export function championIcon(key: string): string {
  return `${DDRAGON_BASE}/${DDRAGON_VERSION}/img/champion/${championKey(key)}.png`;
}

export const RUNETERRA_MAP =
  "https://static.wikia.nocookie.net/leagueoflegends/images/a/a8/Runeterra_Terrain_map.jpg/revision/latest?cb=20180724203019";

export const RUNETERRA_BORDERS_MAP =
  "https://static.wikia.nocookie.net/leagueoflegends/images/d/d3/Runeterra_Borders_map.jpg/revision/latest?cb=20190610204208";

export const SUMMONERS_RIFT =
  "https://ddragon.leagueoflegends.com/cdn/img/map/map11.png";

export const REGION_SPLASH: Record<string, string> = {
  ionia: championSplash("Irelia"),
  demacia: championSplash("Garen"),
  noxus: championSplash("Darius"),
  "piltover-zaun": championSplash("Jinx"),
  freljord: championSplash("Ashe"),
  "shadow-isles": championSplash("Thresh"),
  void: championSplash("Kaisa"),
  bilgewater: championSplash("MissFortune"),
  shurima: championSplash("Azir"),
  targon: championSplash("Leona"),
  bandle: championSplash("Lulu"),
  ixtal: championSplash("Qiyana"),
};

export const EVENT_IMAGES: Record<string, string> = {
  "worlds-2023": championSplash("Aatrox"),
  "worlds-2022": championSplash("Viego"),
  "worlds-2021": championSplash("Viego"),
  "worlds-2020": championSplash("Sett"),
  "worlds-2018": championSplash("Kaisa"),
  "msi-2024": championSplash("Azir"),
  "lol-10th-anniversary": championSplash("Yasuo"),
  "all-star-2017": championSplash("LeeSin"),
};

export const MUSIC_IMAGES: Record<string, string> = {
  rise: championSplash("Ryze"),
  warriors: championSplash("Garen"),
  "legends-never-die": championSplash("Jinx"),
  "pop-stars": championSplash("Ahri"),
  gods: championSplash("Ahri"),
  "star-walkin": championSplash("Ekko"),
  "true-damage": championSplash("Yasuo"),
  phoenix: championSplash("Kayle"),
};

export const LORE_IMAGES: Record<string, string> = {
  "the-rune-wars": championSplash("Ryze"),
  "the-ruination": championSplash("Viego"),
  "asol-the-cosmic": championSplash("AurelionSol"),
  "the-darkin": championSplash("Aatrox"),
  "ionian-invasion": championSplash("Irelia"),
  "the-void": championSplash("Kaisa"),
};
