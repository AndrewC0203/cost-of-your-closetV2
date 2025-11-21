function WaterImpact({ impacts }) {
  return (
    <div className="section-water py-20 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 text-6xl">💧</div>
        <div className="absolute top-32 right-20 text-4xl">💧</div>
        <div className="absolute bottom-20 left-1/4 text-5xl">💧</div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="text-6xl mb-4">💧</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark-charcoal mb-4">
            Water Footprint
          </h2>
          <p className="text-lg text-warm-gray max-w-2xl mx-auto">
            The hidden cost of textile production
          </p>
        </div>

        {/* Main stat card */}
        <div className="card-impact text-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          <div className="impact-number text-7xl md:text-8xl font-extrabold text-water-blue mb-4">
            {impacts.totalWater.toLocaleString()}
          </div>
          <div className="text-2xl md:text-3xl font-semibold text-dark-charcoal mb-6">
            gallons of water
          </div>

          {/* Comparisons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="p-4 bg-water-blue/5 rounded-xl">
              <div className="text-3xl mb-2">🛁</div>
              <div className="text-3xl font-bold text-water-blue">
                {impacts.comparisons.bathtubs}
              </div>
              <div className="text-sm text-warm-gray mt-1">Bathtubs</div>
            </div>
            <div className="p-4 bg-water-blue/5 rounded-xl">
              <div className="text-3xl mb-2">🚰</div>
              <div className="text-3xl font-bold text-water-blue">
                {impacts.comparisons.drinkingYears}
              </div>
              <div className="text-sm text-warm-gray mt-1">Years of drinking water</div>
            </div>
            <div className="p-4 bg-water-blue/5 rounded-xl">
              <div className="text-3xl mb-2">💧</div>
              <div className="text-3xl font-bold text-water-blue">
                {impacts.comparisons.bottles.toLocaleString()}
              </div>
              <div className="text-sm text-warm-gray mt-1">Water bottles</div>
            </div>
          </div>
        </div>

        {/* Breakdown by item */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
          <h3 className="text-2xl font-bold text-center mb-6">Water Usage by Item</h3>
          <div className="grid gap-4">
            {impacts.breakdown.map((item, index) => (
              <div
                key={item.name}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between"
                style={{ animationDelay: `${0.5 + index * 0.1}s` }}
              >
                <span className="font-semibold text-dark-charcoal">{item.name}</span>
                <div className="flex items-center gap-4">
                  <div className="w-48 bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-water-blue h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(item.water / impacts.totalWater) * 100}%` }}
                    ></div>
                  </div>
                  <span className="font-bold text-water-blue min-w-[100px] text-right">
                    {item.water.toLocaleString()} gal
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Context */}
        <div className="mt-12 text-center">
          <p className="text-warm-gray italic max-w-2xl mx-auto">
            As we can see production of clothes and garments is very water intensive, requiring thousands of gallons of water throughout the production process
            These numbers were calculated using estimates from cloth weights and the amount of water used to produce the materials that make up clothes, such as cotton and polyester.
            Additionally, 10-20% of water was used to try clothes and finish them.
          </p>
        </div>
      </div>
    </div>
  );
}

export default WaterImpact;