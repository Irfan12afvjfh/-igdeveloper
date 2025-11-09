import { useState, useRef, useEffect } from 'react';
import { Message, WorkflowState } from '../types';
import MessageBubble from './MessageBubble';
import InputArea from './InputArea';
import MarketResearchDisplay from './MarketResearchDisplay';
import PricingReport from './PricingReport';
import { api } from '../services/api';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: '👋 Welcome to Meesho Product Listing Agent! I\'ll help you list your products professionally.\n\nLet\'s start! Please tell me:\n1. Product category (e.g., Fashion, Electronics, Home & Kitchen)\n2. Product name',
      timestamp: new Date()
    }
  ]);
  const [workflow, setWorkflow] = useState<WorkflowState>({ step: 'initial' });
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (content: string, type: 'user' | 'bot', data?: any, imageUrl?: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      data,
      imageUrl
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleMarketResearch = async (category: string, productName: string) => {
    setIsLoading(true);
    try {
      const result = await api.marketResearch(category, productName);
      
      const topSellers = result.data.topSellers;
      const averagePrice = topSellers.reduce((sum: number, s: any) => sum + s.price, 0) / topSellers.length;

      setWorkflow({
        ...workflow,
        step: 'image-upload',
        category,
        productName,
        marketData: {
          topSellers,
          averagePrice
        }
      });

      addMessage(
        `✅ Market research completed! Found ${topSellers.length} top sellers.\n\nAverage market price: ₹${Math.round(averagePrice)}\n\nNext step: Please upload product images (you can upload rough/basic images, I'll enhance them for you!)`,
        'bot',
        { topSellers, averagePrice }
      );
    } catch (error: any) {
      addMessage(`❌ Error: ${error.message}. Please try again.`, 'bot');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    setIsLoading(true);
    try {
      const result = await api.enhanceImage(file);
      
      const imageUrl = `http://localhost:3001${result.data.enhancedImage}`;
      const analysis = result.data.analysis;

      setWorkflow({
        ...workflow,
        step: 'listing-generation',
        imageUrl,
        analysis
      });

      addMessage(
        `✅ Image processed and analyzed!\n\n📦 Product Type: ${analysis.productType}\n🎨 Color: ${analysis.color}\n📏 Estimated Dimensions: ${analysis.estimatedDimensions.height} × ${analysis.estimatedDimensions.width}\n\nGenerating professional listing...`,
        'bot',
        analysis,
        imageUrl
      );

      // Auto-generate listing
      setTimeout(() => handleListingGeneration(analysis), 1000);
    } catch (error: any) {
      addMessage(`❌ Error: ${error.message}. Please try again.`, 'bot');
      setIsLoading(false);
    }
  };

  const handleListingGeneration = async (analysis: any) => {
    try {
      const result = await api.generateListing(analysis, workflow.marketData);
      const listing = result.data.listing;

      setWorkflow({
        ...workflow,
        step: 'pricing',
        listing
      });

      addMessage(
        `✅ Professional listing generated!\n\n📝 **Title:** ${listing.title}\n\n**Description:**\n${listing.description.substring(0, 200)}...\n\nNow, please provide:\n1. Your purchase cost (in ₹)\n2. Brand name (optional)`,
        'bot',
        listing
      );
    } catch (error: any) {
      addMessage(`❌ Error: ${error.message}. Please try again.`, 'bot');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePricingCalculation = async (purchaseCost: number, brandName?: string) => {
    setIsLoading(true);
    try {
      const result = await api.calculatePricing(
        purchaseCost,
        workflow.marketData,
        workflow.category || ''
      );

      const pricing = result.data;

      setWorkflow({
        ...workflow,
        step: 'approval',
        pricing,
        purchaseCost,
        brandName
      });

      addMessage(
        `✅ Pricing strategy calculated!\n\n💰 Suggested Price: ₹${pricing.suggestedPrice}\n📊 Margin: ${pricing.marginPercentage}% (₹${pricing.margin})\n🎯 Position: ${pricing.competitivePosition}\n\nWould you like to proceed with listing this product on Meesho? Reply with "yes" to confirm or "no" to cancel.`,
        'bot',
        pricing
      );
    } catch (error: any) {
      addMessage(`❌ Error: ${error.message}. Please try again.`, 'bot');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApproval = async (approved: boolean) => {
    if (!approved) {
      addMessage('❌ Listing cancelled. You can start over anytime!', 'bot');
      setWorkflow({ step: 'initial' });
      return;
    }

    setIsLoading(true);
    try {
      const productData = {
        title: workflow.listing?.title,
        description: workflow.listing?.description,
        price: workflow.pricing?.suggestedPrice,
        images: workflow.imageUrl ? [workflow.imageUrl] : [],
        specifications: workflow.listing?.specifications,
        brandName: workflow.brandName,
        category: workflow.category
      };

      const result = await api.listProduct(productData);

      setWorkflow({
        ...workflow,
        step: 'completed'
      });

      addMessage(
        `🎉 Success! Your product has been listed on Meesho!\n\n🔗 Product ID: ${result.data.productId}\n📍 Status: ${result.data.status}\n\n${result.data.message}\n\nWould you like to list another product? Just let me know!`,
        'bot',
        result.data
      );
    } catch (error: any) {
      addMessage(`❌ Error: ${error.message}. Please try again.`, 'bot');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserMessage = (text: string) => {
    addMessage(text, 'user');

    const lowerText = text.toLowerCase();

    if (workflow.step === 'initial') {
      const lines = text.split('\n').filter(l => l.trim());
      if (lines.length >= 2 || text.includes(',')) {
        const parts = text.includes(',') ? text.split(',') : lines;
        const category = parts[0]?.trim();
        const productName = parts.slice(1).join(' ').trim();
        
        if (category && productName) {
          addMessage(`🔍 Starting market research for "${productName}" in ${category} category...`, 'bot');
          handleMarketResearch(category, productName);
        } else {
          addMessage('Please provide both category and product name. Example:\nFashion, Cotton T-Shirt', 'bot');
        }
      } else {
        addMessage('Please provide both category and product name. You can format it as:\nCategory, Product Name\n\nOr on separate lines.', 'bot');
      }
    } else if (workflow.step === 'pricing') {
      const costMatch = text.match(/(\d+)/);
      if (costMatch) {
        const cost = parseInt(costMatch[1]);
        const brandMatch = text.match(/brand[:\s]+([^\n,]+)/i);
        const brandName = brandMatch ? brandMatch[1].trim() : undefined;
        
        addMessage('💰 Calculating optimal pricing strategy...', 'bot');
        handlePricingCalculation(cost, brandName);
      } else {
        addMessage('Please provide the purchase cost as a number. Example: 500 or "Cost: 500, Brand: MyBrand"', 'bot');
      }
    } else if (workflow.step === 'approval') {
      if (lowerText.includes('yes') || lowerText.includes('approve') || lowerText.includes('confirm')) {
        addMessage('📤 Listing your product on Meesho...', 'bot');
        handleApproval(true);
      } else if (lowerText.includes('no') || lowerText.includes('cancel')) {
        handleApproval(false);
      } else {
        addMessage('Please reply with "yes" to confirm or "no" to cancel.', 'bot');
      }
    } else if (workflow.step === 'completed') {
      setWorkflow({ step: 'initial' });
      addMessage('Great! Let\'s list another product. Please provide:\n1. Product category\n2. Product name', 'bot');
    } else {
      addMessage('Please follow the current step in the workflow.', 'bot');
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="h-[600px] overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="flex items-center space-x-2 text-gray-500">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
              <span>Processing...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <InputArea
          onSendMessage={handleUserMessage}
          onImageUpload={handleImageUpload}
          disabled={isLoading}
          showImageUpload={workflow.step === 'image-upload'}
        />
      </div>

      {workflow.marketData && (
        <div className="mt-6">
          <MarketResearchDisplay data={workflow.marketData} />
        </div>
      )}

      {workflow.pricing && (
        <div className="mt-6">
          <PricingReport pricing={workflow.pricing} />
        </div>
      )}
    </div>
  );
}
