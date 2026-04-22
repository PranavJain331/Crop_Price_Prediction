import React, { useState } from 'react';
import { Droplet, Thermometer, Map, Plane as Plant, Bug, Sprout, TrendingUp } from 'lucide-react';

interface FormData {
  state: string;
  crop: string;
  soilType: string;
  cropYear: number;
  area: number;
  rainfall: number;
  temperature: number;
  pesticides: string;
  irrigation: string;
  fertilizer: string;
}

const STATES = [
  'Andhra Pradesh', 'Bihar', 'Gujarat', 'Haryana', 'Karnataka',
  'Madhya Pradesh', 'Maharashtra', 'Punjab', 'Rajasthan', 'Uttar Pradesh'
];

const CROPS = ['Wheat', 'Rice', 'Maize', 'Cotton', 'Sugarcane', 'Potato', 'Tomato'];
const SOIL_TYPES = ['Clay', 'Sandy', 'Loamy', 'Silt', 'Peat'];
const PESTICIDES = ['Organic', 'Chemical', 'Integrated Pest Management', 'None'];
const IRRIGATION = ['Drip', 'Sprinkler', 'Flood', 'Rainfed'];
const FERTILIZER = ['Organic', 'Chemical', 'Mixed', 'None'];

export function PredictionForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
  const [formData, setFormData] = useState<FormData>({
    state: '',
    crop: '',
    soilType: '',
    cropYear: new Date().getFullYear(),
    area: 0,
    rainfall: 0,
    temperature: 0,
    pesticides: '',
    irrigation: '',
    fertilizer: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">State</label>
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
            required
          >
            <option value="">Select State</option>
            {STATES.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Crop</label>
          <div className="relative">
            <Plant className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              name="crop"
              value={formData.crop}
              onChange={handleChange}
              className="mt-1 block w-full pl-10 rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
              required
            >
              <option value="">Select Crop</option>
              {CROPS.map(crop => (
                <option key={crop} value={crop}>{crop}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Soil Type</label>
          <select
            name="soilType"
            value={formData.soilType}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
            required
          >
            <option value="">Select Soil Type</option>
            {SOIL_TYPES.map(soil => (
              <option key={soil} value={soil}>{soil}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Crop Year</label>
          <input
            type="number"
            name="cropYear"
            value={formData.cropYear}
            onChange={handleChange}
            min="2000"
            max="2030"
            className="mt-1 block w-full rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Area (Hectares)</label>
          <div className="relative">
            <Map className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="number"
              name="area"
              value={formData.area}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="mt-1 block w-full pl-10 rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Rainfall (mm)</label>
          <div className="relative">
            <Droplet className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="number"
              name="rainfall"
              value={formData.rainfall}
              onChange={handleChange}
              min="0"
              step="0.1"
              className="mt-1 block w-full pl-10 rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Temperature (°C)</label>
          <div className="relative">
            <Thermometer className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="number"
              name="temperature"
              value={formData.temperature}
              onChange={handleChange}
              min="-20"
              max="50"
              step="0.1"
              className="mt-1 block w-full pl-10 rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Pesticides</label>
          <div className="relative">
            <Bug className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              name="pesticides"
              value={formData.pesticides}
              onChange={handleChange}
              className="mt-1 block w-full pl-10 rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
              required
            >
              <option value="">Select Pesticide Type</option>
              {PESTICIDES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Irrigation Method</label>
          <div className="relative">
            <Droplet className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              name="irrigation"
              value={formData.irrigation}
              onChange={handleChange}
              className="mt-1 block w-full pl-10 rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
              required
            >
              <option value="">Select Irrigation Method</option>
              {IRRIGATION.map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-200">Fertilizer Type</label>
          <div className="relative">
            <Sprout className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              name="fertilizer"
              value={formData.fertilizer}
              onChange={handleChange}
              className="mt-1 block w-full pl-10 rounded-lg border-gray-600 bg-gray-800/50 text-white shadow-sm focus:border-green-500 focus:ring-green-500"
              required
            >
              <option value="">Select Fertilizer Type</option>
              {FERTILIZER.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transform transition-transform hover:scale-105"
        >
          Predict Price
        </button>
      </div>
    </form>
  );
}