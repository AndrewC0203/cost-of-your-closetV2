function MicroplasticImpact({ impacts }) {
  const syntheticItems = impacts.breakdown.filter(item => item.microplastics > 0);

  return (
    <div className="section-microplastic py-20 px-4 relative overflow-hidden">
      {/* Decorative particles */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-ocean-teal rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `pulse-soft ${2 + Math.random() * 2}s infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="text-6xl mb-4">🌊</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-dark-charcoal mb-4">
            Microplastic Pollution
          </h2>
          <p className="text-lg text-warm-gray max-w-2xl mx-auto">
            Microplastics are invisible but have a devastating impact on our oceans. Microplastics have a lasting impact on our environment, especially aquatic life.
          </p>
        </div>

        {/* Main stat card */}
        <div className="card-impact text-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
          <div className="impact-number text-7xl md:text-8xl font-extrabold text-ocean-teal mb-4">
            {impacts.totalMicroplastics.toLocaleString()}
          </div>
          <div className="text-2xl md:text-3xl font-semibold text-dark-charcoal mb-4">
          </div>
          <p className="text-lg text-warm-gray">
            Released per wash from your synthetic items
          </p>

          {/* Visual representation */}
          <div className="mt-8 p-6 bg-ocean-teal/10 rounded-xl">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="text-4xl">🧺</span>
              <span className="text-2xl">→</span>
              <span className="text-4xl">🌊</span>
              <span className="text-2xl">→</span>
              <span className="text-4xl">🐟</span>
            </div>
            <p className="text-sm text-warm-gray">
              Washing machine → Wastewater → Ocean → Marine life → Food chain
            </p>
          </div>
        </div>

        {/* Items breakdown */}
        {syntheticItems.length > 0 && (
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
            <h3 className="text-2xl font-bold text-center mb-6">
              Synthetic Items in Your Outfit
            </h3>
            <div className="grid gap-4">
              {syntheticItems.map((item, index) => (
                <div
                  key={item.name}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 flex items-center justify-between"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div>
                    <div className="font-bold text-dark-charcoal mb-1">{item.name}</div>
                    <div className="text-sm text-warm-gray">
                      Synthetic material sheds microplastics
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-ocean-teal">
                      {item.microplastics.toLocaleString()}
                    </div>
                    <div className="text-xs text-warm-gray">fibers/wash</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Impact explanation */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="card p-6">
            <div className="text-3xl mb-3">⚠️</div>
            <h4 className="font-bold text-lg mb-2">The Problem</h4>
            <p className="text-sm text-warm-gray">
              Microplastics from synthetic clothing enter waterways, accumulate in oceans,
              and are consumed by marine life, entering the food chain.
            </p>
          </div>
          <div className="card p-6">
            <div className="text-3xl mb-3">💡</div>
            <h4 className="font-bold text-lg mb-2">What You Can Do</h4>
            <p className="text-sm text-warm-gray">
              Use a microfiber-catching wash bag, wash synthetic clothes less frequently,
              and choose natural fibers when possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MicroplasticImpact;