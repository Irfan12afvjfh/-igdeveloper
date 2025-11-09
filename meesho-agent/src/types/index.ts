export interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  data?: any;
  imageUrl?: string;
}

export interface SellerData {
  rank: number;
  productName: string;
  price: number;
  rating: number;
  reviews: number;
  seller: string;
  url: string;
}

export interface ProductAnalysis {
  productType: string;
  description: string;
  suggestedTitle: string;
  features: string[];
  estimatedDimensions: {
    height: string;
    width: string;
    weight: string;
  };
  color: string;
  material: string;
  category: string;
}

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

export interface ProductListing {
  title: string;
  description: string;
  specifications: Record<string, string>;
}

export interface WorkflowState {
  step: 'initial' | 'market-research' | 'image-upload' | 'listing-generation' | 'pricing' | 'approval' | 'completed';
  category?: string;
  productName?: string;
  marketData?: {
    topSellers: SellerData[];
    averagePrice: number;
  };
  imageUrl?: string;
  analysis?: ProductAnalysis;
  listing?: ProductListing;
  pricing?: PricingStrategy;
  purchaseCost?: number;
  brandName?: string;
}
