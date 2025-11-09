import express, { Request, Response } from 'express';
import { upload } from '../index';
import { enhanceProductImage, analyzeProductImage } from '../services/geminiService';
import path from 'path';
import fs from 'fs';

export const imageEnhancementRouter = express.Router();

imageEnhancementRouter.post('/', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    const imagePath = req.file.path;
    const imageUrl = `/uploads/${req.file.filename}`;

    console.log(`Processing image: ${imagePath}`);

    // Analyze the image using Gemini Vision
    const analysis = await analyzeProductImage(imagePath);

    // For now, we'll use the original image as the "enhanced" version
    // In a production environment, you would use image processing libraries
    // or AI services to actually enhance the image
    const enhancedImageUrl = imageUrl;

    res.json({
      success: true,
      data: {
        originalImage: imageUrl,
        enhancedImage: enhancedImageUrl,
        analysis,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error: any) {
    console.error('Image enhancement error:', error);
    res.status(500).json({ 
      error: 'Failed to enhance image', 
      message: error.message 
    });
  }
});
