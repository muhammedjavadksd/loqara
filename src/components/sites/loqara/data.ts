/**
 * Placeholder catalogue for the Loqara demo homepage.
 * All channels, titles and stats are invented.
 */
export type Category =
  | "All"
  | "Music"
  | "Cooking"
  | "Travel"
  | "Science"
  | "Gaming"
  | "Design"
  | "Fitness"
  | "Podcasts"
  | "Live";

export interface Video {
  id: string;
  title: string;
  channel: string;
  views: number;
  postedDaysAgo: number;
  duration: string;
  category: Exclude<Category, "All">;
  hues: [number, number];
  live?: boolean;
}

export const CATEGORIES: Category[] = [
  "All",
  "Music",
  "Cooking",
  "Travel",
  "Science",
  "Gaming",
  "Design",
  "Fitness",
  "Podcasts",
  "Live",
];

export const VIDEOS: Video[] = [
  { id: "v1", title: "Lo-fi tide sessions: three hours of harbour rain", channel: "Saltglass Audio", views: 1_204_000, postedDaysAgo: 12, duration: "3:02:14", category: "Music", hues: [190, 250] },
  { id: "v2", title: "One-pan miso butter noodles in 15 minutes", channel: "Kitchen Atlas", views: 482_300, postedDaysAgo: 3, duration: "14:52", category: "Cooking", hues: [30, 350] },
  { id: "v3", title: "Walking the old ferry route across the fjord", channel: "Slow Compass", views: 96_100, postedDaysAgo: 21, duration: "41:08", category: "Travel", hues: [160, 210] },
  { id: "v4", title: "Why do soap bubbles swirl? A look at thin films", channel: "Curious Lab", views: 2_870_000, postedDaysAgo: 60, duration: "18:33", category: "Science", hues: [280, 320] },
  { id: "v5", title: "Speedrunning my own puzzle game, blindfolded", channel: "Pixel Harbor", views: 731_000, postedDaysAgo: 5, duration: "26:47", category: "Gaming", hues: [100, 170] },
  { id: "v6", title: "Designing a type specimen from scratch", channel: "Grid & Grain", views: 58_400, postedDaysAgo: 9, duration: "32:10", category: "Design", hues: [45, 15] },
  { id: "v7", title: "20-minute mobility flow for desk workers", channel: "Steady Motion", views: 1_560_000, postedDaysAgo: 140, duration: "20:05", category: "Fitness", hues: [140, 60] },
  { id: "v8", title: "Ep. 48: Building tools people actually keep using", channel: "The Long Table", views: 212_900, postedDaysAgo: 2, duration: "1:12:40", category: "Podcasts", hues: [220, 270] },
  { id: "v9", title: "Night market cam: lanterns and street food", channel: "Slow Compass", views: 4_300, postedDaysAgo: 0, duration: "LIVE", category: "Live", hues: [10, 40], live: true },
  { id: "v10", title: "Field recording kit for under $200", channel: "Saltglass Audio", views: 145_000, postedDaysAgo: 33, duration: "16:21", category: "Music", hues: [200, 170] },
  { id: "v11", title: "Sourdough without the stress: a beginner's week", channel: "Kitchen Atlas", views: 905_200, postedDaysAgo: 75, duration: "24:39", category: "Cooking", hues: [35, 60] },
  { id: "v12", title: "Mapping the stars from a rooftop in the city", channel: "Curious Lab", views: 331_800, postedDaysAgo: 14, duration: "22:17", category: "Science", hues: [240, 290] },
  { id: "v13", title: "Co-op tower defence, but every tower is a cat", channel: "Pixel Harbor", views: 1_090_000, postedDaysAgo: 7, duration: "38:02", category: "Gaming", hues: [300, 20] },
  { id: "v14", title: "Redesigning a bus timetable so people can read it", channel: "Grid & Grain", views: 402_700, postedDaysAgo: 40, duration: "19:48", category: "Design", hues: [180, 120] },
  { id: "v15", title: "Live: Sunday long run, coastal trail", channel: "Steady Motion", views: 1_800, postedDaysAgo: 0, duration: "LIVE", category: "Live", hues: [170, 90], live: true },
  { id: "v16", title: "Ep. 49: How small studios ship big games", channel: "The Long Table", views: 88_000, postedDaysAgo: 1, duration: "58:12", category: "Podcasts", hues: [260, 200] },
];

export const SUBSCRIPTIONS = [
  { name: "Saltglass Audio", hue: 195 },
  { name: "Kitchen Atlas", hue: 25 },
  { name: "Curious Lab", hue: 290 },
  { name: "Pixel Harbor", hue: 130 },
  { name: "Grid & Grain", hue: 40 },
];

export function formatViews(views: number): string {
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (views >= 1_000) return `${Math.round(views / 1_000)}K`;
  return String(views);
}

export function formatAge(days: number): string {
  if (days === 0) return "today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${days < 14 ? "" : "s"} ago`;
  if (days < 365) return `${Math.floor(days / 30)} month${days < 60 ? "" : "s"} ago`;
  return `${Math.floor(days / 365)} year${days < 730 ? "" : "s"} ago`;
}
