import React from 'react';

interface RoleModel {
  country: string;
  model: string;
  success: string;
  implementation: string[];
}

export default function RoleModels() {
  const models: RoleModel[] = [
    {
      country: 'Norway',
      model: 'Resource Wealth Management',
      success: 'Sovereign wealth fund worth $1.4 trillion from oil revenues',
      implementation: ['Establish sovereign wealth fund', 'Implement fiscal rule', 'Transparent governance']
    },
    {
      country: 'Singapore',
      model: 'Economic Diversification',
      success: 'Transformed from developing to developed nation in 50 years',
      implementation: ['Focus on education', 'Strategic location utilization', 'Business-friendly policies']
    },
    {
      country: 'South Korea',
      model: 'Technology-Led Development',
      success: 'Became global tech leader through strategic investment',
      implementation: ['Heavy R&D investment', 'Education reform', 'Industrial policy coordination']
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Development Role Models</h3>
      
      <div className="grid gap-6">
        {models.map((model, idx) => (
          <div key={idx} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-4 mb-3">
              <img 
                src={`https://d64gsuwffb70l.cloudfront.net/68bf9d4203f01d004cc1577b_1757388${144224 + idx * 1741}_${['9100d8b2', '317be20c', 'd64cf491'][idx]}.webp`}
                alt={model.country}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-800">{model.country}</h4>
                <p className="text-sm text-blue-600">{model.model}</p>
              </div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-3 mb-3">
              <h5 className="font-medium text-green-800 mb-1">Success Story</h5>
              <p className="text-sm text-green-700">{model.success}</p>
            </div>
            
            <div>
              <h5 className="font-medium text-gray-800 mb-2">Implementation Steps</h5>
              <ul className="space-y-1">
                {model.implementation.map((step, stepIdx) => (
                  <li key={stepIdx} className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}