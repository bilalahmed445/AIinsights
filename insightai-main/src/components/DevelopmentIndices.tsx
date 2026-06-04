import React from 'react';

interface IndexData {
  name: string;
  score: number;
  rank: number;
  trend: 'up' | 'down' | 'stable';
  components: { name: string; value: number }[];
}

export default function DevelopmentIndices() {
  const indices: IndexData[] = [
    {
      name: 'Human Development Index',
      score: 0.65,
      rank: 161,
      trend: 'up',
      components: [
        { name: 'Life Expectancy', value: 54.7 },
        { name: 'Education Index', value: 0.45 },
        { name: 'Income Index', value: 0.52 }
      ]
    },
    {
      name: 'Economic Complexity Index',
      score: -0.82,
      rank: 124,
      trend: 'stable',
      components: [
        { name: 'Export Diversity', value: 2.1 },
        { name: 'Product Complexity', value: -1.2 },
        { name: 'Economic Fitness', value: 0.3 }
      ]
    }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      default: return '➡️';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-4 mb-6">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/68bf9d4203f01d004cc1577b_1757388141217_aa508211.webp"
          alt="Development Indices"
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Global Development Indices</h2>
          <p className="text-gray-600">Comprehensive development tracking</p>
        </div>
      </div>

      <div className="space-y-6">
        {indices.map((index, idx) => (
          <div key={idx} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-semibold text-gray-800">{index.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl font-bold text-blue-600">{index.score}</span>
                  <span className="text-sm text-gray-600">Rank #{index.rank}</span>
                  <span className="text-lg">{getTrendIcon(index.trend)}</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {index.components.map((component, compIdx) => (
                <div key={compIdx} className="bg-gray-50 rounded-lg p-3">
                  <div className="text-sm font-medium text-gray-700">{component.name}</div>
                  <div className="text-lg font-bold text-blue-600">{component.value}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}