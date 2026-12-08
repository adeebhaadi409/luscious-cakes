// Catalogue. Prices and descriptions are sample values: confirm with the owner.
window.MENU = [
  { id: "choc-truffle", cat: "cakes", name: "Dark Chocolate Truffle Cake", price: 1200, unit: "per 1 kg",
    desc: "Rich cocoa sponge sweetened with jaggery, layered with silky 70% dark chocolate ganache.",
    tags: ["Refined-sugar-free"], art: { type: "cake", a: "#5A3A2B", b: "#3B2418", top: "#7A4B35" } },
  { id: "strawberry", cat: "cakes", name: "Fresh Strawberry Cream Cake", price: 1100, unit: "per 1 kg",
    desc: "Vanilla sponge, whipped cream and real strawberries. No artificial colours or essences.",
    tags: ["Fresh fruit"], art: { type: "cake", a: "#F4C6CC", b: "#FBF3E8", top: "#D94B5E" } },
  { id: "carrot-walnut", cat: "cakes", name: "Carrot Walnut Cake", price: 950, unit: "per 1 kg",
    desc: "Moist whole-wheat carrot cake with walnuts, cinnamon and a light cream-cheese frosting.",
    tags: ["Eggless", "Whole grain"], art: { type: "cake", a: "#D9A066", b: "#F7E7CE", top: "#E07B39" } },
  { id: "lemon-blueberry", cat: "cakes", name: "Lemon Blueberry Drizzle Cake", price: 1050, unit: "per 1 kg",
    desc: "Zesty lemon sponge, blueberry compote and a tangy honey glaze.",
    tags: ["Fresh fruit"], art: { type: "cake", a: "#F6E27A", b: "#FFF8DC", top: "#5B6EAE" } },
  { id: "beet-velvet", cat: "cakes", name: "Beetroot Red Velvet Cake", price: 1250, unit: "per 1 kg",
    desc: "Naturally red from beetroot, never dye. Cream cheese frosting, soft and tangy.",
    tags: ["Natural colour", "Eggless"], art: { type: "cake", a: "#B23A48", b: "#FBF3E8", top: "#8E2433" } },
  { id: "vegan-choc", cat: "cakes", name: "Vegan Chocolate Banana Cake", price: 1000, unit: "per 1 kg",
    desc: "Ripe banana, cocoa and olive oil. No dairy, no eggs, still wonderfully moist.",
    tags: ["Vegan", "Refined-sugar-free"], art: { type: "cake", a: "#7B5640", b: "#C9A27E", top: "#4A2F23" } },

  { id: "vanilla-cup", cat: "cupcakes", name: "Vanilla Bean Cupcakes", price: 420, unit: "box of 6",
    desc: "Fluffy vanilla bean cupcakes with a swirl of fresh cream frosting.",
    tags: ["Classic"], art: { type: "cupcake", a: "#F3D9B1", b: "#FFFFFF", top: "#E8A5A5" } },
  { id: "oat-choc-cup", cat: "cupcakes", name: "Choco Oat Cupcakes", price: 450, unit: "box of 6",
    desc: "Oat flour chocolate cupcakes topped with dark chocolate frosting.",
    tags: ["Whole grain", "Eggless"], art: { type: "cupcake", a: "#6B4430", b: "#4A2F23", top: "#8B5A3C" } },

  { id: "oat-raisin", cat: "cookies", name: "Oat & Raisin Cookies", price: 320, unit: "box of 8",
    desc: "Chewy rolled-oat cookies sweetened with raisins and a touch of jaggery.",
    tags: ["Whole grain", "Refined-sugar-free"], art: { type: "cookie", a: "#C99556", b: "#7A4B35" } },
  { id: "ragi-almond", cat: "cookies", name: "Ragi Almond Cookies", price: 380, unit: "box of 10",
    desc: "Crumbly finger-millet and almond cookies. High in fibre, gentle on sweetness.",
    tags: ["Millet", "Eggless"], art: { type: "cookie", a: "#A9744F", b: "#EAD7B7" } },
  { id: "walnut-brownie", cat: "cookies", name: "Fudgy Walnut Brownies", price: 480, unit: "box of 6",
    desc: "Dense, fudgy brownies made with whole-wheat flour, dark chocolate and toasted walnuts.",
    tags: ["Whole grain"], art: { type: "brownie", a: "#4A2F23", b: "#C9A27E" } },

  { id: "sourdough", cat: "breads", name: "Whole Wheat Sourdough Loaf", price: 280, unit: "per loaf",
    desc: "Slow-fermented for 24 hours with a natural starter. Just flour, water and salt.",
    tags: ["Naturally leavened", "Vegan"], art: { type: "bread", a: "#C58B4E", b: "#F1DDB8" } },
  { id: "multigrain", cat: "breads", name: "Multigrain Seed Loaf", price: 260, unit: "per loaf",
    desc: "Packed with flax, sunflower and pumpkin seeds. Great for sandwiches and toast.",
    tags: ["Whole grain", "Vegan"], art: { type: "bread", a: "#9C6B3D", b: "#E6CFA3" } },
  { id: "banana-loaf", cat: "breads", name: "Banana Date Loaf", price: 450, unit: "per loaf",
    desc: "Naturally sweet with ripe bananas and dates. Perfect with tea.",
    tags: ["Refined-sugar-free", "Eggless"], art: { type: "bread", a: "#B77A3E", b: "#F3D58F" } }
];

