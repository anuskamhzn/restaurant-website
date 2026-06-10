// src/data/dishes.ts

export type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: string;
  category: "Starters" | "Main Course" | "Desserts" | "Wines";
  image?: string;
};

// Signature Dishes
export const signatureDishes = [
  {
    id: 1,
    name: "Wagyu Beef Tenderloin",
    description: "A5 Japanese wagyu, black truffle jus, roasted bone marrow, heirloom carrots",
    price: "$145",
    category: "Main Course" as const,
    image: "/dishes/wagyu.png",
  },
  {
    id: 2,
    name: "Pan-Seared Foie Gras",
    description: "Duck foie gras, caramelized figs, aged balsamic, toasted brioche",
    price: "$92",
    category: "Starters" as const,
    image: "/dishes/foie-gras.png",
  },
  {
    id: 3,
    name: "Maine Lobster Thermidor",
    description: "Succulent lobster tail, cognac cream sauce, gruyère, fresh tarragon",
    price: "$128",
    category: "Main Course" as const,
    image: "/dishes/lobster.png",
  },
  {
    id: 4,
    name: "Dark Chocolate Soufflé",
    description: "Valrhona chocolate, vanilla bean ice cream, gold leaf, raspberry coulis",
    price: "$48",
    category: "Desserts" as const,
    image: "/dishes/souffle.png",
  },
] as const;

// Full Menu Items
export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 1,
    name: "Pan-Seared Foie Gras",
    description: "Duck foie gras, caramelized figs, aged balsamic reduction, toasted brioche",
    price: "$92",
    category: "Starters",
  },
  {
    id: 2,
    name: "Bluefin Tuna Crudo",
    description: "Sicilian olive oil, yuzu kosho, pickled shallots, micro shiso",
    price: "$78",
    category: "Starters",
  },
  {
    id: 3,
    name: "Butter Poached Scallops",
    description: "Hokkaido scallops, cauliflower purée, brown butter, chives",
    price: "$68",
    category: "Starters",
  },

  // Main Course
  {
    id: 4,
    name: "Wagyu Beef Tenderloin",
    description: "A5 Japanese wagyu, black truffle jus, roasted bone marrow, heirloom carrots",
    price: "$145",
    category: "Main Course",
  },
  {
    id: 5,
    name: "Maine Lobster Thermidor",
    description: "Succulent lobster tail, cognac cream sauce, gruyère, fresh tarragon",
    price: "$128",
    category: "Main Course",
  },
  {
    id: 6,
    name: "Heritage Chicken",
    description: "Corn-fed chicken, morel mushrooms, asparagus, sauce suprême",
    price: "$95",
    category: "Main Course",
  },

  // Desserts
  {
    id: 7,
    name: "Dark Chocolate Soufflé",
    description: "Valrhona 70% chocolate, vanilla bean ice cream, gold leaf",
    price: "$48",
    category: "Desserts",
  },
  {
    id: 8,
    name: "Tahitian Vanilla Crème Brûlée",
    description: "Madagascar vanilla, seasonal berries, almond tuile",
    price: "$38",
    category: "Desserts",
  },

  // Wines
  {
    id: 9,
    name: "Château Margaux 2015",
    description: "Premier Grand Cru Classé, Bordeaux, France",
    price: "$850",
    category: "Wines",
  },
  {
    id: 10,
    name: "Domaine de la Romanée-Conti 2018",
    description: "Grand Cru, Burgundy, Pinot Noir",
    price: "$2200",
    category: "Wines",
  },
  {
    id: 11,
    name: "Krug Grande Cuvée",
    description: "Champagne, Reims, France",
    price: "$420",
    category: "Wines",
  },
];