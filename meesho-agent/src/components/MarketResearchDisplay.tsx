import { SellerData } from '../types';

interface MarketResearchDisplayProps {
  data: {
    topSellers: SellerData[];
    averagePrice: number;
  };
}

export default function MarketResearchDisplay({ data }: MarketResearchDisplayProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">📊 Market Research Results</h2>
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-lg">
          <p className="text-sm text-gray-600">Average Price</p>
          <p className="text-2xl font-bold text-purple-600">₹{Math.round(data.averagePrice)}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Rank</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Price</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Rating</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Reviews</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Seller</th>
            </tr>
          </thead>
          <tbody>
            {data.topSellers.map((seller) => (
              <tr key={seller.rank} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm">
                    {seller.rank}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <p className="font-medium text-gray-800 line-clamp-2">{seller.productName}</p>
                </td>
                <td className="py-3 px-4">
                  <span className="font-semibold text-green-600">₹{seller.price}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-medium">{seller.rating}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-600">{seller.reviews.toLocaleString()}</td>
                <td className="py-3 px-4 text-gray-600">{seller.seller}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Lowest Price</p>
          <p className="text-2xl font-bold text-green-600">
            ₹{Math.min(...data.topSellers.map(s => s.price))}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Average Price</p>
          <p className="text-2xl font-bold text-blue-600">₹{Math.round(data.averagePrice)}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
          <p className="text-sm text-gray-600 mb-1">Highest Price</p>
          <p className="text-2xl font-bold text-purple-600">
            ₹{Math.max(...data.topSellers.map(s => s.price))}
          </p>
        </div>
      </div>
    </div>
  );
}
