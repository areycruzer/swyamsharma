import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  components: {
    text: "Patches that\nmade it upstream",
    side: "right",
  },
  insights: {
    text: "One benchmark,\nseven repositories",
    side: "right",
  },
  testimonials: {
    text: "Built together,\nunder a deadline",
    side: "left",
  },
  bookshelf: {
    text: "Projects from\nmy workbench",
    side: "right",
  },
};
