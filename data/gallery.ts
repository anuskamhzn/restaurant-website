// src/data/gallery.ts
export type GalleryImage = {
  id: number;
  src: string;
  alt: string;
  category: string;
};

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/gallery/1.png",
    alt: "Elegant dining room with candlelight",
    category: "Interior",
  },
  {
    id: 2,
    src: "/gallery/2.png",
    alt: "Wagyu beef perfectly plated",
    category: "Cuisine",
  },
  {
    id: 3,
    src: "/gallery/3.png",
    alt: "Historic wine cellar",
    category: "Wine",
  },
  {
    id: 4,
    src: "/gallery/4.png",
    alt: "Chef crafting a signature dish",
    category: "Kitchen",
  },
  {
    id: 5,
    src: "/gallery/5.png",
    alt: "Exquisite dessert presentation",
    category: "Cuisine",
  },
  {
    id: 6,
    src: "/gallery/6.png",
    alt: "Private dining room",
    category: "Interior",
  },
  {
    id: 7,
    src: "/gallery/7.png",
    alt: "Amuse-bouche tasting",
    category: "Cuisine",
  },
  {
    id: 8,
    src: "/gallery/8.png",
    alt: "Golden hour ambiance",
    category: "Interior",
  },
  {
    id: 9,
    src: "/gallery/9.png",
    alt: "Sommelier selecting vintage wine",
    category: "Wine",
  },
];