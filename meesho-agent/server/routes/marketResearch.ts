import express, { Request, Response } from 'express';
import { scrapeTopSellers } from '../services/meeshoScraper';

export const marketResearchRouter = express.Router();

marketResearchRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { category, productName } = req.body;

    if (!category || !productName) {
      return res.status(400).json({ 
        error: 'Category and product name are required' 
      });
    }

    console.log(`Starting market research for: ${category} - ${productName}`);

    const topSellers = await scrapeTopSellers(category, productName);

    res.json({
      success: true,
      data: {
        category,
        productName,
        topSellers,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error: any) {
    console.error('Market research error:', error);
    res.status(500).json({ 
      error: 'Failed to perform market research', 
      message: error.message 
    });
  }
});
