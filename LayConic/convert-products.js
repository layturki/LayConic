
const fs = require("fs");
const source = require("./data/products-source.js");

const brands = {
  "Dior Forever Skin Glow": "Dior",
  "Light Reflecting": "NARS",
  "LOCA foundation": "LOCA",
  "KOSAS Revealer Concealer": "KOSAS",
  "EVENS Moonglaze": "EVENS",
  "Fit Me® Oil-Free Concealer": "Maybelline",
  "Hydrating Camo Concealer": "e.l.f."
};

const result = [];
let index = 0;

for (const [category, categoryData] of Object.entries(source)) {
  for (const [undertone, shades] of Object.entries(categoryData.shades)) {
    for (const item of shades) {
      index++;

      result.push({
        id: `${category}-${undertone.toLowerCase()}-${index}`,
        name: item.description,
        brand: brands[item.description] || "",
        category,
        undertones: [undertone.toLowerCase()],
        hairPorosity: [],
        skinTypes: [],
        shade: item.number || item.name,
        variantName: item.number ? item.name : "",
        price: item.price,
        image: item.image || "",
        color: item.color || "",
        url: ""
      });
    }
  }
}

fs.writeFileSync(
  "./data/products.json",
  JSON.stringify(result, null, 2),
  "utf8"
);

console.log(`Successfully converted ${result.length} products!`);
