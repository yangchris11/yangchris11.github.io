// ---- The coffees. Coordinates are [longitude, latitude]. ----
const FAMILIES = {
  floral: "#cfa9fe",
  berry: "#eb4993",
  citrus: "#fcd208",
  "tree fruit": "#ff9857",
  tropical: "#1e96c3",
  sweet: "#b57f01",
  chocolate: "#8e5853",
  tea: "#6ac897",
  "nut and spice": "#e3ddcd",
};
// Each note's own shade of its family color. A note not listed here gets the plain family color.
const SHADES = {
  "Opal apple": "#ff8a6b", Pear: "#ff9a52", Cherry: "#ff8066", Peach: "#ff8f5e", "Green apple": "#f7b45a", "Grilled peach": "#ff9040", // tree fruit
  "Tropical fruit": "#1e96c3", "Pink guava": "#5fb4e6", Lychee: "#3fa5d6", // tropical
  Walnut: "#d8ccb4", Cinnamon: "#e0c4ae", Almond: "#f3ead6", "Roasted nuts": "#dcd8cc", // nut and spice
  "Red grape": "#d23f92", Strawberry: "#ff4f80", Berries: "#eb4993", // berry
  Yuzu: "#e6d62a", Lemon: "#ffdf26", Orange: "#ffc21a", // citrus
  Panela: "#b57f01", Toffee: "#b38212", // sweet
  "Dark chocolate": "#8a5052", Cacao: "#8e5853", "Milk chocolate": "#98605a", // chocolate
  Hibiscus: "#e3a0f3", Jasmine: "#cfa9fe", // floral
  "Green tea": "#6ac897", "Earl Grey": "#74cf8c", // tea
};
const noteColor = ([name, family]) => SHADES[name] || FAMILIES[family];
const ROASTERS = {
  rogers: { city: "Rogers, Arkansas", country: "United States", name: "Onyx Coffee Lab", at: [-94.1, 36.3] },
  osaka: { city: "Osaka", country: "Japan", name: "LiLo Coffee Roasters", at: [135.5, 34.7] },
  tokyo: { city: "Tokyo", country: "Japan", name: "GLITCH Coffee", at: [139.8, 35.7] },
  kansascity: { city: "Kansas City", country: "United States", name: "Oddly Correct", at: [-94.6, 39.1] },
  kobe: { city: "Kobe", country: "Japan", name: "dot.c coffee", at: [135.2, 34.7] },
  coppell: { city: "Coppell, Texas", country: "United States", name: "Isotope Coffee", at: [-97, 33] }, // city from beanbook.app; not on their own site
  saigon: { city: "Ho Chi Minh City", country: "Vietnam", name: "Every Half", at: [106.7, 10.8] },
};
// Country codes for the flags. Add a line here when a coffee or roaster comes from somewhere new.
const FLAGS = { Guatemala: "gt", "East Timor": "tl", Ethiopia: "et", Vietnam: "vn", Colombia: "co", Brazil: "br", "United States": "us", Japan: "jp" };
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
    notes: [["Opal apple", "tree fruit", 3], ["Hibiscus", "floral", 3], ["Yuzu", "citrus", 3], ["Panela", "sweet", 3]],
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
    notes: [["Dark chocolate", "chocolate", 3], ["Toffee", "sweet", 3], ["Walnut", "nut and spice", 3], ["Red grape", "berry", 3]],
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
    notes: [["Jasmine", "floral", 3], ["Green tea", "tea", 3], ["Pear", "tree fruit", 3]],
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
    notes: [["Tropical fruit", "tropical", 3], ["Strawberry", "berry", 3], ["Pink guava", "tropical", 3], ["Cinnamon", "nut and spice", 3]],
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
    notes: [["Toffee", "sweet", 3], ["Cherry", "tree fruit", 3], ["Almond", "nut and spice", 3], ["Lemon", "citrus", 3]],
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
    notes: [["Roasted nuts", "nut and spice", 3], ["Orange", "citrus", 3], ["Cacao", "chocolate", 3]],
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
    notes: [["Lychee", "tropical", 3], ["Peach", "tree fruit", 3], ["Green apple", "tree fruit", 3]],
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
    notes: [["Grilled peach", "tree fruit", 3], ["Earl Grey", "tea", 3], ["Milk chocolate", "chocolate", 3], ["Berries", "berry", 3]],
    brews: [],
  },
];

// ---- Helpers ----
const meters = (c) => c.altitude && `${c.aboutAltitude ? "about " : ""}${[c.altitude].flat().map((m) => m.toLocaleString("en")).join("–")} m`;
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
