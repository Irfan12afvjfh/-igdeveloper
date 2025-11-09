import { PricingStrategy } from '../types';

interface PricingReportProps {
  pricing: PricingStrategy;
}

export default function PricingReport({ pricing }: PricingReportProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">💰 Pricing Strategy Report</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Purchase Cost</p>
          <p className="text-2xl font-bold text-blue-600">₹{pricing.purchaseCost}</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Suggested Price</p>
          <p className="text-2xl font-bold text-green-600">₹{pricing.suggestedPrice}</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Profit Margin</p>
          <p className="text-2xl font-bold text-purple-600">{pricing.marginPercentage}%</p>
          <p className="text-sm text-gray-600">₹{pricing.margin}</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Market Average</p>
          <p className="text-2xl font-bold text-orange-600">₹{pricing.marketAverage}</p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600">Price Range</span>
          <span className="text-sm font-medium text-gray-600">
            ₹{pricing.minPrice} - ₹{pricing.maxPrice}
          </span>
        </div>
        <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="absolute h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
            style={{
              left: '0%',
              width: `${((pricing.suggestedPrice - pricing.minPrice) / (pricing.maxPrice - pricing.minPrice)) * 100}%`
            }}
          />
          <div
            className="absolute h-full w-1 bg-purple-600"
            style={{
              left: `${((pricing.marketAverage - pricing.minPrice) / (pricing.maxPrice - pricing.minPrice)) * 100}%`
            }}
          />
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-500">Min (50% margin)</span>
          <span className="text-xs text-purple-600 font-medium">Market Avg</span>
          <span className="text-xs text-gray-500">Max (100% margin)</span>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 mb-6">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-2xl">🎯</span>
          <h3 className="text-lg font-semibold text-gray-800">Competitive Position</h3>
        </div>
        <p className="text-xl font-bold text-purple-600">{pricing.competitivePosition}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
            <span className="mr-2">💡</span>
            Reasoning
          </h3>
          <ul className="space-y-2">
            {pricing.reasoning.map((reason, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span className="text-gray-700">{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
            <span className="mr-2">📋</span>
            Recommendations
          </h3>
          <ul className="space-y-2">
            {pricing.recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span className="text-gray-700">{recommendation}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
