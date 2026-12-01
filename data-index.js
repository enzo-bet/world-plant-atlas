// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  rose: { n: "Roses and the rose family", count: 159, min: 25, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  orchid: { n: "Orchids", count: 1463, min: 12, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  cactus: { n: "Cacti", count: 505, min: 12, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  conifer: { n: "Conifers", count: 391, min: 20, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  palm: { n: "Palms", count: 178, min: 15, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  grass: { n: "Grasses, bamboo and cereals", count: 211, min: 25, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  fern: { n: "Ferns and mosses", count: 120, min: 15, person: 0, f: ["Parent group", "Uses", "Conservation status"] },
  legume: { n: "Beans, peas and legumes", count: 187, min: 30, person: 0, f: ["Parent group", "Uses", "Conservation status"] }
};
