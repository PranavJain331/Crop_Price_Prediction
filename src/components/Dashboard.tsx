import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { format } from 'date-fns';

interface DashboardProps {
  predictionData: {
    predictedPrice: number;
    historicalPrices: Array<{ year: number; price: number }>;
    cropDistribution: Array<{ crop: string; area: number }>;
    yieldPrediction: number;
    diseaseRisk: {
      risk: 'Low' | 'Medium' | 'High';
      commonDiseases: string[];
      preventiveMeasures: string[];
    };
    marketComparison: Array<{ market: string; price: number }>;
    profitabilityMetrics: {
      estimatedCost: number;
      estimatedRevenue: number;
      roi: number;
    };
  };
}

const COLORS = ['#4ADE80', '#2DD4BF', '#60A5FA', '#818CF8', '#C084FC'];

export function Dashboard({ predictionData }: DashboardProps) {
  const getRiskColor = (risk: string) => {
    const colors = {
      Low: 'bg-green-500',
      Medium: 'bg-yellow-500',
      High: 'bg-red-500'
    };
    return colors[risk as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="dark-glass-effect rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Predicted Price</h2>
          <div className="text-5xl font-bold text-green-400">
            ₹{predictionData.predictedPrice.toLocaleString('en-IN')}
            <span className="text-2xl text-gray-300">/quintal</span>
          </div>
        </div>

        <div className="dark-glass-effect rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Estimated Yield</h2>
          <div className="text-5xl font-bold text-green-400">
            {predictionData.yieldPrediction.toLocaleString('en-IN')}
            <span className="text-2xl text-gray-300">kg/ha</span>
          </div>
        </div>

        <div className="dark-glass-effect rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">ROI</h2>
          <div className="text-5xl font-bold text-green-400">
            {predictionData.profitabilityMetrics.roi.toFixed(1)}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="dark-glass-effect rounded-xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Historical Price Trends</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictionData.historicalPrices}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="year" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: 'none',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#4ADE80"
                  strokeWidth={2}
                  dot={{ fill: '#4ADE80' }}
                  name="Price (₹/quintal)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dark-glass-effect rounded-xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Market Price Comparison</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={predictionData.marketComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="market" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: 'none',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Bar
                  dataKey="price"
                  fill="#4ADE80"
                  radius={[4, 4, 0, 0]}
                  name="Price (₹/quintal)"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="dark-glass-effect rounded-xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Disease Risk Assessment</h2>
          <div className="mb-6">
            <div className="flex items-center space-x-4">
              <div className="text-lg text-white">Risk Level:</div>
              <span className={`px-4 py-1 rounded-full ${getRiskColor(predictionData.diseaseRisk.risk)} text-white`}>
                {predictionData.diseaseRisk.risk}
              </span>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Common Diseases:</h3>
              <ul className="list-disc list-inside text-gray-300">
                {predictionData.diseaseRisk.commonDiseases.map((disease, index) => (
                  <li key={index}>{disease}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Preventive Measures:</h3>
              <ul className="list-disc list-inside text-gray-300">
                {predictionData.diseaseRisk.preventiveMeasures.map((measure, index) => (
                  <li key={index}>{measure}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="dark-glass-effect rounded-xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">Profitability Analysis</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg text-white mb-2">Estimated Costs</h3>
              <div className="text-3xl font-bold text-red-400">
                ₹{predictionData.profitabilityMetrics.estimatedCost.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <h3 className="text-lg text-white mb-2">Estimated Revenue</h3>
              <div className="text-3xl font-bold text-green-400">
                ₹{predictionData.profitabilityMetrics.estimatedRevenue.toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <h3 className="text-lg text-white mb-2">Net Profit</h3>
              <div className="text-3xl font-bold text-blue-400">
                ₹{(predictionData.profitabilityMetrics.estimatedRevenue - predictionData.profitabilityMetrics.estimatedCost).toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}