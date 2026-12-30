// Three ways to draw a coffee's flavors in a 300 x 300 SVG. Each takes the coffee, the picked family and the time in seconds.
const shade = (c, k) => (k > 0 ? d3.interpolateRgb(c, "#fff")(k) : d3.interpolateRgb(c, "#1a0c10")(-k));
const each = (n, f) => d3.range(n).map(f).join("");

// ---- Ingredients. Every drawing is centered on 0,0 and about 100 units across. ----
const leafAt = (x, y, turn, k = 1) =>
  `<g transform="translate(${x},${y}) rotate(${turn}) scale(${k})"><path d="M0,0Q14,-18 36,-8Q22,10 0,0Z" fill="#7fa36b"/><path d="M2,-1Q16,-6 30,-7" stroke="#4f7043" stroke-width="2" fill="none"/></g>`;
const DRAW = {
  citrus: (c) =>
    `<circle r="47" fill="${c}"/><circle r="41" fill="#fff6dc"/>` +
    each(
      9,
      (i) =>
        `<path d="M0,-9L8,-31Q0,-36 -8,-31Z" fill="${shade(c, 0.08)}" stroke="${shade(
          c,
          0.08
        )}" stroke-width="4" stroke-linejoin="round" transform="rotate(${i * 40})"/>`
    ),
  apple: (c) =>
    `<path d="M0,-28C-14,-42 -48,-36 -46,-2C-44,30 -20,50 0,42C20,50 44,30 46,-2C48,-36 14,-42 0,-28Z" fill="${c}"/><path d="M0,-28C14,-42 48,-36 46,-2C44,30 20,50 0,42C24,24 24,-10 0,-28Z" fill="${shade(
      c,
      -0.18
    )}"/><path d="M0,-26Q0,-42 8,-52" stroke="#5b3a29" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-26" cy="-10" rx="6" ry="12" fill="#fff" opacity=".45" transform="rotate(18 -26 -10)"/>${leafAt(
      4,
      -40,
      -8
    )}`,
  stone: (c) =>
    `<circle r="44" fill="${c}"/><path d="M6,-43C40,-20 34,28 4,44A44,44 0 0 0 6,-43Z" fill="${shade(
      c,
      -0.16
    )}"/><ellipse cx="-20" cy="-14" rx="9" ry="14" fill="#fff" opacity=".35" transform="rotate(25 -20 -14)"/>${leafAt(2, -40, -14)}${leafAt(
      0,
      -40,
      190,
      0.8
    )}`,
  grapes: (c) =>
    `<path d="M0,-34Q-2,-46 6,-54" stroke="#5b3a29" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    [
      [-26, -22],
      [0, -26],
      [26, -22],
      [-14, -2],
      [14, -2],
      [0, 20],
      [-27, 4],
      [27, 4],
      [-12, 26],
      [12, 26],
      [0, 42],
    ]
      .map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="14" fill="${shade(c, i % 3 === 0 ? -0.22 : i % 3 === 1 ? 0 : 0.1)}"/><circle cx="${x - 4}" cy="${
            y - 5
          }" r="3.5" fill="#fff" opacity=".5"/>`
      )
      .join("") +
    leafAt(2, -40, -5),
  strawberry: (c) =>
    `<path d="M0,50C-28,34 -48,4 -38,-20C-28,-36 -8,-32 0,-28C8,-32 28,-36 38,-20C48,4 28,34 0,50Z" fill="${c}"/>` +
    [
      [-20, -8],
      [0, -10],
      [20, -8],
      [-12, 10],
      [12, 10],
      [0, 28],
    ]
      .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.5" ry="4" fill="#ffe3a0"/>`)
      .join("") +
    each(5, (i) => `<path d="M0,-30L-7,-44Q0,-54 7,-44Z" fill="#7fa36b" transform="rotate(${i * 45 - 90} 0 -30)"/>`),
  bloom: (c) =>
    each(
      5,
      (i) =>
        `<g transform="rotate(${i * 72})"><path d="M0,0C-34,-14 -26,-52 0,-48C26,-52 34,-14 0,0Z" fill="${shade(
          c,
          i % 2 ? 0.12 : 0
        )}"/><path d="M0,-6V-34" stroke="${shade(c, -0.3)}" stroke-width="2"/></g>`
    ) +
    `<circle r="9" fill="${shade(c, -0.4)}"/><path d="M0,0Q14,10 28,30" stroke="#ffe3a0" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    [
      [28, 30],
      [22, 28],
      [30, 22],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#e8b93a"/>`)
      .join(""),
  sprig: (c) =>
    `<path d="M-38,42Q-6,18 34,-30" stroke="#4f7043" stroke-width="4" fill="none" stroke-linecap="round"/>${leafAt(-18, 26, 20)}${leafAt(
      -8,
      16,
      215
    )}` +
    [
      [30, -26, 1],
      [-14, -18, 0.85],
      [24, 20, 0.75],
    ]
      .map(
        ([x, y, k]) =>
          `<g transform="translate(${x},${y}) scale(${k})">${each(
            5,
            (i) => `<path d="M0,0Q-11,-14 0,-27Q11,-14 0,0Z" fill="${shade(c, 0.45)}" transform="rotate(${i * 72})"/>`
          )}<circle r="5" fill="#e8b93a"/></g>`
      )
      .join(""),
  bar: (c) =>
    `<g transform="rotate(-14)"><rect x="-46" y="-34" width="92" height="68" rx="5" fill="${shade(c, -0.35)}"/>` +
    each(6, (i) => {
      const x = -42 + (i % 3) * 29,
        y = -30 + Math.floor(i / 3) * 31;
      return `<rect x="${x}" y="${y}" width="26" height="28" rx="3" fill="${c}"/><path d="M${x + 5},${y + 23}V${y + 5}H${x + 21}" stroke="${shade(
        c,
        0.28
      )}" stroke-width="3" fill="none"/>`;
    }) +
    "</g>",
  cube: (c) =>
    `<path d="M0,-40L42,-18L0,4L-42,-18Z" fill="${shade(
      c,
      0.3
    )}"/><path d="M-42,-18L0,4V46L-42,24Z" fill="${c}"/><path d="M42,-18L0,4V46L42,24Z" fill="${shade(c, -0.25)}"/>` +
    [
      [-26, 4],
      [-14, 24],
      [-30, 18],
      [14, 22],
      [28, 6],
      [22, 26],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${shade(c, 0.45)}"/>`)
      .join(""),
  walnut: (c) =>
    `<ellipse rx="40" ry="47" fill="${shade(c, -0.4)}"/><ellipse rx="32" ry="39" fill="${shade(
      c,
      0.25
    )}"/><path d="M0,-36V36M-8,-30Q-26,-22 -12,-14T-14,2T-12,18T-10,31M8,-30Q26,-22 12,-14T14,2T12,18T10,31" stroke="${shade(
      c,
      -0.35
    )}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  tea: (c) =>
    `<path d="M0,46Q2,10 0,-8" stroke="${shade(c, -0.3)}" stroke-width="4" fill="none"/>` +
    [
      [-46, 0.0],
      [46, -0.18],
      [0, 0.2],
    ]
      .map(
        ([turn, k], i) =>
          `<g transform="translate(0,${i === 2 ? -2 : 18}) rotate(${turn})"><path d="M0,0C-20,-16 -14,-42 0,-54C14,-42 20,-16 0,0Z" fill="${shade(
            c,
            k
          )}"/><path d="M0,-2V-44" stroke="${shade(c, -0.35)}" stroke-width="2"/></g>`
      )
      .join(""),
  honey: (c) =>
    [
      [-20, -18],
      [20, -18],
      [0, 17],
    ]
      .map(
        ([x, y], i) =>
          `<path d="${
            "M" +
            d3
              .range(6)
              .map((k) => [x + 22 * Math.sin((k * Math.PI) / 3), y + 22 * Math.cos((k * Math.PI) / 3)].join())
              .join("L")
          }Z" fill="${shade(c, [0.1, 0.35, 0.2][i])}" stroke="${shade(c, -0.3)}" stroke-width="4" stroke-linejoin="round"/>`
      )
      .join("") + `<path d="M-6,34Q0,62 6,34Z" fill="${shade(c, 0.2)}"/>`,
};
// [drawing, its own color]. Anything not listed falls back to its family.
const NOTE_ART = {
  "Opal apple": ["apple", "#e2714d"],
  Hibiscus: ["bloom", "#d8487c"],
  Yuzu: ["citrus", "#ecc93c"],
  Panela: ["cube", "#b97a3f"],
  "Dark chocolate": ["bar", "#6b3d2e"],
  Toffee: ["cube", "#cf8a3c"],
  Walnut: ["walnut", "#a98556"],
  "Red grape": ["grapes", "#a02c56"],
  Blackcurrant: ["grapes", "#58407f"],
  Strawberry: ["strawberry", "#e0404f"],
  Orange: ["citrus", "#ee9234"],
  Grapefruit: ["citrus", "#ee7a6d"],
  Honey: ["honey", "#e0a030"],
};
const FAMILY_ART = {
  floral: "sprig",
  berry: "grapes",
  citrus: "citrus",
  "tree fruit": "stone",
  tropical: "stone",
  sweet: "cube",
  chocolate: "bar",
  tea: "tea",
  "nut and spice": "walnut",
};

