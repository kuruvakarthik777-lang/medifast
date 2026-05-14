import fs from 'fs';

const filePath = './src/data/dummyData.js';
let content = fs.readFileSync(filePath, 'utf8');

// Update categories of existing items
content = content.replace(/category: "Pain Relief"/g, 'category: "Fever & Pain Medicines"');
content = content.replace(/category: "Cold & Cough"/g, 'category: "Cold & Cough Medicines"');
content = content.replace(/category: "Digestive"/g, 'category: "Stomach & Digestion"');
content = content.replace(/category: "Diabetes Care"/g, 'category: "Diabetes Medicines"');

// Replace the categories array entirely
const newCategories = `export const categories = [
  "All",
  "Fever & Pain Medicines",
  "Cold & Cough Medicines",
  "Antibiotics",
  "Stomach & Digestion",
  "BP & Heart Medicines",
  "Diabetes Medicines",
  "Mental Health",
  "Skin & External Use",
  "Supplements",
  "Allergy",
  "Medical Devices",
  "Personal Care",
  "First Aid",
];`;

content = content.replace(/export const categories = \[\s*[\s\S]*?\];/, newCategories);

// Add new medicines
const newMedicines = `,
  {
    id: 51,
    name: "Dextromethorphan Syrup 100ml",
    category: "Cold & Cough Medicines",
    price: 85,
    strikePrice: 110,
    image: "/images/syrup.png",
    isEmergency: false,
    rating: 4.5,
    reviews: 4300,
    tenMin: true,
    description: "Cough suppressant for dry and tickly coughs.",
  },
  {
    id: 52,
    name: "Phenylephrine Drops",
    category: "Cold & Cough Medicines",
    price: 65,
    strikePrice: 80,
    image: "/images/syrup.png",
    isEmergency: false,
    rating: 4.3,
    reviews: 2100,
    tenMin: true,
    description: "Nasal decongestant for quick relief from blocked nose.",
  },
  {
    id: 53,
    name: "Ciprofloxacin 500mg",
    category: "Antibiotics",
    price: 130,
    strikePrice: 175,
    image: "/images/pills.png",
    isEmergency: true,
    rating: 4.6,
    reviews: 5800,
    tenMin: false,
    description: "Broad-spectrum antibiotic. Prescription required.",
  },
  {
    id: 54,
    name: "Pantoprazole 40mg",
    category: "Stomach & Digestion",
    price: 110,
    strikePrice: 140,
    image: "/images/pills.png",
    isEmergency: false,
    rating: 4.7,
    reviews: 8900,
    tenMin: true,
    description: "Reduces stomach acid. Used for acid reflux and ulcers.",
  },
  {
    id: 55,
    name: "Amlodipine 5mg",
    category: "BP & Heart Medicines",
    price: 55,
    strikePrice: 75,
    image: "/images/pills.png",
    isEmergency: true,
    rating: 4.8,
    reviews: 12000,
    tenMin: false,
    description: "Used to treat high blood pressure and chest pain.",
  },
  {
    id: 56,
    name: "Losartan 50mg",
    category: "BP & Heart Medicines",
    price: 70,
    strikePrice: 95,
    image: "/images/pills.png",
    isEmergency: true,
    rating: 4.7,
    reviews: 14000,
    tenMin: false,
    description: "Treats high blood pressure and protects kidneys.",
  },
  {
    id: 57,
    name: "Atorvastatin 20mg",
    category: "BP & Heart Medicines",
    price: 125,
    strikePrice: 160,
    image: "/images/pills.png",
    isEmergency: false,
    rating: 4.6,
    reviews: 18000,
    tenMin: false,
    description: "Cholesterol-lowering medication. Reduces risk of heart disease.",
  },
  {
    id: 58,
    name: "Sertraline 50mg",
    category: "Mental Health",
    price: 140,
    strikePrice: 190,
    image: "/images/pills.png",
    isEmergency: false,
    rating: 4.5,
    reviews: 6700,
    tenMin: false,
    description: "SSRI antidepressant. Prescription strictly required.",
  },
  {
    id: 59,
    name: "Alprazolam 0.25mg",
    category: "Mental Health",
    price: 45,
    strikePrice: 65,
    image: "/images/pills.png",
    isEmergency: true,
    rating: 4.6,
    reviews: 8200,
    tenMin: false,
    description: "Used for anxiety and panic disorders. Prescription strictly required.",
  },
  {
    id: 60,
    name: "Clotrimazole Cream",
    category: "Skin & External Use",
    price: 85,
    strikePrice: 115,
    image: "/images/firstaid.png",
    isEmergency: false,
    rating: 4.4,
    reviews: 9300,
    tenMin: true,
    description: "Antifungal cream for skin infections like ringworm.",
  },
  {
    id: 61,
    name: "Hydrocortisone 1%",
    category: "Skin & External Use",
    price: 95,
    strikePrice: 125,
    image: "/images/firstaid.png",
    isEmergency: false,
    rating: 4.7,
    reviews: 5400,
    tenMin: true,
    description: "Mild steroid cream for eczema, dermatitis, and insect bites.",
  }
];`;

content = content.replace(/\n];\s*export const categories/, newMedicines + '\n\nexport const categories');

fs.writeFileSync(filePath, content);
console.log('Successfully updated medicines and categories!');
