// Comprehensive garment data with environmental and labor impacts
// Data sources:
// - Water Footprint Network (waterfootprint.org)
// - Clean Clothes Campaign (cleanclothes.org)
// - Browne et al. (2011) on microplastic pollution

export const garmentData = {
  tops: [
    {
      id: 'cotton-tshirt',
      name: 'Cotton T-Shirt',
      category: 'tops',
      water: 700,
      microplastics: 0,
      material: 'cotton',
      hoursToMake: 2.5,
      country: 'Bangladesh',
      wage: 0.33,
      minimumWage: 0.54,
      livingWage: 1.18,
      icon: '👕'
    },
    {
      id: 'polyester-hoodie',
      name: 'Polyester Hoodie',
      category: 'tops',
      water: 400,
      microplastics: 700000,
      material: 'polyester',
      hoursToMake: 5,
      country: 'Vietnam',
      wage: 0.47,
      minimumWage: 0.68,
      livingWage: 5.67,
      icon: '🧥'
    },
    {
      id: 'button-shirt',
      name: 'Button-Up Shirt',
      category: 'tops',
      water: 900,
      microplastics: 0,
      material: 'cotton',
      hoursToMake: 4,
      country: 'Bangladesh',
      wage: 0.33,
      minimumWage: 0.54,
      livingWage: 1.18,
      icon: '👔'
    }
  ],

  bottoms: [
    {
      id: 'jeans',
      name: 'Jeans',
      category: 'bottoms',
      water: 1800,
      microplastics: 0,
      material: 'cotton',
      hoursToMake: 8,
      country: 'Bangladesh',
      wage: 0.33,
      minimumWage: 0.54,
      livingWage: 1.18,
      icon: '👖'
    },
    {
      id: 'cotton-pants',
      name: 'Cotton Pants',
      category: 'bottoms',
      water: 1000,
      microplastics: 0,
      material: 'cotton',
      hoursToMake: 6,
      country: 'India',
      wage: 0.28,
      minimumWage: 0.51,
      livingWage: 1.13,
      icon: '👖'
    }
  ],

  footwear: [
    {
      id: 'sneakers',
      name: 'Sneakers',
      category: 'footwear',
      water: 2100,
      microplastics: 500000,
      material: 'synthetic',
      hoursToMake: 10,
      country: 'Vietnam',
      wage: 0.47,
      minimumWage: 0.68,
      livingWage: 5.67,
      icon: '👟'
    },
    {
      id: 'sandals',
      name: 'Sandals',
      category: 'footwear',
      water: 800,
      microplastics: 200000,
      material: 'synthetic',
      hoursToMake: 4,
      country: 'India',
      wage: 0.28,
      minimumWage: 0.51,
      livingWage: 1.13,
      icon: '👡'
    }
  ],

  outerwear: [
    {
      id: 'denim-jacket',
      name: 'Denim Jacket',
      category: 'outerwear',
      water: 2000,
      microplastics: 0,
      material: 'cotton',
      hoursToMake: 10,
      country: 'Bangladesh',
      wage: 0.33,
      minimumWage: 0.54,
      livingWage: 1.18,
      icon: '🧥'
    },
    {
      id: 'windbreaker',
      name: 'Windbreaker',
      category: 'outerwear',
      water: 350,
      microplastics: 600000,
      material: 'polyester',
      hoursToMake: 5,
      country: 'Vietnam',
      wage: 0.47,
      minimumWage: 0.68,
      livingWage: 5.67,
      icon: '🧥'
    }
  ]
};

// Helper function to get all garments as flat array
export const getAllGarments = () => {
  return [
    ...garmentData.tops,
    ...garmentData.bottoms,
    ...garmentData.footwear,
    ...garmentData.outerwear
  ];
};

// Helper function to get garments by category
export const getGarmentsByCategory = (category) => {
  return garmentData[category] || [];
};
