// Gate S1, arm B: https://github.com/areycruzer/substrate-friction/blob/main/data/shipped/gate-results.json
export const benchmark = [


  { repository: "django", hits: 24, fixes: 44 },
  { repository: "matplotlib", hits: 0, fixes: 33 },
  { repository: "pytest", hits: 0, fixes: 19 },
  { repository: "requests", hits: 8, fixes: 8 },
  { repository: "sphinx", hits: 18, fixes: 44 },
  { repository: "sympy", hits: 3, fixes: 3 },
  { repository: "xarray", hits: 19, fixes: 21 },
];

export const insightsConfig = {
  title: "Benchmark",
  days: 7,
  chartLabel: "Call graph results for seven Python repositories",
  instructions: "Hover, touch, or use the arrow keys to compare the number of fixes with a test found and the total evaluated.",
  visitorsLabel: "Found a catching test",
  viewsLabel: "Evaluated fixes",
  visitor: "hit", visitors: "hits", view: "fix", views: "fixes",
  peakLabel: "Most hits",
};