window.TESTIMONIALS = [
  { quote: "The beetroot red velvet was a huge hit at my daughter's birthday. Nobody guessed it was healthier, they just kept asking for another slice.",
    name: "Priya S.", note: "Birthday cake order" },
  { quote: "Finally a bakery that tells you exactly what goes in. The sourdough is fantastic and I love that everything is made fresh at home.",
    name: "Rahul M.", note: "Weekly bread customer" },
  { quote: "Ordering was easy, the cake was ready on time and tasted like something my grandmother would bake. Soft, not too sweet, perfect.",
    name: "Ananya K.", note: "Anniversary cake" },
  { quote: "I'm careful about sugar, and the jaggery brownies and ragi cookies are the first treats I can share with my whole family.",
    name: "Meera D.", note: "Cookie box regular" }
];

// Draws a small illustration for each catalogue item (no photos needed).
window.drawArt = function (art) {
  const { type, a, b, top } = art;
  const plate = '<ellipse cx="100" cy="150" rx="70" ry="9" fill="#00000012"/>';
  let s = "";
  if (type === "cake") {
    s = `${plate}
      <rect x="45" y="95" width="110" height="52" rx="8" fill="${a}"/>
      <rect x="45" y="105" width="110" height="6" fill="${b}"/>
      <rect x="55" y="62" width="90" height="38" rx="8" fill="${a}"/>
      <rect x="55" y="72" width="90" height="6" fill="${b}"/>
      <path d="M52 66 q6 12 12 0 q6 12 12 0 q6 12 12 0 q6 12 12 0 q6 12 12 0 q6 12 12 0 q4 8 8 0 V64 a8 8 0 0 0 -8 -8 H60 a8 8 0 0 0 -8 8Z" fill="${top}" opacity=".95"/>
      <circle cx="100" cy="50" r="9" fill="${top}"/><path d="M100 41 q6 -10 14 -8 q-2 10 -14 8Z" fill="#6B8F71"/>`;
  } else if (type === "cupcake") {
    s = `${plate}
      <path d="M62 105 h76 l-9 42 h-58Z" fill="${a}"/>
      <path d="M72 105 l6 42 M88 105 l3 42 M104 105 v42 M120 105 l-3 42 M134 105 l-6 42" stroke="#00000014" stroke-width="2"/>
      <path d="M58 106 q0 -22 22 -24 q-8 -20 20 -28 q28 8 20 28 q22 2 22 24Z" fill="${top}"/>
      <path d="M70 100 q30 10 60 0" stroke="${b}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      <circle cx="100" cy="50" r="6" fill="#C0392B"/>`;
  } else if (type === "cookie") {
    s = `${plate}
      <circle cx="100" cy="95" r="52" fill="${a}"/><circle cx="100" cy="95" r="52" fill="none" stroke="#00000018" stroke-width="3"/>
      ${[[78,78],[112,72],[126,102],[96,112],[74,106],[108,92],[88,92]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${5+(i%3)}" fill="${b}"/>`).join("")}`;
  } else if (type === "brownie") {
    s = `${plate}
      <path d="M40 110 l60 -34 l60 34 v26 l-60 32 l-60 -32Z" fill="${a}"/>
      <path d="M40 110 l60 32 l60 -32 l-60 -34Z" fill="#6B4430"/>
      <path d="M40 110 l60 32 v26 l-60 -32Z" fill="#3B2418"/>
      ${[[82,100],[108,96],[96,114],[124,108],[70,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${b}"/>`).join("")}`;
  } else {
    s = `${plate}
      <path d="M32 120 q0 -52 68 -52 q68 0 68 52 q0 28 -16 28 h-104 q-16 0 -16 -28Z" fill="${a}"/>
      <path d="M62 82 l16 22 M94 74 l12 30 M126 82 l-12 22" stroke="${b}" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 112 q60 -26 120 0" stroke="#ffffff30" stroke-width="5" fill="none"/>`;
  }
  return `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${s}</svg>`;
};
