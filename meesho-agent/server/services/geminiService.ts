import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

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

export async function analyzeProductImage(imagePath: string): Promise<ProductAnalysis> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Read image file
    const imageData = fs.readFileSync(imagePath);
    const base64Image = imageData.toString('base64');

    const prompt = `Analyze this product image and provide detailed information in JSON format:
    {
      "productType": "specific product type",
      "description": "detailed product description (2-3 sentences)",
      "suggestedTitle": "catchy product title for e-commerce",
      "features": ["feature 1", "feature 2", "feature 3"],
      "estimatedDimensions": {
        "height": "estimated height with unit",
        "width": "estimated width with unit",
        "weight": "estimated weight with unit"
      },
      "color": "primary color",
      "material": "material type",
      "category": "product category"
    }
    
    Provide realistic estimates for dimensions based on the product type. Be specific and detailed.`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Image
        }
      }
    ]);

    const response = await result.response;
    const text = response.text();

    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const analysis = JSON.parse(jsonMatch[0]);
      return analysis;
    }

    // Fallback if JSON parsing fails
    return generateFallbackAnalysis();
  } catch (error) {
    console.error('Gemini API error:', error);
    return generateFallbackAnalysis();
  }
}

export async function generateProductListing(
  analysis: ProductAnalysis,
  marketData: any
): Promise<{
  title: string;
  description: string;
  specifications: Record<string, string>;
}> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Based on this product analysis and market data, generate a professional e-commerce listing:

Product Analysis:
${JSON.stringify(analysis, null, 2)}

Market Data:
Average Price: ₹${marketData.averagePrice}
Top Competitor Titles: ${marketData.topTitles?.join(', ')}

Generate:
1. An SEO-optimized product title (max 100 characters)
2. A compelling product description (3-4 paragraphs)
3. Detailed specifications

Format as JSON:
{
  "title": "product title",
  "description": "detailed description",
  "specifications": {
    "Material": "value",
    "Color": "value",
    "Dimensions": "value",
    "Weight": "value"
  }
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    return generateFallbackListing(analysis);
  } catch (error) {
    console.error('Listing generation error:', error);
    return generateFallbackListing(analysis);
  }
}

function generateFallbackAnalysis(): ProductAnalysis {
  return {
    productType: 'General Product',
    description: 'High-quality product suitable for everyday use. Made with premium materials and excellent craftsmanship.',
    suggestedTitle: 'Premium Quality Product - Best Value',
    features: [
      'High-quality construction',
      'Durable and long-lasting',
      'Excellent value for money',
      'Suitable for daily use'
    ],
    estimatedDimensions: {
      height: '15 cm',
      width: '10 cm',
      weight: '200 grams'
    },
    color: 'Multi-color',
    material: 'Premium Material',
    category: 'General'
  };
}

function generateFallbackListing(analysis: ProductAnalysis) {
  return {
    title: analysis.suggestedTitle,
    description: `${analysis.description}\n\nKey Features:\n${analysis.features.map(f => `• ${f}`).join('\n')}\n\nThis ${analysis.productType} is perfect for those looking for quality and value. Made with ${analysis.material}, it offers durability and style.`,
    specifications: {
      'Material': analysis.material,
      'Color': analysis.color,
      'Height': analysis.estimatedDimensions.height,
      'Width': analysis.estimatedDimensions.width,
      'Weight': analysis.estimatedDimensions.weight,
      'Category': analysis.category
    }
  };
}
