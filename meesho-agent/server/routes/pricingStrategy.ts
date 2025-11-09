import express, { Request, Response } from 'express';
import { calculateOptimalPricing } from '../services/pricingService';

export const pricingStrategyRouter = express.Router();

pricingStrategyRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { purchaseCost, marketData, category } = req.body;

    if (!purchaseCost) {
      return res.status(400).json({ error: 'Purchase cost is required' });
    }

    console.log(`Calculating pricing strategy for cost: ₹${purchaseCost}`);

    const pricingStrategy = calculateOptimalPricing(
      parseFloat(purchaseCost),
      marketData,
      category
    );

    res.json({
      success: true,
      data: pricingStrategy
    });
  } catch (error: any) {
    console.error('Pricing strategy error:', error);
    res.status(500).json({ 
      error: 'Failed to calculate pricing strategy', 
      message: error.message 
    });
  }
});
