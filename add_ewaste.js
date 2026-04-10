import fs from 'fs';

const path = './src/data/wasteDataset.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

// Check if E-Waste already exists
if (!data.some(d => d.category === 'E-Waste')) {
  data.push({
    id: "e-waste-parts",
    material: "Electronic Waste (E-Waste)",
    keywords: ["e-waste", "electronic", "circuit", "board", "phone", "laptop", "computer", "wire"],
    category: "E-Waste",
    transformations: [
      {
        product: "Repurposed Circuit Board Coasters",
        value: "₹800 - ₹1,500",
        difficulty: "Easy",
        tools: ["Epoxy Resin", "Sandpaper", "Molds"],
        description: "Modern, high-tech drink coasters made by encasing circuit boards in clear epoxy.",
        business_model: "Sell to tech companies for corporate gifting.",
        steps: [
          "Extract clean circuit boards without sharp edges",
          "Cut into identical squares or circles",
          "Place in silicone molds",
          "Pour clear epoxy resin and let cure",
          "Sand and polish the edges"
        ],
        scaling: "Partner with IT repair shops for dead motherboards."
      },
      {
        product: "Precious Metal Extraction (Bulk)",
        value: "₹4,000 - ₹10,000/kg (extracted)",
        difficulty: "Hard",
        tools: ["Chemical Solvents", "Safety Gear", "Crucible"],
        description: "Industrial level extraction of trace gold, silver, and copper from processor chips.",
        steps: [
          "Dismantle CPUs and RAM chips",
          "Use acid wash to strip non-metal components",
          "Precipitate gold and silver",
          "Melt down into small ingots"
        ],
        scaling: "B2B sales directly to metal refineries. Requires safety licensing."
      },
        {
        product: "Refurbished Component Kits",
        value: "₹2,000 - ₹5,000",
        difficulty: "Medium",
        tools: ["Multimeter", "Soldering Iron", "Antistatic tools"],
        description: "Test and organize working capacitors, resistors, and switches for hobbyists.",
        steps: [
          "Desolder intact components from dead boards",
          "Test capacitance and resistance",
          "Sort into organized kits",
          "Package for Arduino/Raspberry Pi hobbyists"
        ],
        scaling: "Online sales to engineering students and makerspaces."
      }
    ]
  });
  
  fs.writeFileSync(path, JSON.stringify(data, null, 2), 'utf8');
  console.log("Successfully added E-Waste to wasteDataset.json!");
} else {
  console.log("E-Waste already exists in the dataset.");
}
