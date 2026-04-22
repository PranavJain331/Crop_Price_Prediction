import React, { useState } from 'react';
import { PredictionForm } from './components/PredictionForm';
import { Dashboard } from './components/Dashboard';
import { Sprout, LineChart, Droplet, Thermometer, ArrowRight, Bug, TrendingUp, Calculator } from 'lucide-react';

// Simulated prediction function (replace with actual ML model integration)
const predictPrice = (formData: any) => {
  // Simulate API call delay
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        predictedPrice: Math.random() * 5000 + 2000,
        historicalPrices: [
          { year: 2019, price: 2500 },
          { year: 2020, price: 2800 },
          { year: 2021, price: 3200 },
          { year: 2022, price: 3600 },
          { year: 2023, price: 3900 }
        ],
        cropDistribution: [
          { crop: 'Wheat', area: 450 },
          { crop: 'Rice', area: 380 },
          { crop: 'Maize', area: 290 }
        ],
        yieldPrediction: Math.random() * 2000 + 3000,
        diseaseRisk: {
          risk: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
          commonDiseases: [
            'Leaf Rust',
            'Powdery Mildew',
            'Stem Rot'
          ],
          preventiveMeasures: [
            'Regular crop monitoring',
            'Proper irrigation management',
            'Use of resistant varieties',
            'Timely application of fungicides'
          ]
        },
        marketComparison: [
          { market: 'Local Mandi', price: 3200 },
          { market: 'Wholesale Market', price: 3400 },
          { market: 'Online Platform', price: 3600 },
          { market: 'Direct to Consumer', price: 3800 }
        ],
        profitabilityMetrics: {
          estimatedCost: Math.random() * 50000 + 100000,
          estimatedRevenue: Math.random() * 100000 + 200000,
          roi: Math.random() * 30 + 20
        }
      });
    }, 1000);
  });
};

function App() {
  const [loading, setLoading] = useState(false);
  const [predictionData, setPredictionData] = useState<any>(null);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const handleSubmit = async (formData: any) => {
    setLoading(true);
    try {
      const result = await predictPrice(formData);
      setPredictionData(result);
    } catch (error) {
      console.error('Prediction failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFeatureClick = (feature: string) => {
    setActiveFeature(feature === activeFeature ? null : feature);
  };

  const features = [
    {
      title: 'Smart Predictions',
      icon: Sprout,
      description: 'AI-powered price forecasting',
      content: (
        <div className="space-y-4">
          <p className="text-gray-300">
            Our advanced machine learning algorithms analyze multiple factors to provide accurate crop price predictions:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Historical price trends analysis</li>
            <li>Market demand patterns</li>
            <li>Seasonal variations</li>
            <li>Regional market dynamics</li>
          </ul>
        </div>
      )
    },
    {
      title: 'Disease Detection',
      icon: Bug,
      description: 'Early warning system',
      content: (
        <div className="space-y-4">
          <p className="text-gray-300">
            Identify potential crop diseases early and get preventive measures:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Disease risk assessment</li>
            <li>Common disease identification</li>
            <li>Prevention recommendations</li>
            <li>Treatment guidelines</li>
          </ul>
        </div>
      )
    },
    {
      title: 'Yield Estimation',
      icon: Calculator,
      description: 'Accurate yield predictions',
      content: (
        <div className="space-y-4">
          <p className="text-gray-300">
            Get precise yield estimates based on various factors:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Soil quality analysis</li>
            <li>Weather conditions</li>
            <li>Farming practices</li>
            <li>Historical yield data</li>
          </ul>
        </div>
      )
    },
    {
      title: 'Market Analysis',
      icon: TrendingUp,
      description: 'Real-time market insights',
      content: (
        <div className="space-y-4">
          <p className="text-gray-300">
            Comprehensive market analysis tools:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Price comparisons across markets</li>
            <li>Supply-demand analysis</li>
            <li>Market trend predictions</li>
            <li>Export-import insights</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-agriculture text-gray-800">
      <header className="dark-glass-effect shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <Sprout className="h-10 w-10 text-green-400" />
            <h1 className="text-3xl font-bold text-white">Crop Price Prediction System</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {features.map(({ title, icon: Icon, description, content }) => (
            <button
              key={title}
              onClick={() => handleFeatureClick(title)}
              className={`dark-glass-effect rounded-xl p-6 flex flex-col space-y-4 transition-all hover:scale-105 hover:shadow-lg ${
                activeFeature === title ? 'ring-2 ring-green-400' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <Icon className="h-8 w-8 text-green-400" />
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-white flex items-center">
                    {title}
                    <ArrowRight className={`h-4 w-4 ml-2 transition-transform ${
                      activeFeature === title ? 'rotate-90' : ''
                    }`} />
                  </h3>
                  <p className="text-sm text-gray-300">{description}</p>
                </div>
              </div>
              {activeFeature === title && (
                <div className="pt-4 border-t border-gray-700">
                  {content}
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="dark-glass-effect rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-6">Enter Crop Details</h2>
          <PredictionForm onSubmit={handleSubmit} />
        </div>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400"></div>
          </div>
        )}

        {predictionData && !loading && <Dashboard predictionData={predictionData} />}
      </main>

      <footer className="dark-glass-effect mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-300">
          <p>© 2025 Crop Price Prediction System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;