const fs = require('fs');

const dataFilePath = './src/data/dummyData.js';
let content = fs.readFileSync(dataFilePath, 'utf-8');

// A function to update the image line if the previous lines contain a specific category
const lines = content.split('\n');

let currentCategory = '';

for (let i = 0; i < lines.length; i++) {
  const catMatch = lines[i].match(/category:\s*"([^"]+)"/);
  if (catMatch) {
    currentCategory = catMatch[1];
  }

  const imgMatch = lines[i].match(/image:\s*"([^"]+)"/);
  if (imgMatch) {
    let newImage = '/images/pills.png'; // default
    
    if (['Pain Relief', 'Allergy', 'Digestive', 'Diabetes Care', 'Women\'s Health', 'Women Health'].includes(currentCategory)) {
      newImage = '/images/painkiller_box.png';
    } else if (['Cold & Cough', 'Baby Care', 'Children Medicines'].includes(currentCategory)) {
      newImage = '/images/cough_syrup_bottle.png';
    } else if (['Supplements', 'Vitamins & Supplements'].includes(currentCategory)) {
      newImage = '/images/vitamin_gummies.png';
    } else if (['First Aid', 'First Aid Items', 'Personal Care', 'Infection & Antifungal', 'Dental & Mouth Care'].includes(currentCategory)) {
      newImage = '/images/antiseptic_cream.png';
    } else if (['Medical Devices', 'Asthma & Breathing', 'Emergency Medicines'].includes(currentCategory)) {
      newImage = '/images/inhaler_pump.png';
    }

    lines[i] = lines[i].replace(imgMatch[1], newImage);
  }
}

fs.writeFileSync(dataFilePath, lines.join('\n'));
console.log('Successfully updated images in dummyData.js!');
