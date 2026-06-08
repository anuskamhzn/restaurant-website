// src/data/dishes.ts
export type Dish = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
};

export const signatureDishes: Dish[] = [
  {
    id: 1,
    name: "Wagyu Beef Tenderloin",
    description: "A5 Japanese wagyu, black truffle jus, roasted bone marrow, heirloom carrots",
    price: "$145",
    image: "/dishes/wagyu.png",
    category: "Main Course",
  },
  {
    id: 2,
    name: "Pan-Seared Foie Gras",
    description: "Duck foie gras, caramelized figs, aged balsamic, toasted brioche",
    price: "$92",
    image: "/dishes/foie-gras.png",
    category: "Starter",
  },
  {
    id: 3,
    name: "Maine Lobster Thermidor",
    description: "Succulent lobster tail, cognac cream sauce, gruyère, fresh tarragon",
    price: "$128",
    image: "/dishes/lobster.png",
    category: "Main Course",
  },
  {
    id: 4,
    name: "Dark Chocolate Soufflé",
    description: "Valrhona chocolate, vanilla bean ice cream, gold leaf, raspberry coulis",
    price: "$48",
    image: "/dishes/souffle.png",
    category: "Dessert",
  },
];