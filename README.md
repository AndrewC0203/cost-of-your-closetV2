# The Cost of Your Closet

An interactive web experience that reveals the hidden environmental and social costs of clothing through personalized outfit selection.

## Project Status - Day 1 Complete

**Completed:**
- React + Vite project setup
- Tailwind CSS configured with custom color palette
- GSAP and Framer Motion animation libraries installed
- Complete project file structure created
- Comprehensive garment dataset with 19+ items across 4 categories
- All impact calculation utilities implemented
- Basic App.jsx with state management and routing
- All component placeholders created and connected

**Running:**
Development server is live at http://localhost:5173/

## Quick Start

```bash
npm install
npm run dev
```

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling with custom fashion climate palette
- **GSAP** - Animation library (installed, ready for Day 3-5)
- **Framer Motion** - React animation library (alternative option)

## Project Structure

```
src/
├── components/          # React components
│   ├── Landing.jsx
│   ├── GarmentSelector.jsx
│   ├── OutfitSummary.jsx
│   ├── ImpactReveal.jsx
│   ├── WaterImpact.jsx
│   ├── MicroplasticImpact.jsx
│   ├── LaborImpact.jsx
│   ├── ActionSteps.jsx
│   └── SourcesFooter.jsx
├── utils/
│   ├── calculations.js  # Impact calculation logic
│   └── animations.js    # Animation utilities (to be built)
├── data/
│   └── garments.js      # Complete garment dataset
├── App.jsx              # Main app with state management
└── index.css            # Tailwind + custom animations
```

## Data Sources

- Water Footprint Network (waterfootprint.org)
- Clean Clothes Campaign (cleanclothes.org)
- Browne et al. (2011) on microplastic pollution

## Next Steps (Days 2-7)

- Day 2: Build Landing page and GarmentSelector UI
- Day 3: Implement water impact animation
- Day 4: Create microplastic particle animation
- Day 5: Design labor impact visualization
- Day 6: Polish and add action steps
- Day 7: Final testing and deployment
