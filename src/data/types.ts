export interface Champion {
  slug: string;
  name: string;
  title: string;
  role: string;
  region: string;
  difficulty: number;
  lore: string;
  abilities: string[];
  quote: string;
  color: string;
}

export interface Region {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  champions: string[];
  color: string;
  lore: string;
  mapX: number;
  mapY: number;
  imageKey: string;
}

export interface Event {
  slug: string;
  name: string;
  year: number;
  type: "Worlds" | "MSI" | "All-Star" | "Regional" | "Anniversary";
  location: string;
  winner?: string;
  description: string;
  highlights: string[];
  imageGradient: string;
}

export interface MusicTimelineEvent {
  date: string;
  title: string;
  description: string;
  type: "creation" | "release" | "performance" | "milestone" | "legacy";
}

export interface MusicTrackDetails {
  duration: string;
  genre: string;
  releaseDate: string;
  label: string;
  producers?: string[];
  writers?: string[];
  featuredIn?: string[];
  chartPerformance?: string;
  streams?: string;
  musicVideoViews?: string;
  awards?: string[];
  trivia: string[];
  culturalImpact: string;
}

export interface MusicTrack {
  slug: string;
  title: string;
  artist: string;
  year: number;
  event?: string;
  story: string;
  lyrics: string;
  meaning: string;
  color: string;
  timeline: MusicTimelineEvent[];
  details: MusicTrackDetails;
}

export interface LoreStory {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  relatedChampions: string[];
}

export interface AZEntry {
  letter: string;
  term: string;
  definition: string;
  category: string;
}

export interface WorldsEdition {
  year: number;
  host: string;
  winner: string;
  runnerUp: string;
  theme: string;
  anthem: string;
  memorableMoment: string;
}

export interface MapRegion {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  mapX: number;
  mapY: number;
  imageKey: string;
  champions: string[];
}