function drawIngredients(c, family) {
  const spots = {
    1: [[150, 150]],
    2: [
      [100, 120],
      [200, 180],
    ],
    3: [
      [95, 95],
      [208, 118],
      [142, 215],
    ],
    4: [
      [88, 84],
      [212, 98],
      [92, 210],
      [214, 216],
    ],
  };
  const at =
    spots[c.notes.length] ||
    d3.range(c.notes.length).map((i) => [150 + 95 * Math.cos((i / c.notes.length) * 6.283), 150 + 95 * Math.sin((i / c.notes.length) * 6.283)]);
  return c.notes
    .map((n, i) => {
      const [kind, color] = NOTE_ART[n[0]] || [FAMILY_ART[n[1]], noteColor(n)];
      return `<g data-family="${n[1]}" opacity="${family && n[1] !== family ? 0.18 : 1}" transform="translate(${at[i]}) scale(${
        0.8 + n[2] * 0.12
      }) rotate(${[-8, 10, 6, -10, 4][i % 5]})">${DRAW[kind](color)}</g>`;
    })
    .join("");
}

// ---- Layered glass: heavy flavors sink, light ones float. ----
const WEIGHT = ["chocolate", "nut and spice", "sweet", "berry", "tree fruit", "tropical", "tea", "citrus", "floral"];
const byWeight = (c) => [...c.notes].sort((a, b) => WEIGHT.indexOf(a[1]) - WEIGHT.indexOf(b[1]));
function drawGlass(c, family, t) {
  const notes = byWeight(c),
    sum = d3.sum(notes, (n) => n[2]);
  let y = 276;
  const layers = notes
    .map((n, i) => {
      y -= (n[2] / sum) * 216;
      const top = d3
        .range(50, 251, 10)
        .map((x) => `${x},${(y + Math.sin(x / 26 + t * 0.9 + i * 2) * 5 + Math.sin(x / 13 - t * 0.6 + i) * 2).toFixed(1)}`)
        .join("L");
      return `<path data-family="${n[1]}" d="M${top}L250,290L50,290Z" fill="${noteColor(n)}" ${
        family && n[1] !== family ? 'style="filter:grayscale(1) brightness(.45)"' : ""
      }/>`;
    })
    .reverse()
    .join(""); // paint the top layer first so each lower one covers its bottom edge
  const cup = "M62,22H238L222,268Q221,280 208,280H92Q79,280 78,268Z";
  return `<clipPath id="glass"><path d="${cup}"/></clipPath><g clip-path="url(#glass)">${layers}<path d="M84,30L98,270" stroke="#fff" stroke-width="12" opacity=".22"/></g><path d="${cup}" fill="none" stroke="#eef2e4" stroke-width="5" stroke-linejoin="round"/>`;
}

