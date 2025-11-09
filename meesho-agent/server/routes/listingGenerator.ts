import express, { Request, Response } from 'express';
import { generateProductListing } from '../services/geminiService';

export const listingGeneratorRouter = express.Router();

listingGeneratorRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { analysis, marketData } = req.body;

    if (!analysis) {
      return res.status(400).json({ error: 'Product analysis is required' });
    }

    console.log('Generating product listing...');

    const listing = await generateProductListing(analysis, marketData || {});

    res.json({
      success: true,
      data: {
        listing,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error: any) {
    console.error('Listing generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate listing', 
      message: error.message 
    });
  }
});
