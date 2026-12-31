// ---- The coffees. Coordinates are [longitude, latitude]. ----
// Families group notes that taste alike. The color is only for notes that aren't in NOTE_COLORS yet.
const FAMILIES = {
  floral: "#e86fa5",
  berry: "#dc2f4f",
  citrus: "#ffc21a",
  "tree fruit": "#ff8a55",
  tropical: "#ffb01f",
  sweet: "#c98a2e",
  chocolate: "#8f5643",
  tea: "#62a854",
  "nut and spice": "#e2c7a4",
};
// Each note is the color of the real thing, like the outer ring of a coffee taster's flavor wheel.
const NOTE_COLORS = {
  // tree fruit
  "Opal apple": "#f59a2e",
  Pear: "#cfd84a",
  Cherry: "#dc2440",
  Peach: "#ff8a55",
  "Green apple": "#b0dc3a",
  "Grilled peach": "#ff8f4a",
  "Dried fig": "#9c5676",
  // tropical
  "Tropical fruit": "#ffb01f",
  "Pink guava": "#ff94a6",
  Lychee: "#fbd0da",
  "Golden kiwi": "#d8e04a",
  // nut and spice
  Walnut: "#d9c3a0",
  Cinnamon: "#99542c",
  Almond: "#eddcc8",
  "Roasted nuts": "#e2c7a4",
  Hazelnut: "#cdb096",
  // berry
  "Red grape": "#a94bb0",
  Strawberry: "#ff3b62",
  Berries: "#c9225c",
  // citrus
  Yuzu: "#f7e03a",
  Lemon: "#ffe72e",
  Orange: "#ff8a1f",
  // sweet
  Panela: "#a8642c",
  Toffee: "#c98a2e",
  Caramel: "#c47a1c",
  // chocolate
  "Dark chocolate": "#8a5646",
  Cacao: "#8f5643",
  "Milk chocolate": "#b4732e",
  // floral
  Hibiscus: "#dc3a78",
  Jasmine: "#f8efcf",
  // tea
  "Green tea": "#62a854",
  "Earl Grey": "#a99bc4",
};
const noteColor = ([name, family]) => NOTE_COLORS[name] || FAMILIES[family];
const ROASTERS = {
  rogers: { city: "Rogers, Arkansas", country: "United States", name: "Onyx Coffee Lab", at: [-94.1, 36.3] },
  osaka: { city: "Osaka", country: "Japan", name: "LiLo Coffee Roasters", at: [135.5, 34.7] },
  tokyo: { city: "Tokyo", country: "Japan", name: "GLITCH Coffee", at: [139.8, 35.7] },
  kansascity: { city: "Kansas City", country: "United States", name: "Oddly Correct", at: [-94.6, 39.1] },
  kobe: { city: "Kobe", country: "Japan", name: "dot.c coffee", at: [135.2, 34.7] },
  coppell: { city: "Coppell, Texas", country: "United States", name: "Isotope Coffee", at: [-97, 33] }, // city from beanbook.app; not on their own site
  saigon: { city: "Ho Chi Minh City", country: "Vietnam", name: "Every Half", at: [106.7, 10.8] },
  taipei: { city: "Taipei", country: "Taiwan", name: "Moonshine Coffee Roasters", at: [121.55, 25.03] },
};
// Country codes for the flags. Add a line here when a coffee or roaster comes from somewhere new.
const FLAGS = {
  Guatemala: "gt",
  "East Timor": "tl",
  Ethiopia: "et",
  Vietnam: "vn",
  Colombia: "co",
  Brazil: "br",
  "United States": "us",
  Japan: "jp",
  Taiwan: "tw",
};
// note: [what I tasted, family, strength 1-5]; pours: [seconds, total grams in the cup]
const COFFEES = [
  {
    // A real bag. Details from onyxcoffeelab.com; map pin approximate.
    // Altitude is the farm's, from other roasters (most say 1,650 m, 3FE says 1,500 m), not Onyx's figure for this lot.
    name: "La Soledad",
    country: "Guatemala",
    region: "Acatenango",
    farm: "Finca La Soledad",
    growers: "the Pérez family",
    at: [-90.9, 14.5],
    roaster: "rogers",
    process: "washed, dried on raised beds",
    altitude: 1650,
    aboutAltitude: true,
    variety: "Gesha",
    roast: "ultra light (Agtron 132)",
    harvest: "February",
    link: "https://onyxcoffeelab.com/products/guatemala-la-soledad-gesha",
    fromBag: true,
    suggested: "Onyx suggests 25 g coffee to 400 g water at 94°C, in an Origami or cone dripper.",
    notes: [
      ["Opal apple", "tree fruit", 3],
      ["Hibiscus", "floral", 3],
      ["Yuzu", "citrus", 3],
      ["Panela", "sweet", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Flavors are the ones printed on it, all set to 3 until they're tasted and scored.
    name: "Ermera",
    country: "East Timor",
    atlas: "Timor-Leste",
    region: "Ermera Latefoho Asico",
    at: [125.4, -8.8],
    roaster: "osaka",
    process: "washed",
    altitude: 1450,
    variety: "Hybrid Timor",
    roast: "dark (5)",
    link: "https://coffee.liloinveve.com",
    fromBag: true,
    notes: [
      ["Dark chocolate", "chocolate", 3],
      ["Toffee", "sweet", 3],
      ["Walnut", "nut and spice", 3],
      ["Red grape", "berry", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Details from its label; map pin approximate (5 km from Gesha Village, in the far southwest).
    // Flavors are the ones printed on it, all set to 3 until they're tasted and scored.
    name: "Karmach",
    country: "Ethiopia",
    region: "Bench Maji",
    farm: "Karmach Farm",
    at: [35.3, 6.6],
    roaster: "tokyo",
    process: "washed, scented three times with fresh jasmine",
    altitude: [1900, 2100],
    variety: "Geisha",
    body: "smooth, tea-like",
    fromBag: true,
    notes: [
      ["Jasmine", "floral", 3],
      ["Green tea", "tea", 3],
      ["Pear", "tree fruit", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Details from everyhalf.vn; map pin is the district, not the farm.
    // Flavors are the ones the roaster lists, all set to 3 until they're tasted and scored.
    name: "Cư M'gar",
    country: "Vietnam",
    region: "Đắk Lắk",
    growers: "Cô Phượng and Chú Hải",
    at: [108.1, 12.9],
    roaster: "saigon",
    process: "mosto natural",
    altitude: 550,
    variety: "fine robusta (TR4, Cà Sẻ and Xanh Lùn)",
    roast: "light",
    body: "smooth, with lingering sweetness",
    link: "https://www.everyhalf.vn/en/crafted-in-vietnam/fine-robusta-cu-m-gar",
    fromBag: true,
    notes: [
      ["Tropical fruit", "tropical", 3],
      ["Strawberry", "berry", 3],
      ["Pink guava", "tropical", 3],
      ["Cinnamon", "nut and spice", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Details from oddlycorrect.com; map pin is the region, not a farm.
    // Flavors are the ones the roaster lists, all set to 3 until they're tasted and scored.
    name: "Huila Decaf",
    country: "Colombia",
    region: "Huila",
    at: [-75.6, 2.5],
    roaster: "kansascity",
    process: "washed, then decaffeinated with a sugarcane solvent (EA)",
    altitude: [1200, 2000],
    variety: "Castillo, Caturra and Colombia",
    body: "rich, clean, sweet",
    link: "https://oddlycorrect.com/shop/decaf-colombia-sugarcane-huila/",
    fromBag: true,
    notes: [
      ["Toffee", "sweet", 3],
      ["Cherry", "tree fruit", 3],
      ["Almond", "nut and spice", 3],
      ["Lemon", "citrus", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Details from its label; town and co-op from importer listings of the same lot. Map pin is the town.
    // Flavors are the ones printed on it, all set to 3 until they're tasted and scored.
    name: "Santo Antonio",
    lot: "Premium Chocolat",
    country: "Brazil",
    region: "Santo Antônio do Amparo, Minas Gerais",
    at: [-44.9, -20.9],
    roaster: "kobe",
    growers: "Sancoffee, a co-op of about 20 farms",
    process: "natural",
    altitude: [1000, 1100],
    variety: "Mundo Novo, Catucaí and Catuaí",
    machine: "Stronghold S7",
    link: "https://dotccoffee.my.canva.site/",
    fromBag: true,
    notes: [
      ["Roasted nuts", "nut and spice", 3],
      ["Orange", "citrus", 3],
      ["Cacao", "chocolate", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Details from isotope.coffee; the town comes from other listings of the same farm. Map pin is the town.
    // Flavors are the ones the roaster lists, all set to 3 until they're tasted and scored.
    name: "El Paraíso",
    lot: "Lychee Peach Decaf",
    country: "Colombia",
    farm: "Finca El Paraíso",
    region: "Piendamó, Cauca",
    at: [-76.5, 2.6],
    roaster: "coppell",
    growers: "Diego Bermúdez",
    process: "anaerobic fermentation, thermal shock, then sugarcane decaf (EA)",
    altitude: 1960,
    variety: "Castillo",
    roast: "light",
    body: "round and clean, with juicy, bright acidity",
    link: "https://isotope.coffee/products/el-paraiso-lychee-peach-decaf-colombia",
    fromBag: true,
    suggested: "Isotope suggests 1 g coffee to 16 g water at 93–96°C, at least 14 days after roasting.",
    notes: [
      ["Lychee", "tropical", 3],
      ["Peach", "tree fruit", 3],
      ["Green apple", "tree fruit", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Details from onyxcoffeelab.com; the altitude is from one retailer, not Onyx. Map pin approximate.
    // Flavors are the ones the roaster lists, all set to 3 until they're tasted and scored.
    name: "Framily",
    lot: "Holiday coffee",
    country: "Ethiopia",
    region: "Bensa, Sidama",
    at: [38.8, 6.5],
    roaster: "rogers",
    growers: "Testi Coffee",
    process: "dry washed, dried on raised beds",
    altitude: 2000,
    aboutAltitude: true,
    variety: "Landrace",
    roast: "moderate (Agtron 119)",
    machine: "Loring S70 Peregrine",
    harvest: "December",
    link: "https://onyxcoffeelab.com/products/framily",
    fromBag: true,
    suggested: "Onyx recommends it for filter and espresso.",
    notes: [
      ["Grilled peach", "tree fruit", 3],
      ["Earl Grey", "tea", 3],
      ["Milk chocolate", "chocolate", 3],
      ["Berries", "berry", 3],
    ],
    brews: [],
  },
  {
    // A real bag. Details from moonshinecoffeeroasters.com (the roasting machine is from its About page); the town comes from other roasters' pages, and the map pin is that town.
    // The listing scores it: sweetness 5, body 5, acidity 2 (out of 5).
    // Flavors are the ones the roaster lists, all set to 3 until they're tasted and scored.
    name: "La Serranía",
    lot: "Sugarcane Decaf",
    country: "Colombia",
    region: "Huila",
    at: [-76.05, 1.85],
    roaster: "taipei",
    growers: "La Serranía co-op, near Pitalito",
    process: "decaffeinated with a sugarcane solvent (EA)",
    altitude: 1750,
    variety: "Caturra and Colombia",
    roast: "medium",
    body: "full and very sweet, with soft acidity and a long caramel finish",
    machine: "Loring 7 kg",
    link: "https://moonshinecoffeeroasters.com/products/%E5%93%A5%E5%80%AB%E6%AF%94%E4%BA%9E-%E8%94%97%E7%B3%96%E8%99%95%E7%90%86%E6%B3%95-%E4%BD%8E%E5%92%96%E5%95%A1%E5%9B%A0%E5%92%96%E5%95%A1-colombia-sugarcane-decaf",
    fromBag: true,
    suggested:
      "Moonshine suggests 14 g coffee to 210 g water in a TRIO dripper: pour to 30, 65 and 130 g at 95°C, then steep up to 210 g at 75°C. Done at 2:45.",
    notes: [
      ["Caramel", "sweet", 3],
      ["Golden kiwi", "tropical", 3],
      ["Dried fig", "tree fruit", 3],
      ["Hazelnut", "nut and spice", 3],
    ],
    brews: [],
  },
];

// ---- Helpers ----
const meters = (c) =>
  c.altitude &&
  `${c.aboutAltitude ? "about " : ""}${[c.altitude]
    .flat()
    .map((m) => m.toLocaleString("en"))
    .join("–")} m`;
const roasterName = ({ name, city }) => (name ? `${name}, ${city}` : city);
// The rows of a coffee's identity card: [label, text, link, country for a flag]. Anything a bag doesn't say is left out.
const identity = (c) =>
  [
    ["Tasting notes", c.notes.map((n) => (n[0] === "Earl Grey" ? n[0] : n[0].toLowerCase())).join(", ")],
    ["Body", c.body],
    ["Lot", c.lot],
    ["Origin", [c.farm, c.region, c.country].filter(Boolean).join(", "), null, c.country],
    ["Producer", c.growers],
    ["Variety", c.variety],
    ["Altitude", meters(c)],
    ["Process", c.process],
    ["Roast", c.roast],
    ["Roasted on", c.machine],
    ["Harvest", c.harvest],
    ["Roaster's page", c.link && `view at ${ROASTERS[c.roaster].name}`, c.link],
  ].filter((r) => r[1]);
const atlasName = (c) => c.atlas || c.country;
const noBrews = (c) => ["No brews yet. Log the first one to see its recipe here.", c.suggested].filter(Boolean).join(" ");
