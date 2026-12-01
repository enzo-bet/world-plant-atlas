// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  flowering: { n: "Flowering plants", count: 417, min: 55, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  rose: { n: "Roses and the rose family", count: 159, min: 25, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  orchid: { n: "Orchids", count: 1463, min: 12, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  cactus: { n: "Cacti", count: 505, min: 12, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  conifer: { n: "Conifers", count: 391, min: 20, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  palm: { n: "Palms", count: 178, min: 15, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  grass: { n: "Grasses, bamboo and cereals", count: 211, min: 25, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  fern: { n: "Ferns and mosses", count: 120, min: 15, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  fruit: { n: "Fruits", count: 100, min: 15, person: 0, f: ["Made from", "Uses", "Part of"] },
  vegetable: { n: "Vegetables", count: 70, min: 15, person: 0, f: ["Made from", "Uses", "Part of"] },
  legume: { n: "Beans, peas and legumes", count: 187, min: 30, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  cereal: { n: "Cereals and grains", count: 34, min: 10, person: 0, f: ["Made from", "Uses", "Part of"] },
  nut: { n: "Nuts and seeds", count: 6, min: 10, person: 0, f: ["Made from", "Uses", "Part of"] },
  herb: { n: "Culinary herbs", count: 50, min: 10, person: 0, f: ["Made from", "Uses", "Part of"] },
  spice: { n: "Spices", count: 81, min: 10, person: 0, f: ["Made from", "Uses", "Part of"] },
  medicinal: { n: "Medicinal plants", count: 1972, min: 15, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  grape: { n: "Grape varieties", count: 265, min: 6, person: 0, f: ["Parent variety", "Colour"] },
  crop: { n: "Crops", count: 85, min: 15, person: 0, f: ["Made from", "Uses", "Part of"] }
};
