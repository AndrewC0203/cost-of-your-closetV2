import { garmentData } from "../data/garments";
import OutfitSummary from "./OutfitSummary";

function GarmentSelector({ selectedGarments, onGarmentToggle, onCalculate, canCalculate }) {
  const categories = [
    { key: "tops", title: "Tops", items: garmentData.tops, emoji: "👕" },
    { key: "bottoms", title: "Bottoms", items: garmentData.bottoms, emoji: "👖" },
    { key: "footwear", title: "Footwear", items: garmentData.footwear, emoji: "👟" },
    { key: "outerwear", title: "Outerwear (Optional)", items: garmentData.outerwear, emoji: "🧥" }
  ];

  const isSelected = (garmentId) => {
    return selectedGarments.some(g => g.id === garmentId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-in-up">
        <h2 className="text-4xl md:text-5xl font-extrabold text-dark-charcoal mb-4">
          What are you wearing?
        </h2>
        <p className="text-lg text-warm-gray max-w-2xl mx-auto">
          Pick a few items from your closet
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Garment Categories */}
        <div className="lg:col-span-2 space-y-12">
          {categories.map((category, categoryIndex) => (
            <div
              key={category.key}
              className="animate-fade-in-up"
              style={{ animationDelay: `${categoryIndex * 0.1}s`, opacity: 0 }}
            >
              {/* Category Header */}
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-dark-charcoal">
                  {category.title}
                </h3>
              </div>

              {/* Garment Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {category.items.map(garment => (
                  <button
                    key={garment.id}
                    onClick={() => onGarmentToggle(garment)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isSelected(garment.id)
                        ? "border-sage-green bg-sage-green/10"
                        : "border-gray-200 bg-white hover:border-sage-green/50"
                    }`}
                  >
                    <div className="text-4xl mb-2">{garment.icon}</div>
                    <div className="text-sm text-dark-charcoal">
                      {garment.name}
                    </div>
                    {isSelected(garment.id) && (
                      <div className="text-sage-green text-xs mt-1">
                        ✓
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Outfit Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <OutfitSummary
              selectedGarments={selectedGarments}
              onCalculate={onCalculate}
              canCalculate={canCalculate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default GarmentSelector;
