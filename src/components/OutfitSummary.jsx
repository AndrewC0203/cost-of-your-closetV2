function OutfitSummary({ selectedGarments, onCalculate, canCalculate }) {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">👕</span>
        <h3 className="text-xl font-bold text-dark-charcoal">What You Picked</h3>
      </div>

      {selectedGarments.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-5xl mb-4 opacity-20">👔</div>
          <p className="text-warm-gray text-sm">
            Click on some clothes to get started
          </p>
        </div>
      ) : (
        <>
          {/* Selected items list */}
          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
            {selectedGarments.map((garment, index) => (
              <div
                key={garment.id}
                className="flex items-center gap-3 p-3 bg-cream/50 rounded-lg animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s`, opacity: 0 }}
              >
                <span className="text-2xl">{garment.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-dark-charcoal truncate">
                    {garment.name}
                  </div>
                  <div className="text-xs text-warm-gray capitalize">
                    {garment.material}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Item count */}
          <div className="mb-4 pb-4 border-b border-gray-200">
            <span className="text-sm text-warm-gray">
              {selectedGarments.length === 1 ? '1 item' : `${selectedGarments.length} items`}
            </span>
          </div>

          {/* Calculate button */}
          <button
            onClick={onCalculate}
            disabled={!canCalculate}
            className={`w-full py-3 px-6 rounded-lg font-medium transition ${
              canCalculate
                ? "bg-sage-green text-white hover:bg-earth-brown"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {canCalculate ? "See the Impact" : "Pick something first"}
          </button>
        </>
      )}
    </div>
  );
}

export default OutfitSummary;
