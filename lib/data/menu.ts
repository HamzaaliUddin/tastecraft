import type { MenuCategory, MenuItem } from "@/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    description: "Small plates to wake up the palate.",
  },
  {
    id: "mains",
    label: "Main Course",
    description: "Considered, comforting, generously plated.",
  },
  {
    id: "desserts",
    label: "Desserts",
    description: "Quiet sweetness to close the evening.",
  },
  {
    id: "drinks",
    label: "Drinks",
    description: "Cocktails, low-intervention wines, zero-proof options.",
  },
];

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: "burrata-stone-fruit",
    name: "Burrata & Stone Fruit",
    description:
      "Creamy burrata, charred peaches, basil oil, sourdough crisps.",
    price: 16,
    image: img("1546069901-ba9599a7e63c"),
    category: "starters",
    tags: ["vegetarian", "new"],
    isChefSpecial: true,
  },
  {
    id: "tuna-tartare",
    name: "Yellowfin Tuna Tartare",
    description:
      "Sushi-grade tuna, avocado, ponzu, sesame, taro chips.",
    price: 19,
    image: img("1604908176997-125f25cc6f3d"),
    category: "starters",
    tags: ["gluten-free"],
  },
  {
    id: "charred-octopus",
    name: "Charred Octopus",
    description:
      "Smoked paprika, fingerling potatoes, salsa verde, lemon.",
    price: 21,
    image: img("1559847844-5315695dadae"),
    category: "starters",
    tags: ["spicy"],
  },
  {
    id: "wild-mushroom-toast",
    name: "Wild Mushroom Toast",
    description:
      "Sourdough, garlic confit, thyme, taleggio, truffle honey.",
    price: 14,
    image: img("1565958011703-44f9829ba187"),
    category: "starters",
    tags: ["vegetarian"],
  },

  // Mains
  {
    id: "wagyu-ribeye",
    name: "Wagyu Ribeye, 12oz",
    description:
      "Dry-aged 28 days, bone marrow butter, charred shallots, jus.",
    price: 64,
    image: img("1546964124-0cce460f38ef"),
    category: "mains",
    tags: ["gluten-free"],
    isChefSpecial: true,
  },
  {
    id: "miso-cod",
    name: "Black Cod in Miso",
    description:
      "Saikyo miso glaze, daikon, pickled ginger, sticky rice.",
    price: 38,
    image: img("1467003909585-2f8a72700288"),
    category: "mains",
    tags: ["new"],
  },
  {
    id: "saffron-risotto",
    name: "Saffron Risotto",
    description:
      "Carnaroli rice, saffron threads, parmigiano, brown butter.",
    price: 28,
    image: img("1476124369491-e7addf5db371"),
    category: "mains",
    tags: ["vegetarian", "gluten-free"],
  },
  {
    id: "harissa-lamb",
    name: "Harissa-Crusted Lamb",
    description:
      "Rack of lamb, smoked eggplant, herbed couscous, mint yogurt.",
    price: 42,
    image: img("1544025162-d76694265947"),
    category: "mains",
    tags: ["spicy"],
  },
  {
    id: "garden-bowl",
    name: "Heritage Garden Bowl",
    description:
      "Roasted roots, farro, kale pesto, hazelnuts, soft egg.",
    price: 22,
    image: img("1512621776951-a57141f2eefd"),
    category: "mains",
    tags: ["vegetarian"],
  },

  // Desserts
  {
    id: "molten-chocolate",
    name: "Molten Valrhona Cake",
    description:
      "Dark chocolate, sea salt, vanilla bean ice cream, raspberry.",
    price: 13,
    image: img("1551024601-bec78aea704b"),
    category: "desserts",
    tags: ["vegetarian"],
    isChefSpecial: true,
  },
  {
    id: "yuzu-tart",
    name: "Yuzu Curd Tart",
    description:
      "Almond crust, torched meringue, candied citrus.",
    price: 12,
    image: img("1488477181946-6428a0291777"),
    category: "desserts",
    tags: ["vegetarian"],
  },
  {
    id: "tiramisu-classico",
    name: "Tiramisu Classico",
    description:
      "Espresso-soaked ladyfingers, mascarpone, cocoa.",
    price: 11,
    image: img("1571877227200-a0d98ea607e9"),
    category: "desserts",
    tags: ["vegetarian"],
  },

  // Drinks
  {
    id: "smoked-old-fashioned",
    name: "Smoked Old Fashioned",
    description:
      "Bourbon, demerara, orange bitters, applewood smoke.",
    price: 16,
    image: img("1514362545857-3bc16c4c7d1b"),
    category: "drinks",
  },
  {
    id: "garden-spritz",
    name: "Garden Spritz (0%)",
    description:
      "Seedlip Garden, elderflower, cucumber, soda, mint.",
    price: 11,
    image: img("1514362545857-3bc16c4c7d1b"),
    category: "drinks",
    tags: ["new"],
  },
  {
    id: "natural-rosé",
    name: "House Natural Rosé",
    description:
      "Low-intervention, Provence. By the glass.",
    price: 14,
    image: img("1510812431401-41d2bd2722f3"),
    category: "drinks",
  },
];

export const chefSpecials: MenuItem[] = menuItems.filter(
  (item) => item.isChefSpecial,
);

export const getItemsByCategory = (category: MenuItem["category"]): MenuItem[] =>
  menuItems.filter((item) => item.category === category);
