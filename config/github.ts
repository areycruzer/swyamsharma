import type { SiteStickerName } from "@/components/shared/site-sticker";

export const githubRepoStickers: readonly SiteStickerName[] = [
  "sun-burst",
  "solid-star",
  "lightning-bolt",
  "pink-dino",
  "spiral",
];

export const githubSectionConfig = {
  calendarLabel: "Daily GitHub contributions",
  minWeeks: 57,
  keyboardHint:
    "Use arrow keys to explore days. Left and right move by week. Home and End move to the first and last week in a row. Control Home and Control End move to the first and last day.",
  legend: "Daily contributions",
  levels: [
    "Dashed square",
    "Dotted square",
    "Striped square",
    "Solid square",
    "Burst",
  ],
  upcoming: "Future day",
  missing: "No data",
  unavailable: "No data available",
  contribution: "contribution",
  contributions: "contributions",
  newRepository: "New repo",
  newRepositories: "New repos",
  star: "star",
  stars: "stars",
  weekdays: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
} as const;
