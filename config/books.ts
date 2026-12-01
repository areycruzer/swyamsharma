import type { Book } from "@/config/types";

export const bookshelfConfig = {
  title: "Project shelf",
  href: "/#bookshelf",
  defaultBookId: "substrate-friction",
  coverUnavailable: "Cover unavailable",
  empty: "Project notes will appear here.",
};

export const booksConfig: Book[] = [
  {
    "id": "lore",
    "title": "Lore · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/lore.webp",
      "width": 420,
      "height": 630,
      "alt": "Lore project notebook, illustrated with a screenshot of Lore"
    },
    "sourceUrl": "/project/lore",
    "coverSourceUrl": "/project-art/lore-cover.webp",
    "spine": {
      "src": "/images/work-shelf/lore-spine.webp",
      "height": 252,
      "width": 29
    },
    "order": 0
  },
  {
    "id": "substrate-friction",
    "title": "Substrate Friction · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/substrate-friction.webp",
      "width": 420,
      "height": 630,
      "alt": "Substrate Friction project notebook, illustrated with a screenshot of Substrate Friction"
    },
    "sourceUrl": "/project/substrate-friction",
    "coverSourceUrl": "/project-art/substrate-cover.webp",
    "spine": {
      "src": "/images/work-shelf/substrate-friction-spine.webp",
      "height": 278,
      "width": 54
    },
    "order": 1
  },
  {
    "id": "kwik-112",
    "title": "Kwik 112 · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/kwik-112.webp",
      "width": 420,
      "height": 630,
      "alt": "Kwik 112 project notebook, illustrated with a screenshot of Kwik 112"
    },
    "sourceUrl": "/project/kwik-112",
    "coverSourceUrl": "/project-art/kwik-console.webp",
    "spine": {
      "src": "/images/work-shelf/kwik-112-spine.webp",
      "height": 260,
      "width": 37
    },
    "order": 2
  },
  {
    "id": "shree-anna",
    "title": "Shree Anna · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/shree-anna.webp",
      "width": 420,
      "height": 630,
      "alt": "Shree Anna project notebook, illustrated with a screenshot of Shree Anna"
    },
    "sourceUrl": "/project/shree-anna",
    "coverSourceUrl": "/videos/shree-anna.jpg",
    "spine": {
      "src": "/images/work-shelf/shree-anna-spine.webp",
      "height": 266,
      "width": 35
    },
    "order": 3
  },
  {
    "id": "deltakit",
    "title": "Deltakit · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/deltakit.webp",
      "width": 420,
      "height": 630,
      "alt": "Deltakit project notebook, illustrated with a screenshot of Deltakit"
    },
    "sourceUrl": "/project/deltakit",
    "coverSourceUrl": "/project-art/deltakit-counts.webp",
    "spine": {
      "src": "/images/work-shelf/deltakit-spine.webp",
      "height": 286,
      "width": 46
    },
    "order": 4
  },
  {
    "id": "hire",
    "title": "Hire · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/hire.webp",
      "width": 420,
      "height": 630,
      "alt": "Hire project notebook, illustrated with a screenshot of Hire"
    },
    "sourceUrl": "/project/hire",
    "coverSourceUrl": "/project-art/hire.webp",
    "spine": {
      "src": "/images/work-shelf/hire-spine.webp",
      "height": 242,
      "width": 34
    },
    "order": 5
  },
  {
    "id": "dreamspace",
    "title": "DreamSpace · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/dreamspace.webp",
      "width": 420,
      "height": 630,
      "alt": "DreamSpace project notebook, illustrated with a screenshot of DreamSpace"
    },
    "sourceUrl": "/project/dreamspace",
    "coverSourceUrl": "/videos/dreamspace.jpg",
    "spine": {
      "src": "/images/work-shelf/dreamspace-spine.webp",
      "height": 274,
      "width": 42
    },
    "order": 6
  },
  {
    "id": "dishedit",
    "title": "DishEdit · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/dishedit.webp",
      "width": 420,
      "height": 630,
      "alt": "DishEdit project notebook, illustrated with a screenshot of DishEdit"
    },
    "sourceUrl": "/project/dishedit",
    "coverSourceUrl": "/videos/dishedit.jpg",
    "spine": {
      "src": "/images/work-shelf/dishedit-spine.webp",
      "height": 258,
      "width": 33
    },
    "order": 7
  },
  {
    "id": "skinai",
    "title": "SkinAI · project notes",
    "author": "Swyam Sharma",
    "cover": {
      "src": "/images/work-shelf/skinai.webp",
      "width": 420,
      "height": 630,
      "alt": "SkinAI project notebook, illustrated with a screenshot of SkinAI"
    },
    "sourceUrl": "/project/skinai",
    "coverSourceUrl": "/videos/skinai.jpg",
    "spine": {
      "src": "/images/work-shelf/skinai-spine.webp",
      "height": 252,
      "width": 34
    },
    "order": 8
  }
];

export function getEnabledBooks() {
  return booksConfig.filter((book) => book.enabled !== false).sort((a, b) => a.order - b.order);
}