// ---- Fingerprint: contour lines whose wobble comes from the coffee itself. ----
// Fewer, thicker lines make the small emblem on each tab.
function drawPrint(c, family, t, lines = 25, width = 2.6) {
  const rnd = d3.randomLcg((d3.sum([...c.name], (ch, i) => ch.charCodeAt(0) * (i + 3)) / 9973) % 1);
  const waves = d3.range(4).map((k) => ({ n: k + 2, amp: (0.05 + rnd() * 0.1) / (1 + k * 0.45), at: rnd() * 6.283, turn: (rnd() - 0.5) * 0.35 }));
  const notes = byWeight(c),
    sum = d3.sum(notes, (n) => n[2]);
  const bands = notes.flatMap((n) => Array(Math.max(1, Math.round((n[2] / sum) * lines))).fill(n));
  return bands
    .map((n, i) => {
      const f = n[1];
      const r = 9 + (i / bands.length) * 116,
        grow = i / bands.length;
      const pts = d3.range(0, 72).map((k) => {
        const a = (k / 72) * 6.2832;
        const q = r * (1 + d3.sum(waves, (w) => w.amp * (0.4 + grow) * Math.sin(w.n * a + w.at + t * w.turn + grow * 2.2)));
        return [150 + q * Math.cos(a), 150 + q * Math.sin(a)];
      });
      return `<path data-family="${f}" d="${d3.line().curve(d3.curveCatmullRomClosed)(
        pts.map((p) => p.map((v) => +v.toFixed(1)))
      )}" fill="none" pointer-events="stroke" stroke="${noteColor(n)}" stroke-width="${family === f ? width + 1 : width}" opacity="${
        family && f !== family ? 0.15 : 1
      }"/>`;
    })
    .join("");
}

const ARTS = { Ingredients: drawIngredients, Glass: drawGlass, Fingerprint: drawPrint, Cup: null };
