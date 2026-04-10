import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'src', 'data', 'wasteDataset.json');
let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const newCategories = [
  {
    "id": "e-waste",
    "material": "E-Waste / Electronics",
    "keywords": ["electronic", "phone", "circuit", "computer", "cable", "wire", "laptop", "keyboard"],
    "category": "Electronics",
    "transformations": [
      {
        "product": "Circuit Board Jewelry",
        "value": "₹1,200 - ₹3,500",
        "difficulty": "Medium",
        "tools": ["Dremel Tool", "Epoxy Resin", "Jewelry Findings"],
        "description": "High-tech aesthetic artisan jewelry made from intricate motherboard patterns.",
        "steps": ["Cut attractive sections of circuit boards", "Sand down sharp solder points", "Coat completely in clear epoxy resin", "Attach hooks or chain links"],
        "scaling": "Online artisan shops targeting tech enthusiasts and gamers."
      },
      {
        "product": "Copper Wire Bonsai Trees",
        "value": "₹2,500 - ₹8,000",
        "difficulty": "Medium",
        "tools": ["Wire Cutters", "Pliers", "Stone Base"],
        "description": "Intricate decorative sculptures using stripped copper wire from old cables.",
        "steps": ["Strip insulation from cables safely", "Bundle wires to form the trunk", "Twist and fan out to create branches", "Mount securely to a decorative stone base"],
        "scaling": "Boutique home decor stores and corporate gifts."
      },
      {
        "product": "Keyboard Keycap Mosaics",
        "value": "₹4,000 - ₹12,000",
        "difficulty": "Hard",
        "tools": ["Superglue", "Canvas/Wood Board"],
        "description": "Large-scale pixel art portraits and mosaics made entirely of old keyboard keys.",
        "steps": ["Harvest keys from broken keyboards", "Sort by color and height", "Map out pixel art design", "Glue onto backing board"],
        "scaling": "Commissioned pieces for tech startups and gaming cafes."
      }
    ]
  },
  {
    "id": "old-tires",
    "material": "Rubber Tires",
    "keywords": ["tire", "rubber", "wheel", "tyre"],
    "category": "Rubber",
    "transformations": [
      {
        "product": "Upcycled Rope Ottoman",
        "value": "₹3,500 - ₹6,000",
        "difficulty": "Medium",
        "tools": ["Jute Rope", "Hot Glue Gun", "MDF Board", "Drill"],
        "description": "Rustic and durable seating that completely hides the original tire.",
        "steps": ["Clean tire thoroughly", "Attach circular MDF board to top and bottom", "Coil and glue thick jute rope around the entire surface", "Seal with a clear coat"],
        "scaling": "Eco-friendly furniture stores and outdoor cafe seating."
      },
      {
        "product": "Playground Mulch/Matting",
        "value": "₹800 per bag",
        "difficulty": "Hard",
        "tools": ["Industrial Shredder", "Magnetic Separator"],
        "description": "Safe, shock-absorbing ground cover for playgrounds.",
        "steps": ["Remove steel belts from tires", "Shred rubber into small, uniform pieces", "Tumble to remove sharp edges", "Color dye if desired"],
        "scaling": "B2B supply for municipalities and school districts."
      },
      {
        "product": "Tire Tread Planters",
        "value": "₹900 - ₹2,000",
        "difficulty": "Easy",
        "tools": ["Heavy Knife", "Vibrant Exterior Paint"],
        "description": "Inverted and scalloped tires painted bright colors for hardy outdoor planting.",
        "steps": ["Cut a scalloped pattern into the sidewall", "Turn the tire inside out (requires strength)", "Paint with weatherproof colors", "Fill with soil"],
        "scaling": "Local nurseries and community gardening groups."
      }
    ]
  },
  {
    "id": "soft-plastics",
    "material": "Soft Plastics / Polythene",
    "keywords": ["plastic bag", "wrapper", "polythene", "packaging", "film"],
    "category": "Plastic",
    "transformations": [
      {
        "product": "Fused Plastic 'Fabric' Tote",
        "value": "₹1,200 - ₹2,500",
        "difficulty": "Medium",
        "tools": ["Iron", "Parchment Paper", "Sewing Machine"],
        "description": "Durable, waterproof bags made by fusing multiple layers of plastic grocery bags into a thick, leather-like material.",
        "steps": ["Layer 6-8 plastic bags flat", "Place between parchment paper", "Iron on medium heat until fused into a solid sheet", "Cut and sew into tote bags"],
        "scaling": "Fashion accessories for eco-conscious demographics."
      },
      {
        "product": "Woven Plarn Mats",
        "value": "₹1,500 - ₹4,000",
        "difficulty": "Medium",
        "tools": ["Scissors", "Crochet Hook"],
        "description": "Thick, waterproof sleeping mats or rugs made from 'Plarn' (Plastic Yarn).",
        "steps": ["Cut bags into continuous loops to make plarn", "Ball up the plarn", "Crochet or weave into thick, textured mats", "Finish edges securely"],
        "scaling": "Can be sold as outdoor rugs or donated via NGO partnerships."
      }
    ]
  },
  {
    "id": "food-organic",
    "material": "Food & Organic Waste",
    "keywords": ["food", "scrap", "peel", "vegetable", "fruit", "organic", "compost"],
    "category": "Organic",
    "transformations": [
      {
        "product": "Citrus Bio-Enzyme Cleaner",
        "value": "₹300 per liter",
        "difficulty": "Easy",
        "tools": ["Airtight Container", "Jaggery/Sugar", "Water"],
        "description": "A potent, natural, multi-purpose cleaning liquid fermented from citrus peels.",
        "steps": ["Mix 1 part jaggery, 3 parts citrus peels, 10 parts water", "Store in an airtight container", "Loosen cap daily to release gas for 3 months", "Filter the clear liquid and bottle"],
        "scaling": "Sell in refilleries and zero-waste stores."
      },
      {
        "product": "Premium Vermicompost",
        "value": "₹50 - ₹120 per kg",
        "difficulty": "Medium",
        "tools": ["Compost Bin", "Red Wiggler Worms", "Shredded Paper"],
        "description": "Nutrient-dense organic fertilizer produced using specialized worms.",
        "steps": ["Set up bin with bedding (paper, cardboard)", "Add worms and moderate amounts of food scraps", "Maintain moisture levels", "Harvest dark castings after 2-3 months"],
        "scaling": "Supply local urban farmers and home gardeners."
      }
    ]
  }
];

data.push(...newCategories);
fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log('Successfully expanded dataset.');
