import { LoreStory } from "./types";

export const loreStories: LoreStory[] = [
  {
    slug: "the-rune-wars",
    title: "The Rune Wars",
    category: "History",
    excerpt: "The cataclysmic conflict that nearly destroyed Runeterra and reshaped the world forever.",
    content: "Over a thousand years ago, the reckless use of World Runes — artifacts of immense magical power — triggered wars that scarred the entire planet. Entire nations were obliterated in moments. The devastation was so complete that survivors founded new civilizations on the ashes: Demacia, built by refugees seeking protection from magic; Noxus, forged in the fires of survival; and the vastayan tribes, nearly driven to extinction.\n\nThe Rune Wars left permanent wounds on the world. Areas like the Void scar in Shurima and the toxic depths of Zaun are direct consequences of rune magic gone wrong. Even today, the fear of uncontrolled magic shapes the politics of every nation on Runeterra.\n\nRyze, the Rune Mage, has spent centuries collecting these world-ending artifacts, bearing the lonely burden of preventing humanity from destroying itself again.",
    relatedChampions: ["Ryze", "Brand", "Nasus"],
  },
  {
    slug: "the-ruination",
    title: "The Ruination of the Shadow Isles",
    category: "Shadow Isles",
    excerpt: "How one king's grief unleashed an undead apocalypse upon the world.",
    content: "King Viego of Camavor was a man consumed by love. When his wife Isolde was poisoned, Viego's desperation led him to the Waters of Life on the Blessed Isles. But when Isolde struck him with the poisoned blade in her delirium, Viego's rage shattered the waters, unleashing the Ruination.\n\nThe Black Mist spread across the Isles, transforming every living soul into a specter. Thresh, Hecarim, Kalista — all were consumed. The Blessed Isles became the Shadow Isles, a cursed realm between life and death.\n\nViego's story is told in detail in the 'Ruined King' event, where players journeyed through the Shadow Isles to confront the source of the Ruination itself.",
    relatedChampions: ["Viego", "Thresh", "Hecarim", "Kalista", "Gwen"],
  },
  {
    slug: "asol-the-cosmic",
    title: "Aurelion Sol: The Star Forger",
    category: "Cosmic",
    excerpt: "The dragon who created stars and was enslaved by the tiny beings who inhabit them.",
    content: "Aurelion Sol is among the oldest beings in the universe — a celestial dragon who forged the stars themselves. For eons, he wandered the cosmos, painting galaxies with his breath. Then he encountered Targon.\n\nThe Aspects of Targon, cosmic beings who dwell on Mount Targon, tricked Aurelion Sol into wearing a crown that bound him to their will. Now he is forced to serve the very mortals he considers insects, creating weapons of war instead of wonders of creation.\n\nAurelion Sol's rage simmers beneath his golden scales. He dreams of the day he will break free and unmake everything the Aspects have built — stars, civilizations, and all.",
    relatedChampions: ["Aurelion Sol", "Leona", "Diana", "Taric"],
  },
  {
    slug: "the-darkin",
    title: "The Darkin: Fallen Ascended",
    category: "Shurima",
    excerpt: "Once heroes who saved the world, now imprisoned weapons of unimaginable destruction.",
    content: "During the height of Shurima, the empire created the Ascended — mortals transformed by the Sun Disc into god-warriors. They were Shurima's greatest defenders until the Void invaded Icathia. The Ascended fought the Void but were corrupted by the horrors they witnessed, becoming the Darkin.\n\nThe Darkin were too powerful and too mad to be allowed to exist. The Aspects of Targon and the mages of Shurima sealed each Darkin within their own weapon — a living prison. Aatrox's greatsword, Rhaast's scythe, Varus's bow — each contains a Darkin soul screaming to be free.\n\nNow, as Shurima rises again under Emperor Azir, the Darkin weapons stir. Their holders walk a razor's edge between wielding immense power and being consumed by it.",
    relatedChampions: ["Aatrox", "Rhaast", "Varus", "Naafiri", "Azir"],
  },
  {
    slug: "ionian-invasion",
    title: "The Noxian Invasion of Ionia",
    category: "Ionia",
    excerpt: "How Noxus shattered Ionia's peace and created both heroes and monsters.",
    content: "Fifteen years ago, Noxus invaded Ionia under the direction of Emperor Boram Darkwill and General Jericho Swain. The Ionian people, who had lived in spiritual harmony for centuries, were unprepared for Noxian military aggression.\n\nThe invasion tore Ionia apart. Irelia fought with blades danced from battlefield debris. Karma struggled to maintain balance. Zed turned to forbidden shadow magic to drive out the invaders, corrupting himself in the process. Yasuo was wrongly accused of killing his master Souma during the chaos.\n\nThough Ionia eventually repelled Noxus, the scars remain. The invasion created the Order of Shadow, broke Yasuo's spirit, and forced Ionia to question whether its peaceful traditions could survive in a violent world.",
    relatedChampions: ["Irelia", "Karma", "Zed", "Yasuo", "Swain"],
  },
  {
    slug: "the-void",
    title: "The Void: Hunger Incarnate",
    category: "Void",
    excerpt: "An alien dimension that seeks to consume all of reality, one rift at a time.",
    content: "The Void is not a place — it is an intent. A dimension of pure entropy that spawns adaptive, evolving horrors designed to consume everything. The first major Void incursion came through Icathia, whose mages opened a rift to harness Void energy against Shurima. The plan backfired catastrophically.\n\nVoidborn creatures like Cho'Gath, Kog'Maw, and Vel'Koz are weapons of annihilation. Each one adapts to counter whatever threatens it. Kai'Sa fell into the Void as a child and survived only by merging with a Void symbiote, becoming something between human and monster.\n\nKassadin, the Void Walker, is one of the few who venture into the Void and return. Armed with artifacts from Shurima and Zaun, he hunts Voidborn relentlessly, knowing each rift that opens brings Runeterra closer to extinction.",
    relatedChampions: ["Kai'Sa", "Kassadin", "Cho'Gath", "Kog'Maw", "Vel'Koz"],
  },
];

export function getLoreStory(slug: string) {
  return loreStories.find((s) => s.slug === slug);
}
