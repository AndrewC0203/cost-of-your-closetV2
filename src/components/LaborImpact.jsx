function LaborImpact({ impacts }) {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-dark-charcoal mb-2">
            The Labor Cost of Your Clothes
          </h2>
          <p className="text-base text-warm-gray">
            What workers actually get paid versus the minimum living wage according to the <em>Global Living Wage Coalition</em>
          </p>
        </div>

        {/* Country cards */}
        <div className="space-y-6">
          {Object.entries(impacts.byCountry).map(([country, data], index) => {
            const wageGapPercent = Math.round((data.wage / data.livingWage) * 100);

            return (
              <div
                key={country}
                className="bg-white border-2 border-gray-300 p-6 rounded"
              >
                {/* Country header */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-dark-charcoal">
                    {country}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {data.garments.join(", ")}
                  </p>
                </div>

                {/* Wage info */}
                <div className="bg-gray-50 p-4 mb-4">
                  <div className="mb-3">
                    <span className="text-sm text-gray-600">Total hours: </span>
                    <span className="font-semibold">{data.totalHours.toFixed(1)} hours</span>
                  </div>
                  <div className="mb-3">
                    <span className="text-sm text-gray-600">Worker earned: </span>
                    <span className="font-semibold">${data.totalEarned.toFixed(2)}</span>
                    <span className="text-xs text-gray-500"> (${data.wage.toFixed(2)}/hr)</span>
                  </div>
                  <div className="mb-3">
                    <span className="text-sm text-gray-600">Minimum wage: </span>
                    <span className="font-semibold">${data.minimumWage.toFixed(2)}/hr</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Living wage: </span>
                    <span className="font-semibold">${data.livingWage.toFixed(2)}/hr</span>
                  </div>
                </div>

                {/* Simple bar */}
                <div>
                  <p className="text-sm mb-2">
                    Worker gets <strong>{wageGapPercent}%</strong> of living wage
                  </p>
                  <div className="w-full bg-gray-200 h-6">
                    <div
                      className="bg-orange-400 h-6 flex items-center px-2"
                      style={{ width: `${Math.min(wageGapPercent, 100)}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{wageGapPercent}%</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Gap: ${(data.livingWage * data.totalHours - data.totalEarned).toFixed(2)} less than living wage
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-8 p-4 bg-gray-100 border border-gray-300">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> These statistics are collected using the <em>Global Living Wage Coalition</em> and the <em>World Population Review</em> minimum wage
            by country, and then calculates the living wage per hour using a 40 hour work week and calculates the percent of the living wage earned.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LaborImpact;