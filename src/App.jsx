import { useState, useRef } from 'react';
import Landing from './components/Landing';
import GarmentSelector from './components/GarmentSelector';
import ImpactReveal from './components/ImpactReveal';
import ActionSteps from './components/ActionSteps';
import SourcesFooter from './components/SourcesFooter';
import { calculateImpacts } from './utils/calculations';

function App() {
  const [selectedGarments, setSelectedGarments] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [impacts, setImpacts] = useState(null);
  const [showLanding, setShowLanding] = useState(true);

  const resultsRef = useRef(null);

  const handleStartSelection = () => {
    setShowLanding(false);
  };

  const handleGarmentToggle = (garment) => {
    setSelectedGarments(prev => {
      const exists = prev.find(g => g.id === garment.id);
      if (exists) {
        return prev.filter(g => g.id !== garment.id);
      } else {
        return [...prev, garment];
      }
    });
  };

  const handleCalculateImpact = () => {
    const calculatedImpacts = calculateImpacts(selectedGarments);
    setImpacts(calculatedImpacts);
    setShowResults(true);

    // Smooth scroll to results after a brief delay
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setSelectedGarments([]);
    setShowResults(false);
    setImpacts(null);
    setShowLanding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cream">
      {showLanding && (
        <Landing onStart={handleStartSelection} />
      )}

      {!showLanding && (
        <>
          <GarmentSelector
            selectedGarments={selectedGarments}
            onGarmentToggle={handleGarmentToggle}
            onCalculate={handleCalculateImpact}
            canCalculate={selectedGarments.length >= 1}
          />

          {showResults && impacts && (
            <div ref={resultsRef}>
              <ImpactReveal impacts={impacts} selectedGarments={selectedGarments} />
              <ActionSteps />
              <div className="text-center py-12">
                <button
                  onClick={handleReset}
                  className="px-8 py-3 bg-sage-green text-white rounded-lg hover:bg-earth-brown transition-colors"
                >
                  Try Another Outfit
                </button>
              </div>
            </div>
          )}
        </>
      )}

      <SourcesFooter />
    </div>
  );
}

export default App;
