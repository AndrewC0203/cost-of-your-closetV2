// Calculation utilities for environmental and labor impacts

export function calculateImpacts(selectedGarments) {
  const totalWater = selectedGarments.reduce((sum, g) => sum + g.water, 0);
  const totalMicroplastics = selectedGarments.reduce((sum, g) => sum + g.microplastics, 0);
  const hasSynthetics = selectedGarments.some(g => g.microplastics > 0);

  return {
    totalWater,
    totalMicroplastics,
    hasSynthetics,
    byCountry: groupByCountry(selectedGarments),
    comparisons: {
      bathtubs: Math.round(totalWater / 40), // 40 gallons per bath
      drinkingYears: (totalWater / (0.5 * 365)).toFixed(1), // 0.5 gal/day
      bottles: Math.round(totalWater / 0.13) // 16.9 oz bottles
    },
    breakdown: selectedGarments.map(g => ({
      name: g.name,
      water: g.water,
      microplastics: g.microplastics
    }))
  };
}

function groupByCountry(garments) {
  const grouped = {};

  garments.forEach(g => {
    // Only include countries with living wage data
    if (g.livingWage === null) {
      return;
    }

    if (!grouped[g.country]) {
      grouped[g.country] = {
        garments: [],
        totalHours: 0,
        totalEarned: 0,
        wage: g.wage,
        minimumWage: g.minimumWage,
        livingWage: g.livingWage
      };
    }

    grouped[g.country].garments.push(g.name);
    grouped[g.country].totalHours += g.hoursToMake;
    grouped[g.country].totalEarned += (g.hoursToMake * g.wage);
  });

  return grouped;
}

// Calculate living wage gap percentage
export function calculateLivingWageGap(actualWage, livingWage) {
  return Math.round((actualWage / livingWage) * 100);
}
