import type { GalleryImage } from "@/types";

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: img("1414235077428-338989a2e8c0", 1200),
    alt: "Candlelit dining room set for service",
    caption: "The dining room",
  },
  {
    id: "g2",
    src: img("1517248135467-4c7edcad34c4"),
    alt: "Plated tasting course with herbs",
    caption: "Course three",
  },
  {
    id: "g3",
    src: img("1559339352-11d035aa65de"),
    alt: "Pasta being plated in the open kitchen",
    caption: "Hand-rolled pasta",
  },
  {
    id: "g4",
    src: img("1432139509613-5c4255815697"),
    alt: "Chef finishing a dish at the pass",
    caption: "At the pass",
  },
  {
    id: "g5",
    src: img("1504674900247-0877df9cc836"),
    alt: "Dessert with seasonal fruit",
    caption: "Pastry",
  },
  {
    id: "g6",
    src: img("1559847844-5315695dadae"),
    alt: "Charred octopus with potatoes",
    caption: "Octopus",
  },
  {
    id: "g7",
    src: img("1467003909585-2f8a72700288"),
    alt: "Fish course with citrus",
    caption: "Black cod",
  },
  {
    id: "g8",
    src: img("1546833999-b9f581a1996d"),
    alt: "Cocktail with smoke",
    caption: "Smoked Old Fashioned",
  },
];
