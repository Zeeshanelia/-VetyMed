export const menuData = [
  { name: "Home", path: "/" },

  {
    name: "About",
    children: [
      { name: "Vision", path: "/about/vision" },
      { name: "Mission", path: "/about/mission" },
      { name: "Core Value", path: "/about/core-value" },
      { name: "Board", path: "/about/board" },
    ],
  },

  {
    name: "Business",
    children: [
      { name: "Products", path: "/business/products" },
      { name: "Livestock", path: "/business/livestock" },
      { name: "Poultry", path: "/business/poultry" },
    ],
  },

  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];