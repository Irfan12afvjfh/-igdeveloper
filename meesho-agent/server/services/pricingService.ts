export interface PricingStrategy {
  purchaseCost: number;
  suggestedPrice: number;
  minPrice: number;
  maxPrice: number;
  margin: number;
  marginPercentage: number;
  marketAverage: number;
  competitivePosition: string;
  reasoning: string[];
  recommendations: string[];
}

export function calculateOptimalPricing(
  purchaseCost: number,
  marketData: any,
  category?: string
): PricingStrategy {
  // Calculate market average from top sellers
  const marketPrices = marketData?.topSellers?.map((s: any) => s.price) || [];
  const marketAverage = marketPrices.length > 0
    ? marketPrices.reduce((a: number, b: number) => a + b, 0) / marketPrices.length
    : purchaseCost * 2;

  // Calculate pricing with 50-100% margin
  const minMargin = 0.5; // 50%
  const maxMargin = 1.0; // 100%

  const minPrice = purchaseCost * (1 + minMargin);
  const maxPrice = purchaseCost * (1 + maxMargin);

  // Determine optimal price based on market average
  let suggestedPrice: number;
  let margin: number;
  let competitivePosition: string;
  const reasoning: string[] = [];
  const recommendations: string[] = [];

  // Strategy: Price competitively while maintaining healthy margin
  if (marketAverage < minPrice) {
    // Market is too low, price at minimum margin
    suggestedPrice = minPrice;
    competitivePosition = 'Premium';
    reasoning.push('Market average is below minimum profitable price');
    reasoning.push('Positioning as premium product to maintain margin');
    recommendations.push('Consider highlighting premium features to justify higher price');
    recommendations.push('Target quality-conscious customers');
  } else if (marketAverage > maxPrice) {
    // Market allows for maximum margin
    suggestedPrice = maxPrice;
    competitivePosition = 'Competitive';
    reasoning.push('Market average supports maximum margin pricing');
    reasoning.push('Strong profit potential while remaining competitive');
    recommendations.push('Excellent opportunity for high margins');
    recommendations.push('Monitor competitor pricing regularly');
  } else {
    // Price slightly below market average for competitive advantage
    suggestedPrice = Math.round(marketAverage * 0.95);
    competitivePosition = 'Value Leader';
    reasoning.push('Pricing 5% below market average for competitive edge');
    reasoning.push('Balances profitability with market competitiveness');
    recommendations.push('Emphasize value proposition in listing');
    recommendations.push('Can increase price gradually based on demand');
  }

  // Ensure suggested price is within margin range
  suggestedPrice = Math.max(minPrice, Math.min(maxPrice, suggestedPrice));
  suggestedPrice = Math.round(suggestedPrice);

  margin = suggestedPrice - purchaseCost;
  const marginPercentage = (margin / purchaseCost) * 100;

  // Add category-specific recommendations
  if (category) {
    recommendations.push(`Consider seasonal trends for ${category} category`);
  }

  // Add general recommendations
  if (marginPercentage > 75) {
    recommendations.push('High margin allows for promotional discounts');
    recommendations.push('Consider offering bundle deals');
  } else if (marginPercentage < 60) {
    recommendations.push('Monitor costs to maintain profitability');
    recommendations.push('Focus on volume sales');
  }

  reasoning.push(`Final margin: ${marginPercentage.toFixed(1)}% (₹${margin})`);
  reasoning.push(`Market position: ${competitivePosition}`);

  return {
    purchaseCost,
    suggestedPrice,
    minPrice: Math.round(minPrice),
    maxPrice: Math.round(maxPrice),
    margin,
    marginPercentage: parseFloat(marginPercentage.toFixed(1)),
    marketAverage: Math.round(marketAverage),
    competitivePosition,
    reasoning,
    recommendations
  };
}
