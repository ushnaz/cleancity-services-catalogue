
const fs = require("fs");

const wasteItems = [
  {
    id: 1,
    name: "Plastic Water Bottle",
    category: "Plastic",
    preparationNote: "Rinse, remove the cap, and crush the bottle.",
    collectionDay: "Monday"
  },
  {
    id: 2,
    name: "Cardboard Boxes",
    category: "Paper",
    preparationNote: "Flatten boxes and keep them dry.",
    collectionDay: "Tuesday"
  },
  {
    id: 3,
    name: "Glass Jam Jar",
    category: "Glass",
    preparationNote: "Empty and rinse the jar carefully.",
    collectionDay: "Wednesday"
  },
  {
    id: 4,
    name: "Aluminium Cans",
    category: "Metal",
    preparationNote: "Empty and rinse all cans.",
    collectionDay: "Thursday"
  },
  {
    id: 5,
    name: "Fruit Peels",
    category: "Organic",
    preparationNote: "Place peels in a covered compost container.",
    collectionDay: "Friday"
  },
  {
    id: 6,
    name: "Old Newspapers",
    category: "Paper",
    preparationNote: "Bundle newspapers and keep them dry.",
    collectionDay: "Monday"
  },
  {
    id: 7,
    name: "Plastic Food Containers",
    category: "Plastic",
    preparationNote: "Wash containers and remove food residue.",
    collectionDay: "Tuesday"
  },
  {
    id: 8,
    name: "Broken Glass Bottle",
    category: "Glass",
    preparationNote: "Wrap securely and label as broken glass.",
    collectionDay: "Wednesday"
  },
  {
    id: 9,
    name: "Steel Food Cans",
    category: "Metal",
    preparationNote: "Empty, rinse, and dry the cans.",
    collectionDay: "Thursday"
  },
  {
    id: 10,
    name: "Vegetable Scraps",
    category: "Organic",
    preparationNote: "Collect separately for composting.",
    collectionDay: "Friday"
  },
  {
    id: 11,
    name: "Old Magazines",
    category: "Paper",
    preparationNote: "Keep magazines clean and dry.",
    collectionDay: "Monday"
  },
  {
    id: 12,
    name: "Plastic Shopping Bags",
    category: "Plastic",
    preparationNote: "Clean and bundle reusable bags.",
    collectionDay: "Tuesday"
  },
  {
    id: 13,
    name: "Glass Sauce Bottles",
    category: "Glass",
    preparationNote: "Empty and rinse before collection.",
    collectionDay: "Wednesday"
  },
  {
    id: 14,
    name: "Copper Wire",
    category: "Metal",
    preparationNote: "Coil safely and keep separate.",
    collectionDay: "Thursday"
  },
  {
    id: 15,
    name: "Dry Leaves",
    category: "Organic",
    preparationNote: "Place leaves in a compostable bag.",
    collectionDay: "Friday"
  },
  {
    id: 16,
    name: "Old Mobile Phone",
    category: "Electronic",
    preparationNote: "Keep in a separate e-waste container.",
    collectionDay: "Saturday"
  },
  {
    id: 17,
    name: "Used Batteries",
    category: "Electronic",
    preparationNote: "Tape battery terminals and keep dry.",
    collectionDay: "Saturday"
  },
  {
    id: 18,
    name: "Ceramic Pieces",
    category: "General Waste",
    preparationNote: "Wrap sharp pieces securely.",
    collectionDay: "Sunday"
  },
  {
    id: 19,
    name: "Old Light Bulbs",
    category: "Electronic",
    preparationNote: "Keep separate and handle carefully.",
    collectionDay: "Saturday"
  },
  {
    id: 20,
    name: "Food Packaging",
    category: "General Waste",
    preparationNote: "Empty packaging and dispose of safely.",
    collectionDay: "Sunday"
  }
];

fs.writeFileSync(
  "data/waste-items.json",
  JSON.stringify(wasteItems, null, 2)
);

console.log("Successfully generated 20 waste items!");
