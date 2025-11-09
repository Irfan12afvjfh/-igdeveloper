import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  async marketResearch(category: string, productName: string) {
    const response = await axios.post(`${API_BASE_URL}/market-research`, {
      category,
      productName
    });
    return response.data;
  },

  async enhanceImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await axios.post(`${API_BASE_URL}/enhance-image`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  async generateListing(analysis: any, marketData: any) {
    const response = await axios.post(`${API_BASE_URL}/generate-listing`, {
      analysis,
      marketData
    });
    return response.data;
  },

  async calculatePricing(purchaseCost: number, marketData: any, category: string) {
    const response = await axios.post(`${API_BASE_URL}/pricing-strategy`, {
      purchaseCost,
      marketData,
      category
    });
    return response.data;
  },

  async listProduct(productData: any) {
    const response = await axios.post(`${API_BASE_URL}/meesho-integration/list-product`, productData);
    return response.data;
  },

  async checkHealth() {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  }
};
