import express, { Request, Response } from 'express';
import { listProductOnMeesho } from '../services/meeshoApiService';

export const meeshoIntegrationRouter = express.Router();

meeshoIntegrationRouter.post('/list-product', async (req: Request, res: Response) => {
  try {
    const { 
      title, 
      description, 
      price, 
      images, 
      specifications,
      brandName,
      category 
    } = req.body;

    if (!title || !description || !price) {
      return res.status(400).json({ 
        error: 'Title, description, and price are required' 
      });
    }

    console.log(`Listing product on Meesho: ${title}`);

    const result = await listProductOnMeesho({
      title,
      description,
      price,
      images,
      specifications,
      brandName,
      category
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    console.error('Meesho integration error:', error);
    res.status(500).json({ 
      error: 'Failed to list product on Meesho', 
      message: error.message 
    });
  }
});

meeshoIntegrationRouter.get('/status/:productId', async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;

    // Mock status check
    res.json({
      success: true,
      data: {
        productId,
        status: 'active',
        views: Math.floor(Math.random() * 1000),
        likes: Math.floor(Math.random() * 100),
        listedAt: new Date().toISOString()
      }
    });
  } catch (error: any) {
    console.error('Status check error:', error);
    res.status(500).json({ 
      error: 'Failed to check product status', 
      message: error.message 
    });
  }
});
