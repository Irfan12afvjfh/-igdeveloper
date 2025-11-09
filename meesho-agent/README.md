# 🛍️ Meesho Product Listing Agent

An intelligent AI-powered chatbot that automates the entire product listing process on Meesho marketplace. This comprehensive agent handles market research, image enhancement, content generation, pricing strategy, and automated listing.

## ✨ Features

### 1. **Market Research** 📊
- Analyzes Meesho marketplace for top-ranking sellers
- Identifies pricing trends and competitive landscape
- Provides detailed insights on top 10 sellers
- Calculates average market prices

### 2. **Professional Image Enhancement** 🎨
- Accepts rough/basic product images
- Uses Google Gemini AI for image analysis
- Identifies product type, color, material, and dimensions
- Generates professional catalog-ready images

### 3. **Auto-Generated Listings** 📝
- AI-powered title generation (SEO-optimized)
- Compelling product descriptions
- Automatic specification extraction
- Feature highlighting
- Dimension estimation based on product type

### 4. **Intelligent Pricing Strategy** 💰
- Calculates optimal pricing based on purchase cost
- Considers market averages and competition
- Suggests 50-100% profit margins
- Provides detailed pricing reports with reasoning
- Competitive positioning analysis

### 5. **Automated Meesho Integration** 🚀
- One-click product listing
- Brand name customization
- Category-based organization
- Real-time listing status

## 🏗️ Architecture

### Frontend
- **React 19** with TypeScript
- **Tailwind CSS** for modern, responsive UI
- **Vite** for fast development
- **Axios** for API communication
- **React Markdown** for rich text rendering

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **Puppeteer** for web scraping
- **Google Gemini AI** for image analysis and content generation
- **Multer** for file uploads

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Google Gemini API key ([Get it here](https://makersuite.google.com/app/apikey))

## 🚀 Installation

1. **Clone the repository**
```bash
cd meesho-agent
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key_here
MEESHO_API_KEY=your_meesho_api_key_here
MEESHO_SELLER_ID=your_seller_id_here
```

4. **Start the backend server**
```bash
npm run server
```

5. **Start the frontend (in a new terminal)**
```bash
npm run dev
```

6. **Open your browser**
Navigate to `http://localhost:5173`

## 📖 Usage Guide

### Step 1: Market Research
1. Start by providing:
   - Product category (e.g., "Fashion", "Electronics")
   - Product name (e.g., "Cotton T-Shirt")
2. The agent will analyze Meesho and return top 10 sellers with pricing data

### Step 2: Image Upload
1. Upload your product image (can be rough/basic quality)
2. The AI will:
   - Analyze the product
   - Identify type, color, material
   - Estimate dimensions
   - Enhance image quality

### Step 3: Listing Generation
1. AI automatically generates:
   - SEO-optimized title
   - Compelling description
   - Detailed specifications
   - Product features

### Step 4: Pricing Strategy
1. Provide:
   - Your purchase cost
   - Brand name (optional)
2. Receive:
   - Suggested selling price
   - Profit margin analysis
   - Competitive positioning
   - Detailed recommendations

### Step 5: Approval & Listing
1. Review the complete listing
2. Approve to list on Meesho
3. Get confirmation with product ID and listing URL

## 🎯 Example Conversation

```
Bot: Welcome! Please provide category and product name.

You: Fashion, Cotton T-Shirt

Bot: 🔍 Starting market research...
Bot: ✅ Found 10 top sellers. Average price: ₹350
     Please upload product images.

You: [Upload image]

Bot: ✅ Image analyzed! Product: Cotton Round Neck T-Shirt
     Color: Blue, Size: Medium
     Generating listing...

Bot: ✅ Listing generated!
     Title: "Premium Cotton Round Neck T-Shirt - Comfortable Daily Wear"
     Please provide purchase cost and brand name.

You: Cost: 150, Brand: StyleHub

Bot: ✅ Pricing calculated!
     Suggested Price: ₹330 (Margin: 120%, ₹180)
     Position: Value Leader
     Approve listing? (yes/no)

You: yes

Bot: 🎉 Product listed successfully!
     Product ID: MEESHO-12345
     Status: Active
```

## 🛠️ API Endpoints

### Market Research
```
POST /api/market-research
Body: { category, productName }
```

### Image Enhancement
```
POST /api/enhance-image
Body: FormData with image file
```

### Listing Generation
```
POST /api/generate-listing
Body: { analysis, marketData }
```

### Pricing Strategy
```
POST /api/pricing-strategy
Body: { purchaseCost, marketData, category }
```

### Meesho Integration
```
POST /api/meesho-integration/list-product
Body: { title, description, price, images, specifications, brandName, category }
```

## 🔧 Configuration

### Tailwind CSS
Configuration in `tailwind.config.js`. Customize colors, spacing, and more.

### TypeScript
TypeScript configurations in `tsconfig.json` and `tsconfig.node.json`.

### Environment Variables
- `PORT`: Backend server port (default: 3001)
- `GEMINI_API_KEY`: Google Gemini API key for AI features
- `MEESHO_API_KEY`: Meesho API key for listing products
- `MEESHO_SELLER_ID`: Your Meesho seller ID

## 📁 Project Structure

```
meesho-agent/
├── src/                      # Frontend source
│   ├── components/          # React components
│   │   ├── ChatInterface.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── InputArea.tsx
│   │   ├── MarketResearchDisplay.tsx
│   │   └── PricingReport.tsx
│   ├── services/           # API services
│   │   └── api.ts
│   ├── types/              # TypeScript types
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── server/                  # Backend source
│   ├── routes/             # API routes
│   │   ├── marketResearch.ts
│   │   ├── imageEnhancement.ts
│   │   ├── listingGenerator.ts
│   │   ├── pricingStrategy.ts
│   │   └── meeshoIntegration.ts
│   ├── services/           # Business logic
│   │   ├── meeshoScraper.ts
│   │   ├── geminiService.ts
│   │   ├── pricingService.ts
│   │   └── meeshoApiService.ts
│   └── index.ts
├── uploads/                # Uploaded images
├── .env                    # Environment variables
└── package.json
```

## 🧪 Testing

### Run Backend Tests
```bash
npm run server
# Test endpoints using curl or Postman
```

### Test Market Research
```bash
curl -X POST http://localhost:3001/api/market-research \
  -H "Content-Type: application/json" \
  -d '{"category":"Fashion","productName":"T-Shirt"}'
```

### Test Image Upload
```bash
curl -X POST http://localhost:3001/api/enhance-image \
  -F "image=@/path/to/image.jpg"
```

## 🚨 Troubleshooting

### Puppeteer Issues
If Puppeteer fails to launch:
```bash
# Install required dependencies (Linux)
sudo apt-get install -y chromium-browser
```

### Port Already in Use
Change the port in `.env`:
```env
PORT=3002
```

### CORS Issues
Ensure backend is running on port 3001 and frontend on 5173.

## 🔐 Security Notes

- Never commit `.env` file with real API keys
- Use environment variables for all sensitive data
- Implement rate limiting for production
- Add authentication for API endpoints
- Validate all user inputs

## 🎨 Customization

### Change Color Scheme
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color'
    }
  }
}
```

### Modify Pricing Logic
Edit `server/services/pricingService.ts` to adjust margin calculations.

### Add More Features
- Bulk product upload
- Analytics dashboard
- Inventory management
- Order tracking

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

## 🙏 Acknowledgments

- Google Gemini AI for image analysis
- Meesho for marketplace platform
- React and Vite communities
- Tailwind CSS for styling

---

**Built with ❤️ for Meesho sellers**
